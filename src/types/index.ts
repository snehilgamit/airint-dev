import { JSX } from "react";

export * from "./chat"
export * from "./socket"



export type role = 'ASSISTANT' | 'USER' | 'SYSTEM'

export type PermissionKeys = "microphone" | "camera";
export type Permission = {
    name: string,
    status: boolean
    Icon: JSX.Element
    OffIcon: JSX.Element,
    state: 'granted' | 'denied' | 'prompt'
}



export type InterviewData = {
    uuid:string,
    permissions: PermissionKeys[]
}