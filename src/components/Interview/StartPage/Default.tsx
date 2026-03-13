"use client"
import { InterviewContext } from "@/app/(interview)/interview/[slug]/context";
import SoundWaves from "@/components/AudioPlayer/SoundWaves/SoundWaves";
import { ThemeSwitcherLite } from "@/components/ThemeSwitcher/ThemeSwitcher";
import { ICONS } from "@/consts/consts";
import sleep from "@/helpers/sleep";
import { Permission, PermissionKeys } from "@/types";
import { Circle, CircleCheck, CircleX, Dot, Loader, Mouse, Sparkle, X } from "lucide-react";
import { memo, useContext, useEffect, useMemo, useRef, useState } from "react";



const page = () => {
  const context = useContext(InterviewContext)
  if (!context) {
    return <div>Context not found</div>
  }

  const { stream, initPermissions, isStreamAvailable, initializeSession, startStreaming, connectSocket, setStarted } = context;
  const { permissions: requiredPermissions } = context?.data

  const REQUIRED_PERMISSION = Object.fromEntries(
    requiredPermissions.map(key => [
      key,
      {
        name: key.slice(0, 1).toUpperCase() + key.slice(1),
        status: false,
        Icon: ICONS[key].Icon,
        OffIcon: ICONS[key].OffIcon,
        state: 'prompt'
      },
    ])
  ) as Partial<Record<PermissionKeys, Permission>>;

  const cameraRef = useRef<HTMLVideoElement | null>(null)

  const [states, setStates] = useState<{ server: { status?: boolean, error?: boolean, current?: boolean }, prompt: { status?: boolean, error?: boolean, current?: boolean }, status: boolean, isStarted: boolean }>({
    server: { status: false, error: false, current: true },
    prompt: { status: false, error: false, current: false },
    status: true,
    isStarted: false
  });

  const [permissions, setPermission] = useState<Partial<Record<PermissionKeys, Permission>>>(REQUIRED_PERMISSION)
  const checkPermission = async () => {
    for (const key of Object.keys(REQUIRED_PERMISSION) as PermissionKeys[]) {
      try {
        const { state } = await navigator.permissions.query({ name: key as PermissionName });
        if (state === "granted") {
          setPermission((prev) => ({
            ...prev,
            [key]: {
              ...prev[key],
              status: true,
              state: 'granted'
            },
          }));
        } else if (state === 'denied') {
          setPermission((prev) => ({
            ...prev,
            [key]: {
              ...prev[key],
              state: 'denied'
            },
          }));
        }

      } catch (err) {
        console.warn(`Permission check not supported for: ${key}`, err);
      }
    }
  }

  const checkPermissions = (permissions: Partial<Record<PermissionKeys, Permission>>) => {
    return Object.values(permissions).every(p => p?.status)
  }
  const allGranted = useMemo(() => checkPermissions(permissions), [permissions]);

  const startInterview = async () => {
    try {
      setStates(prev => {
        return {
          ...prev,
          isStarted: true
        }
      })
      await sleep()
      const socket_status = await connectSocket();

      if (!socket_status) {
        setStates(prev => ({
          ...prev,
          server: {
            error: true,
          },
          status: false
        }
        ))
        return
      }
      setStates(prev => ({
        ...prev,
        server: {
          status: true,
          current: false
        },
        prompt: { current: true }
      }
      ))
      await sleep()
      const streaming_status = await initializeSession()
      if (!streaming_status) {
        setStates(prev => ({
          ...prev,
          prompt: { error: true },
          status: false
        }
        ))
        return
      }
      await startStreaming()
      setStates(prev => ({
        ...prev,
        prompt: {
          status: true,
        }
      }
      ))
      await sleep()
      setStarted(true)
    } catch (e) {
      console.log(e)
    }
  }

  const retry = () => {
    setStates({
      server: { status: false, error: false, current: true },
      prompt: { status: false, error: false, current: false },
      status: true,
      isStarted: false
    })
    startInterview()
  }

  useEffect(() => {
    if (stream.current && cameraRef.current) {
      cameraRef.current.srcObject = stream.current;
    }
  }, [isStreamAvailable])
  useEffect(() => {
    checkPermission()
    const interval = setInterval(checkPermission, 4000);
    return () => clearInterval(interval);
  }, [])

  const cancelStart = () => {
    setStates({
      server: { status: false, error: false, current: true },
      prompt: { status: false, error: false, current: false },
      status: true,
      isStarted: false
    })
  }


  return (
    <div className='absolute z-[999] top-0 left-0 w-full min-h-screen backdrop-blur-lg bg-on-background/50 flex justify-center items-center'>
      <div className={`w-[84%] h-[80vh] rounded-4xl overflow-hidden border border-primary/5 transition-all duration-500 flex ${states.isStarted ? "opacity-0 pointer-events-none" : " opacity-100"}`}>
        <div className='w-[60%] bg-background p-10 overflow-hidden overflow-y-scroll flex flex-col gap-5'>
          <div className='text-2xl font-bold flex justify-between'>
            <div className='flex items-center gap-1'>
              <div>
                <Mouse className='text-tertiary' width={22} height={22} />
              </div>
              <div>
                Python Mock Interview
              </div>
            </div>
            <div className='text-tertiary'>30 Min</div>
          </div>
          <div className=''>
            <div className='flex justify-between'>
              <span className='font-semibold'>Role:</span> Python Developer
            </div>
            <div className='flex justify-between'>
              <span className='font-semibold'>Mode:</span>
              AI-powered simulation
            </div>
            <div className='flex justify-between'>
              <span className='font-semibold'>Interview Type:</span>
              Technical + Behavioral
            </div>
            <div className='flex justify-between text-end'>
              <span className='font-semibold'> Questions: </span>
              8–12 (coding, problem-solving, and HR-style)
            </div>
          </div>
          <div>
            <div className='text-xl font-semibold'>
              How It Works
            </div>
            <div>
              <div className='flex'><Dot />AI asks role-specific questions – Python, coding challenges, and scenario-based.
              </div>
              <div className='flex'><Dot />You answer in real-time – like a real interview.</div>
              <div className='flex'><Dot />AI evaluates your response – clarity, correctness, and confidence.</div>
              <div className='flex'><Dot />Instant feedback – with suggestions for improvement.</div>
            </div>
          </div>
          <div>
            <div className='text-xl font-semibold'>
              Before You Start
            </div>
            <div>
              <div className='flex'><Dot />Ensure good internet, mic, and webcam.
              </div>
              <div className='flex'><Dot />Sit in a quiet environment.</div>
              <div className='flex'><Dot />Keep answers 2–3 minutes long.</div>
              <div className='flex'><Dot />Use STAR method for behavioral questions.</div>
            </div>
          </div>
        </div>
        <div className='w-[40%] border-l border-primary/20 bg-background/90 p-10 overflow-hidden overflow-y-scroll flex flex-col gap-4 relative'>
          <div className='font-semibold flex justify-between items-center'>
            <div>Required Permission:</div>
            <div className='text-tertiary rounded-full text-sm cursor-pointer hover:opacity-90' onClick={checkPermission}>Refresh</div>
          </div>
          <div className='flex flex-col gap-2'>
            {(Object.keys(permissions) as PermissionKeys[]).map((item) => (
              <div key={item} className='flex justify-between items-center text-lg'>
                <div className='flex gap-1 items-center text-base'>
                  {permissions[item]?.status ? <CircleCheck color='green' size={17} /> : <Circle color='red' size={17} />}
                  <div>{permissions[item]?.name}</div>
                </div>
                <div className={`bg-tertiary text-on-primary px-2 py-2 rounded-full text-sm cursor-pointer hover:bg-tertiary/40 transition-background duration-200`} onClick={() => !permissions[item]?.status && initPermissions(requiredPermissions)}>
                  {permissions[item]?.status ?
                    <>{permissions[item]?.Icon}</>
                    :
                    <>{permissions[item]?.OffIcon}</>
                  }
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col border-t border-on-background/30 pt-3 ">
            <div className="text-lg font-semibold">How to Enable Permissions If Denied?
            </div>
            <div className="opacity-80 text-sm">If you denied permission earlier (Camera, Microphone, Screen), you can enable it again through your browser settings.
            </div>
            <div className="text-xs px-3 -translate-x-0.5 py-2 mt-2.5 w-fit bg-tertiary hover:bg-tertiary/80 cursor-pointer  transition-background duration-200 font-semibold text-center rounded-xl text-background">Click here to resolve</div>
          </div>
        </div>
      </div>
      <div className={`absolute  justify-center flex items-center flex-col bg-background  rounded-4xl transition-all duration-200 ${states.isStarted ? 'left-1/2 -translate-x-1/2 w-[34%] bottom-1/2 translate-y-1/2' : 'right-[10%] w-[30%] bottom-26'}`}>
        {states.isStarted ?
          <div className="w-full p-3 py-4">
            <div className="flex justify-between items-center">
              <div className='transition-all duration-200 p-2.5 text-on-background flex gap-1 justify-start items-center text-xl font-semibold'>
                <Sparkle size={18} strokeWidth={2.5} />
                Starting Interview
              </div>
              {!states.status &&
                <div className="mr-4 cursor-pointer cancelStart" onClick={cancelStart}>
                  <X size={23} />
                </div>
              }
            </div>
            <div className="w-full px-2 mt-2 text-on-background flex flex-col gap-2 pb-2">
              <div className="border border-tertiary rounded-2xl py-2 px-3 flex justify-between items-center cursor-pointer">
                <div>Connecting Server</div>
                {states.server.error ?
                  <div>
                    <CircleX size={20} className="text-red-500" />
                  </div>
                  :
                  <div>
                    {states.server.status ?
                      <CircleCheck size={20} className="text-green-600" />
                      :
                      <Loader size={20} className="animate-[spin_3s_linear_infinite]" />
                    }
                  </div>
                }
              </div>
              <div className="border border-tertiary rounded-2xl py-2 px-3 flex justify-between items-center cursor-pointer">
                <div>Connecting AirInt Ai</div>
                {states.prompt.error ?
                  <div>
                    <CircleX size={20} className="text-red-500" />
                  </div>
                  :
                  <div>
                    {states.prompt.status ?
                      <CircleCheck size={20} className="text-green-600" />
                      :
                      <Loader size={20} className="animate-[spin_3s_linear_infinite]" />
                    }
                  </div>
                }
              </div>
              {!states.status &&
                <div className="mt-3 flex justify-center items-center font-semibold  w-full" onClick={retry}>
                  <div className="cursor-pointer text-background bg-tertiary rounded-2xl py-2 px-12">Retry</div>
                </div>
              }
            </div>
          </div>
          :
          <div className={` p-3.5 px-4 flex justify-between items-center font-medium w-full  transition-all duration-300 h-[65px]`}>
            {stream.current ?
              <div className={`${(allGranted) ? 'bg-tertiary hover:bg-tertiary/80' : 'bg-tertiary/30'} cursor-pointer  transition-background duration-200 font-semibold text-center p-2.5 px-8 rounded-4xl text-background`} onClick={startInterview}>Start</div>
              :
              <div className={`bg-tertiary/30 cursor-pointer  transition-all duration-200 font-semibold text-center p-2.5 px-8 rounded-4xl text-background`}>Initializing...</div>
            }
            <div className={`flex justify-center items-center transition-all duration-300 `}>
              {requiredPermissions.includes("camera") &&
                <div className={`transition-all duration-300  p-2.5 w-[120px] h-[65px] hover:w-[200px]`}>
                  <div className='bg-on-background w-full h-full rounded-4xl outline-background outline-2'>
                    {stream.current ?
                      <video
                        ref={cameraRef}
                        autoPlay
                        playsInline
                        muted
                        className="rounded-4xl shadow-lg w-full h-full object-cover overflow-hidden scale-x-[-1]"
                      /> :
                      <div className='w-full h-full flex justify-center items-center text-white'>
                        <div className='animate-[spin_3s_linear_infinite]'>
                          <Loader size={16} className=' text-background' />
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }
              <SoundWaves isPlaying={permissions['microphone']?.status || false} barLength={5} className='mr-2' />
            </div>
          </div>
        }
      </div>
    </div>
  )
}
export default memo(page)