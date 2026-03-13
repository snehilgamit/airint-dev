import { createContext } from "react";
import { AudioPlayer } from "@/utils/AudioPlayer/AudioPlayer"
import { Socket } from "socket.io-client"
import { Event, InterviewData, PermissionKeys, chatHistoryType, role } from "@/types"

export type InterviewContextType = {
    started: boolean
    aiSpeaking: boolean
    userSpeaking: boolean
    transcriptEnabled: boolean
    audioPlayer: React.RefObject<AudioPlayer | null>
    setStarted: React.Dispatch<React.SetStateAction<boolean>>
    setAiSpeaking: React.Dispatch<React.SetStateAction<boolean>>
    setUserSpeaking: React.Dispatch<React.SetStateAction<boolean>>
    setTranscriptEnabled: React.Dispatch<React.SetStateAction<boolean>>
    onMessage: (data: chatHistoryType) => void
    onAudio: (data: string) => void
    onEvent: (event: Event) => void
    chatHistory: chatHistoryType[]
    socket: React.RefObject<Socket | null>
    isStreaming: React.RefObject<boolean>
    sessionInitialized: React.RefObject<boolean>
    initializeSession: () => Promise<boolean>
    startStreaming: () => Promise<boolean>
    stopStreaming: () => Promise<void>
    initPermissions: (permissions: PermissionKeys[]) => Promise<boolean>
    start: () => Promise<void>
    stream: React.RefObject<MediaStream | null>
    isStreamAvailable: boolean
    socketConnected: boolean
    data: InterviewData,
    connectSocket: () => Promise<boolean>
    ping: number,
    speaking: role,
}


export const InterviewContext = createContext<InterviewContextType | null>(null);
