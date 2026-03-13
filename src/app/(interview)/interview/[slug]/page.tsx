"use client"

import React, { useCallback, useEffect, useRef, useState } from 'react'
// types
import { InterviewData } from '@/types'
// hooks
import { useChatHistory } from '@/hooks/useChatHistory'
import { useSocket } from '@/hooks/useSocket'
import { useAudioStream } from '@/hooks/useAudioStream'
// components
import Logo from '@/components/Header/Logo'
import { ThemeSwitcherLite } from '@/components/ThemeSwitcher/ThemeSwitcher'
import StartPageDefault from "@/components/Interview/StartPage/Default"
import Chat from '@/components/Interview/Chat/Chat'
import AiSection from '@/components/Interview/AiSection/AiSection'
// icons && utils
import { AudioPlayer } from '@/utils/AudioPlayer/AudioPlayer'
import { InterviewContext } from './context'
import { CircleDot } from 'lucide-react'
import Editor from '@/components/Interview/Editor/Editor'


const page = ({ params }: { params: { slug: string } }) => {

  const data: InterviewData = {
    uuid: "1o29",
    permissions: ["microphone","camera"]
  }


  const [started, setStarted] = useState<boolean>(true);
  const [transcriptEnabled,setTranscriptEnabled] = useState<boolean>(true)
  const audioPlayer = useRef<AudioPlayer | null>(null)

  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [userSpeaking, setUserSpeaking] = useState(false);

  const { onMessage, onAudio, onEvent, chatHistory ,tokens,onTokens } = useChatHistory(audioPlayer, setAiSpeaking, setUserSpeaking)
  const { socket, isStreaming, sessionInitialized, initializeSession, connectSocket, socketConnected, ping, speaking } = useSocket(onMessage, onAudio, onEvent, audioPlayer.current,onTokens)
  const { startStreaming, stopStreaming, initPermissions, stream, isStreamAvailable } = useAudioStream(isStreaming, sessionInitialized, socket, initializeSession, audioPlayer)


  const start = useCallback(
    async () => {
      try {
        const  s = await initializeSession()
        await startStreaming()
        setStarted(true)
      } catch (e) {
        console.log(e)
      }
    }, []
  )


  useEffect(() => {
    initPermissions(data.permissions)
  }, [])

  const value = {
    started,
    aiSpeaking,
    userSpeaking,
    audioPlayer,
    setStarted,
    setAiSpeaking,
    setUserSpeaking,
    onMessage,
    onAudio,
    onEvent,
    chatHistory,
    socket,
    isStreaming,
    sessionInitialized,
    initializeSession,
    startStreaming,
    stopStreaming,
    initPermissions,
    start,
    stream,
    isStreamAvailable,
    socketConnected,
    connectSocket,
    data,
    ping,
    speaking,
    transcriptEnabled,
    setTranscriptEnabled
  }

  return (
    <InterviewContext.Provider value={value}>
      <main className="w-full h-screen flex flex-col overflow-hidden items-center font-poopins bg-on-primary p-4 relative">

        <div className="flex w-full justify-between border-b-0 border-b-primary/40 px-3">
          <div className='font-bold'>Python Interview</div>
          <ThemeSwitcherLite />
        </div>
        <div className={`w-full h-[95%] flex rounded-4xl bg-on-background/5 mt-3 p-5 justify-between relative transition-all duration-300 overflow-hidden`}>
          <AiSection />
          <Chat />
          {/* <Editor/> */}
        </div>
        {!started &&
          <StartPageDefault />
        }
        <div className=' absolute top-3.5 left-1/2 -translate-x-1/2 z-[1000] bg-background text-on-background px-4 py-2 rounded-3xl cursor-pointer'> Input token: {tokens.inputTokens} | Output token: {tokens.outputTokens} </div>
        <div className='absolute bottom-5 right-10 text-sm'>
          <div className='flex justify-center items-center gap-1.5'>
            <CircleDot size={14} color='green' strokeWidth={3} />
            <div> All services operational</div>
          </div>
        </div>
      </main>
    </InterviewContext.Provider>
  )
}

export default page