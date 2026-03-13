import { REALTIME_URL } from '@/consts/config'
import { chatHistoryType, Event, role } from '@/types'
import { AudioPlayer } from '@/utils/AudioPlayer/AudioPlayer'
import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { tokens } from './useChatHistory'

export const useSocket = (onMessage: (msg: chatHistoryType) => void, onAudio: (sample: string) => void, onEvent: (event: Event) => void, audioPlayer: AudioPlayer | null, onTokens: (data: tokens) => void) => {
    const [socketConnected, setSocketConnected] = useState<boolean>(false);
    const socket = useRef<Socket | null>(null)
    const sessionInitialized = useRef<boolean>(false)
    const isStreaming = useRef<boolean>(false)
    const displayAssistantText = useRef<boolean>(false)
    const role = useRef<'USER' | 'ASSISTANT' | null>(null)

    const [ping, setPing] = useState<number>(999);
    const lastPingRef = useRef<number>(0)
    const availableRef = useRef<boolean>(true)

    const [speaking, setSpeaking] = useState<role>("USER")
    const initializeSession = async (): Promise<boolean> => {
        if (sessionInitialized.current) return true;
        if (!socket.current) return false;
        try {
            socket.current.emit('promptStart');
            socket.current.emit('systemPrompt', "You are interviewer. taking javascript interview");
            socket.current.emit('audioStart');
            sessionInitialized.current = true
            return true
        } catch (e) {
            console.log(e)
            setSocketConnected(false)
            return false
        }
    }

    const connectSocket = async (): Promise<boolean> => {
        return new Promise<boolean>((resolve) => {
            try {
                socket.current = io(REALTIME_URL, { path: '/realtime', reconnection: false });
                // Handle ping
                socket.current.on("ping", () => {
                    const ping = Date.now() - lastPingRef.current
                    setPing(ping > 999 ? 999 : ping)
                })

                // Handle Error
                socket.current.on("connect_error", () => {
                    resolve(false)
                })

                socket.current.on("usageEvent", (data: tokens) => {
                    console.log(data)
                    onTokens(data)
                })

                // Handle content start from the server
                socket.current.on("contentStart", (data) => {
                    const { type } = data
                    // transcript
                    if (type === 'TEXT') {
                        role.current = data.role
                        if (role.current == "USER") {
                            setSpeaking("USER")
                            onEvent({
                                role: "USER",
                                event: "contentStart",
                                type: "TEXT"
                            })
                        } else if (role.current === 'ASSISTANT') {
                            setSpeaking("ASSISTANT")
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentStart",
                                type: "TEXT"
                            })
                            let isSpeculative = false;

                            try {
                                if (data.additionalModelFields) {
                                    const additionalFields = JSON.parse(data.additionalModelFields);
                                    isSpeculative = additionalFields.generationStage === "SPECULATIVE";
                                    if (isSpeculative) {
                                        // console.log("Received speculative content");
                                        displayAssistantText.current = true;
                                    }
                                    else {
                                        displayAssistantText.current = false;
                                    }
                                }
                            } catch (e) {
                                console.log("Error parsing additionalModelFields:", e);
                            }
                        }
                    } else if (type === 'AUDIO') {
                        if (isStreaming.current) {
                            setSpeaking("ASSISTANT")
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentStart",
                                type: "AUDIO"
                            })
                        }
                    }
                })

                // Handle text output from the server
                socket.current.on('textOutput', (data) => {

                    if (role.current === 'USER') {
                        setSpeaking("USER")
                        // Add user message to chat
                        onMessage({
                            role: data.role,
                            content: data.content,
                            type: 'TEXT'
                        })
                    }
                    else if (role.current === 'ASSISTANT') {
                        setSpeaking("ASSISTANT")
                        if (displayAssistantText.current) {
                            onMessage({
                                role: data.role,
                                content: data.content,
                                type: 'TEXT'
                            });
                        }
                    }
                })

                // Handle audio output
                socket.current.on('audioOutput', (data) => {
                    if (data.content) {
                        try {
                            setSpeaking("ASSISTANT")
                            onAudio(data.content)
                        } catch (error) {
                            console.log('Error processing audio data:', error);
                        }
                    }
                });

                socket.current.on('codeOutput', (data) => {
                    if (data) {
                        setSpeaking("ASSISTANT")
                        onMessage({ content: JSON.parse(data), role: 'ASSISTANT', type: 'CODE' })
                    }
                })

                // Handle content end events
                socket.current.on('contentEnd', (data) => {
                    if (data.type === 'TEXT') {
                        if (role.current === 'USER') {
                            setSpeaking("ASSISTANT")
                            onEvent({
                                role: "USER",
                                event: "contentEnd",
                                type: "TEXT"
                            })
                        }
                        else if (role.current === 'ASSISTANT') {
                            setSpeaking("USER")
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentEnd",
                                type: "TEXT"
                            })
                        }

                        // Handle stop reasons
                        if (data.stopReason && data.stopReason.toUpperCase() === 'END_TURN') {
                            setSpeaking("USER")
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentEnd",
                                type: "TEXT"
                            })
                        } else if (data.stopReason && data.stopReason.toUpperCase() === 'INTERRUPTED') {
                            // console.log("Interrupted by user");
                            setSpeaking("USER")
                            audioPlayer?.bargeIn();
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentEnd",
                                type: "TEXT"
                            })

                        }
                    }
                    else if (data.type === 'AUDIO') {
                        // When audio content ends, we may need to show user thinking indicator
                        if (isStreaming.current) {
                            onEvent({
                                role: "ASSISTANT",
                                event: "contentEnd",
                                type: "AUDIO"
                            })
                        }
                        setSpeaking("USER")
                    }
                });

                // Stream completion event
                socket.current.on('streamComplete', () => {
                    if (isStreaming) {
                        // onEvent({
                        //     role: "ASSISTANT",
                        //     event: "streamComplete",
                        //     type: "AUDIO"
                        // })
                        // stopStreaming();
                    }
                });

                // Handle connection status updates
                socket.current.on('connect', () => {
                    setSocketConnected(true);
                    sessionInitialized.current = false
                    resolve(true)
                });
                socket.current.on('disconnect', () => {
                    setSocketConnected(false)
                    sessionInitialized.current = false;
                });

                socket.current.on('error', (error) => {
                    console.log("Server error:", error);

                });
            } catch (e) {
                console.log(e)
                setSocketConnected(false)
                onEvent({
                    role: 'SYSTEM',
                    event: "Client Error",
                    type: 'ERROR'
                })
                resolve(false)
            }
        })
    }

    useEffect(() => {
        // connectSocket()
        return () => {
            setSocketConnected(false)
            socket.current?.disconnect();
        }
    }, [])
    useEffect(() => {
        if (!socket.current) return;
        const interval = setInterval(() => {
            lastPingRef.current = Date.now();
            socket.current?.emit("ping");
        }, 1000);

        return () => clearInterval(interval);
    }, [socket.current]);


    return { socket: socket, isStreaming: isStreaming, sessionInitialized: sessionInitialized, connectSocket, initializeSession, socketConnected, ping, speaking }
}