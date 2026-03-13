class Downsampler extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const { targetSampleRate = 16000, frameMs = 20 } = options.processorOptions || {};
    this.srcRate = sampleRate; // usually 48000
    this.tgtRate = targetSampleRate;
    this.frameSamples = (this.tgtRate * frameMs) / 1000; // 320
    this.factor = this.srcRate / this.tgtRate; // 3
    this.buf = [];
  }
  process(inputs) {
    const input = inputs[0][0];
    if (!input) return true;
    this.buf.push(...input);

    const out = [];
    while (this.buf.length >= this.factor) {
      out.push(this.buf[0]);
      this.buf = this.buf.slice(this.factor);
    }

    while (out.length >= this.frameSamples) {
      const frame = out.splice(0, this.frameSamples);
      const pcm16 = new Int16Array(frame.length);
      for (let i = 0; i < frame.length; i++) {
        let s = Math.max(-1, Math.min(1, frame[i]));
        pcm16[i] = s * 32767;
      }
      this.port.postMessage(pcm16.buffer, [pcm16.buffer]);
    }
    return true;
  }
}
registerProcessor("downsampler", Downsampler);
