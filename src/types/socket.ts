import { role } from "./chat"

export type Event = {
    role: role
    event: string,
    type: "TEXT" | "AUDIO" | "ERROR"
}