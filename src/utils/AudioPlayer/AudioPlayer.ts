type AudioPlayedCallback = (samples: Float32Array) => void;

export class AudioPlayer {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private recorderNode: ScriptProcessorNode | null = null;
  private onAudioPlayedListeners: AudioPlayedCallback[] = [];
  private initialized: boolean = false;

  constructor() {}

  addEventListener(event: "onAudioPlayed", callback: AudioPlayedCallback): void {
    switch (event) {
      case "onAudioPlayed":
        this.onAudioPlayedListeners.push(callback);
        break;
      default:
        console.error(
          "Listener registered for event type: " +
            JSON.stringify(event) +
            " which is not supported"
        );
    }
  }

  async start(): Promise<void> {
    this.audioContext = new AudioContext({ sampleRate: 24000 });
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 512;

    // Chrome caches worklet code more aggressively
    await this.audioContext.audioWorklet.addModule('/player/AudioPlayerProcessor.worklet.js');

    this.workletNode = new AudioWorkletNode(
      this.audioContext,
      "audio-player-processor"
    );

    this.workletNode.connect(this.analyser);
    this.analyser.connect(this.audioContext.destination);

    this.recorderNode = this.audioContext.createScriptProcessor(512, 1, 1);
    this.recorderNode.onaudioprocess = (event: AudioProcessingEvent) => {
      const inputData = event.inputBuffer.getChannelData(0);
      const outputData = event.outputBuffer.getChannelData(0);
      outputData.set(inputData);

      // Notify listeners
      const samples = new Float32Array(outputData.length);
      samples.set(outputData);
      this.onAudioPlayedListeners.forEach((listener) => listener(samples));
    };

    this.#maybeOverrideInitialBufferLength();
    this.initialized = true;
  }

  bargeIn(): void {
    this.workletNode?.port.postMessage({
      type: "barge-in",
    });
  }

  stop(): void {
    if (ObjectExt.exists(this.audioContext)) {
      this.audioContext?.close();
    }

    this.analyser?.disconnect();
    this.workletNode?.disconnect();
    this.recorderNode?.disconnect();

    this.initialized = false;
    this.audioContext = null;
    this.analyser = null;
    this.workletNode = null;
    this.recorderNode = null;
  }

  #maybeOverrideInitialBufferLength(): void {
    const params = new URLSearchParams(window.location.search);
    const value = params.get("audioPlayerInitialBufferLength");
    if (value === null) {
      return;
    }

    const bufferLength = parseInt(value, 10);
    if (isNaN(bufferLength)) {
      console.error(
        "Invalid audioPlayerInitialBufferLength value:",
        JSON.stringify(value)
      );
      return;
    }

    this.workletNode?.port.postMessage({
      type: "initial-buffer-length",
      bufferLength: bufferLength,
    });
  }

  playAudio(samples: Float32Array): void {
    if (!this.initialized) {
      console.error(
        "The audio player is not initialized. Call start() before attempting to play audio."
      );
      return;
    }
    this.workletNode?.port.postMessage({
      type: "audio",
      audioData: samples,
    });
  }

  getSamples(): number[] | null {
    if (!this.initialized || !this.analyser) {
      return null;
    }
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteTimeDomainData(dataArray);
    return [...dataArray].map((e) => e / 128 - 1);
  }

  getVolume(): number {
    if (!this.initialized || !this.analyser) {
      return 0;
    }
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteTimeDomainData(dataArray);

    const normSamples = [...dataArray].map((e) => e / 128 - 1);
    const sum = normSamples.reduce((acc, v) => acc + v * v, 0);
    return Math.sqrt(sum / normSamples.length);
  }
}

export class ObjectExt {
  static exists<T>(obj: T | null | undefined): obj is T {
    return obj !== undefined && obj !== null;
  }

  static checkArgument(condition: boolean, message: string): void {
    if (!condition) {
      throw new TypeError(message);
    }
  }

  static checkExists(obj: unknown, message: string): void {
    if (!ObjectExt.exists(obj)) {
      throw new TypeError(message);
    }
  }
}
