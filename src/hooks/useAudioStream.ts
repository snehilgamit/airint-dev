import { AudioPlayer } from "@/utils/AudioPlayer/AudioPlayer";
import { useRef, useState } from "react";
import { audioPlayerConfig } from "@/consts/config";
import { Socket } from "socket.io-client";
import { arrayBufferToBase64 } from "@/utils/AudioPlayer/converter";
import { Permission, PermissionKeys } from "@/types";
let { TARGET_SAMPLE_RATE, samplingRatio } = audioPlayerConfig

const ALL_PERMISSION = {
    audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
    },
    video: {}
}
export const useAudioStream = (isStreaming: React.RefObject<boolean>, sessionInitialized: React.RefObject<boolean>, socket: React.RefObject<Socket | null>, initializeSession: () => Promise<boolean>, audioPlayer: React.RefObject<AudioPlayer | null>) => {
    const [isStreamAvailable,setIsStreamAvailable] = useState<boolean>(false)
    const stream = useRef<MediaStream | null>(null)
    const sourceNode = useRef<MediaStreamAudioSourceNode | null | undefined>(null)
    const audioContext = useRef<AudioContext | null>(null)
    const processor = useRef<ScriptProcessorNode | null>(null);

    const initPermissions = async (permissions: PermissionKeys[]): Promise<boolean> => {
        try {
            const constraints: MediaStreamConstraints = {};

            if (permissions.includes("microphone")) constraints.audio = ALL_PERMISSION.audio
            if (permissions.includes("camera")) constraints.video = ALL_PERMISSION.video
            stream.current = await navigator.mediaDevices.getUserMedia(constraints);
            setIsStreamAvailable(true);
            
            const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
            if (isFirefox) {
                audioContext.current = new AudioContext();
            } else {
                audioContext.current = new AudioContext({
                    sampleRate: TARGET_SAMPLE_RATE
                });
            }
            samplingRatio = audioContext.current.sampleRate / TARGET_SAMPLE_RATE;

            audioPlayer.current = new AudioPlayer()
            await audioPlayer.current.start();
            return true
        } catch (e) {
            console.log(e)
            return false
        }
    }


    const startStreaming = async ():Promise<boolean> => {
        if (isStreaming.current) return true;
        try {
            if (!sessionInitialized.current) {
                await initializeSession()
            }
            if (!stream.current) return false

            sourceNode.current = audioContext.current?.createMediaStreamSource(stream.current)

            if (audioContext.current?.createScriptProcessor) {
                processor.current = audioContext.current.createScriptProcessor(512, 1, 1);
                processor.current.onaudioprocess = (e) => {
                    if (!isStreaming.current) return true

                    const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
                    const inputData = e.inputBuffer.getChannelData(0);
                    const numSamples = Math.round(inputData.length / samplingRatio)
                    const pcmData = isFirefox ? (new Int16Array(numSamples)) : (new Int16Array(inputData.length));

                    // Convert to 16-bit PCM
                    if (isFirefox) {
                        for (let i = 0; i < inputData.length; i++) {
                            //NOTE: for firefox the samplingRatio is not 1, 
                            // so it will down-sample by skipping some input samples
                            // A better approach is to compute the mean of the samplingRatio samples.
                            // or pass through a low-pass filter first 
                            // But skipping is a preferable low-latency operation
                            pcmData[i] = Math.max(-1, Math.min(1, inputData[i * samplingRatio])) * 0x7FFF;
                        }
                    } else {
                        for (let i = 0; i < inputData.length; i++) {
                            pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
                        }
                    }
                    const base64Data = arrayBufferToBase64(pcmData.buffer);

                    // Send to server
                    if (socket) {
                        socket.current?.emit('audioInput', base64Data);
                    }
                }
                if (sourceNode.current) {
                    sourceNode.current.connect(processor.current);
                    processor.current.connect(audioContext.current.destination);
                }
            }
            // setUserSpeaking(true)
            isStreaming.current = true
            return true
        } catch (e) {
            return false
            console.log(e)
        }
    }

    const stopStreaming = async () => {
        if (!isStreaming.current) return;
        isStreaming.current = false;

        if (processor.current) {
            processor.current.disconnect()
            sourceNode.current?.disconnect()
        }
        audioPlayer.current?.stop()

        socket.current?.emit("stopAudio")
    }


    return { startStreaming, stopStreaming, initPermissions, stream, isStreamAvailable }
}