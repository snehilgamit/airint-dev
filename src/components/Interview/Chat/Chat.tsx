"usr client"
import styles from "./Chat.module.css"
import dynamic from "next/dynamic"
const ScrollToBottom = dynamic(() => import("react-scroll-to-bottom"), { ssr: false })
import Message from "./Message"
import { TreePalm } from "lucide-react"
import { memo, useContext } from "react"
import { InterviewContext } from "@/app/(interview)/interview/[slug]/context"


const Chat = () => {
    const context = useContext(InterviewContext)
    if (!context) {
        return <div>Context not found</div>
    }
    const { chatHistory, speaking, socketConnected, ping, transcriptEnabled,
        setTranscriptEnabled } = context;

    const reconnectSession = () => {

    }

    return (
        <>
        <div className={`${transcriptEnabled ?'w-[70%]': 'w-[0%]'} flex flex-col selection:bg-transparent transition-all duration-700 overflow-x-hidden`}>
            <div className={`${transcriptEnabled ? 'translate-x-0' : 'translate-x-full'} flex flex-col w-full mt-6 transition-all duration-300 `}>
                <ScrollToBottom className={`w-full h-full flex overflow-hidden font-poopins rounded-2xl mt-3`}>
                    <div className="flex flex-col w-full h-full p-2 pt-0 font-inter">
                        {chatHistory.map((message, id) => (
                            <Message key={id} message={message} />
                        ))}
                        <div className={`flex w-full p-3 py-2 ${speaking == "ASSISTANT" ? "justify-start" : "justify-end"} pb-[240px]`}>
                            {speaking == "ASSISTANT" &&
                                <div className=' text-sm mt-2.5'>
                                    <div className='bg-on-surface text-on-primary rounded-full p-1'>
                                        <TreePalm size={13} />
                                    </div>
                                </div>
                            }
                            <div className={`mt-2.5 ${speaking == "ASSISTANT" ? 'text-tertiary text-start pl-1.5' : "bg-on-surface-variant/10 text-primary text-end"} px-4 py-2.5 rounded-xl  max-w-[75%]`}>
                                <div><div className={`${styles.loader}`}></div></div>
                            </div>
                        </div>
                    </div>
                </ScrollToBottom>
            </div>
        </div>
        <div className="w-full flex justify-end text-xs gap-2 absolute right-6">

                <div className='rounded-4xl px-4 py-2 w-[80px] font-semibold flex justify-center items-center cursor-default border border-on-background/40 text-on-background hover:border-tertiary transition-[border]'>
                    <span className={`${!socketConnected || ping > 400 ? 'text-red-500' : ''}`}>{socketConnected ? ping : '999+'}</span> ms
                </div>
                <div className='rounded-4xl px-4 py-2 w-[130px] font-semibold flex justify-center items-center cursor-pointer border border-on-background/40 text-on-background hover:border-tertiary transition-[border]' onClick={() => setTranscriptEnabled(prev => !prev)}>
                    {transcriptEnabled ? 'Hide' : 'Show'} transcript
                </div>
            </div>
        </>
    )
}


export default memo(Chat)