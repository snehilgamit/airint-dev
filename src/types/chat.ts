import { role } from "@/types/index"

export interface chatHistoryType {
  role: role
  content: string
  type: 'TEXT' | 'CODE'
}
