import { role } from "./index"

export type Event = {
    role: role
    event: string,
    type: "TEXT" | "AUDIO" | "ERROR"
}