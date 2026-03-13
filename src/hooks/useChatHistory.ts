import { chatHistoryType, Event } from "@/types";
import { AudioPlayer } from "@/utils/AudioPlayer/AudioPlayer";
import { base64ToFloat32Array } from "@/utils/AudioPlayer/converter"
import { useCallback, useEffect, useState } from "react";

export type tokens = {
    inputTokens: number,
    outputTokens: number
}


export const useChatHistory = (
    audioPlayer: React.RefObject<AudioPlayer | null>,
    setAiSpeaking: React.Dispatch<React.SetStateAction<boolean>>,
    setUserSpeaking: React.Dispatch<React.SetStateAction<boolean>>
) => {
    const [chatHistory, setChatHistory] = useState<chatHistoryType[]>([]);
    const [tokens, setTokens] = useState<tokens>({ inputTokens: 0, outputTokens: 0 })
    const handleTextOutput = useCallback((data: chatHistoryType) => {
        if (data.content) {
            const messageData = {
                role: data.role,
                content: data.content,
                type: data.type
            };

            if (messageData.type === 'CODE') {
                setChatHistory((prev) => [...prev, messageData])
                return;
            }

            setChatHistory((prev) => {
                if (prev.length > 0 && messageData.role === prev[prev.length - 1]?.role && messageData.type === prev[prev.length - 1]?.type) {
                    // Copy the array without mutating
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                        role: data.role,
                        content: prev[prev.length - 1].content + " " + data.content,
                        type: data.type
                    };
                    return updated;
                }

                return [...prev, messageData];
            });
        }
    }, []);

    const onMessage = useCallback((data: chatHistoryType) => {
        handleTextOutput({
            role: data.role,
            content: data.content,
            type: data.type
        });
    }, [])
    const onAudio = useCallback((data: string) => {
        console.log(data)
        try {
            setAiSpeaking(true);
            const audioData = base64ToFloat32Array(data);
            if (audioPlayer?.current) {
                audioPlayer?.current.playAudio(audioData);

            }
        } catch (e) {
            console.log(e)
        }
    }, [])
    const onEvent = useCallback((event: Event) => {
        if (event.type === 'TEXT') {
            if (event.role == 'USER') {
                if (event.event == "contentStart") {
                    setUserSpeaking(true);
                    setAiSpeaking(false)
                }
            }
            else if (event.role === 'ASSISTANT') {
                setUserSpeaking(false)
                setAiSpeaking(true)
            }
        }
    }, [])

    const onTokens = useCallback((data: tokens) => {
        setTokens(data)
    }, [])
    useEffect(()=>{
        console.log(tokens)
    },[tokens])
    return { chatHistory, tokens, onMessage, onAudio, onEvent, onTokens }
}
