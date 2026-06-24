export type AgencyLevel = 'ACT' | 'ASK' | 'DONT_ACT'

export interface Evidence {
  id: string
  source: string
  receivedAt: string
  excerpt: string
  freshness: string
}

export interface TaskDraft {
  title: string
  course: string
  deadline: string
  confidence: number
  status: 'draft' | 'created'
  sourceId: string
}

export interface PrototypeState {
  onboardingStep: number
  connected: boolean
  reminderPermission: boolean
  onboardingComplete: boolean
  task: TaskDraft
  reminderActive: boolean
  courseCorrected: boolean
  reminderReason: string | null
  lastMessage: string | null
}

export type PrototypeAction =
  | { type: 'NEXT_ONBOARDING' }
  | { type: 'PREVIOUS_ONBOARDING' }
  | { type: 'SET_CONNECTED'; value: boolean }
  | { type: 'SET_REMINDER_PERMISSION'; value: boolean }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'EDIT_TASK'; field: 'title' | 'course' | 'deadline'; value: string }
  | { type: 'CREATE_TASK' }
  | { type: 'CORRECT_COURSE'; course: string }
  | { type: 'STOP_REMINDER'; reason: string }
  | { type: 'DISMISS_MESSAGE' }
  | { type: 'RESET' }
