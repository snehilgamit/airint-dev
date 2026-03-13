import { InterviewContext } from '@/app/(interview)/interview/[slug]/context'
import SoundWaves from '@/components/AudioPlayer/SoundWaves/SoundWaves'
import { ArrowDownUp, Divide, Dot, DotIcon, Loader, MessageSquareText, Signal, Wifi } from 'lucide-react'
import React, { memo, useContext, useEffect, useRef, useState } from 'react'

const AiSection = () => {
    const context = useContext(InterviewContext)
    const totalTime = 480;
    const cameraRef = useRef<HTMLVideoElement | null>(null)
    const aiVideoRef = useRef<HTMLVideoElement | null>(null)
    const [time, setTime] = useState(totalTime);

    if (!context) {
        return <div>Context not found</div>
    }
    const { stream, isStreamAvailable, aiSpeaking, userSpeaking, data, ping, socketConnected, connectSocket, start, speaking,transcriptEnabled } = context
    const { permissions } = data

    const reconnectSession = async () => {
        const val = await connectSocket()
        console.log(val)
        start()
    }
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prev =>{
                if(prev==0){
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    useEffect(() => {
        if (stream?.current && cameraRef.current) {
            cameraRef.current.srcObject = stream.current;
        }
    }, [isStreamAvailable])

    useEffect(() => {
        if (!aiVideoRef.current) return

        if (speaking == "ASSISTANT") {
            aiVideoRef.current.playbackRate = 5
            aiVideoRef.current.style.filter = "grayscale(0%)"
        }
        if (speaking == "USER") {
            aiVideoRef.current.playbackRate = 0.5
            aiVideoRef.current.style.filter = "grayscale(100%)"
        }

    }, [speaking])
    return (
        <div className={`${transcriptEnabled ? 'w-[28%]':'w-full'} transition-all duration-700  h-full flex flex-col items-center gap-4 justify-between`}>
            <div className={`${transcriptEnabled?'w-full':'w-[34%]'} flex flex-col gap-3 transition-all duration-700 `}>
                <div className={`w-full ${transcriptEnabled ? 'h-[250px]':'h-[290px]'} transition-all duration-300 justify-center items-center flex rounded-4xl bg-on-surface-variant/10 flex-col relative py-6 gap-4`}>
                <SoundWaves isPlaying={speaking === "ASSISTANT"} barLength={15} barWidth={6} />
                    {/* <div className={`w-[180px] h-[180px] rounded-full overflow-hidden justify-center transition-all duration-700 flex ${speaking == "ASSISTANT" ? 'scale-[1.02]' : 'scale-[0.8]'}`}>
                        <video ref={aiVideoRef} width={600} autoPlay loop playsInline muted className="transition-filter scale-[1.5] duration-700">
                            <source id="blob-video-source" src="/blob_gradient_with_alpha-1.mov" type="video/mp4" />
                        </video>
                    </div> */}
                </div>
                {permissions.includes("camera") &&
                    <div className='w-full h-[250px]'>
                        {stream.current ?
                            <video
                                ref={cameraRef}
                                autoPlay
                                playsInline
                                muted
                                className="rounded-4xl shadow-lg w-full h-full object-cover overflow-hidden scale-x-[-1]"
                            /> :
                            <div className=' w-full h-full flex justify-center items-center text-white bg-on-surface rounded-4xl'>
                                <div className='animate-[spin_3s_linear_infinite]'>
                                    <Loader size={16} className=' text-background' />
                                </div>
                            </div>
                        }
                    </div>
                }
            </div>
            <div className={`${transcriptEnabled ? 'w-full':'w-[34%]'} transition-all duration-700 relative flex items-center flex-col gap-2 mb-7`}>
                <div className='h-[65px] w-full rounded-4xl bg-on-background p-3.5 px-5 flex justify-between items-center font-medium'>
                    {socketConnected ?
                        <div className='p-2 px-6 bg-red-500 rounded-4xl cursor-pointer'>End</div> :
                        <div className='p-2 px-6 bg-red-500 rounded-4xl cursor-pointer' onClick={reconnectSession}>Reconnect</div>
                    }
                    <div className='flex justify-center items-center gap-3'>
                        <SoundWaves isPlaying={speaking === "USER"} />

                        <div className='text-surface'>
                            {time / 60 < 10 ? '0' + Math.floor(time / 60) : Math.floor(time / 60)}:{time % 60 < 10 ? '0' + Math.floor(time % 60) : Math.floor(time % 60)} / <span className=' opacity-90 font-normal pl-1'>{totalTime / 60 < 10 ? '0' + totalTime / 60 : totalTime / 60}:{totalTime % 60 < 10 ? '0' + totalTime % 60 : totalTime % 60}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default memo(AiSection)