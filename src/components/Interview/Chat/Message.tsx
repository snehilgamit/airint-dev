import { TreePalm } from "lucide-react"
import SyntaxHighlighter from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"
import { memo, useContext } from "react"
import { InterviewContext } from "@/app/(interview)/interview/[slug]/context"
const Message = ({ message }: any) => {
  const context = useContext(InterviewContext)
  if (!context) {
    return <div>Context not found.</div>
  }
  const { aiSpeaking,userSpeaking } = context;
  return (
    <>
      <div className={`flex w-full p-3 py-2 transition-all animate__fadeIn animate__slower ${message.role === "ASSISTANT" ? "justify-start" : "justify-end"} `}>
        {message.role === 'ASSISTANT' &&
          <div className=' text-sm mt-2.5'>
            <div className='bg-on-surface text-on-primary rounded-full p-1'>
              <TreePalm size={13} />
            </div>
          </div>
        }
        <>
          {message.type === 'TEXT' ?
            <div className={`${message.role === "ASSISTANT" ? 'text-tertiary text-start pl-1.5' : "bg-on-surface-variant/10 text-primary text-end"} px-4 py-2 rounded-xl  max-w-[75%]`}>
              {message.content}
            </div> :
            <SyntaxHighlighter
              style={oneDark}
              language={message.content.language || "javascript"}
              customStyle={{ fontSize: "12px", lineHeight: "1.6", width: '75%', borderRadius: '8px', overflow: 'hidden', marginLeft: '6px', padding: '16px 14px' }}
            >
              {message.content.code}
            </SyntaxHighlighter>
          }
        </>
      </div>
    </>
  )
}

export default memo(Message)