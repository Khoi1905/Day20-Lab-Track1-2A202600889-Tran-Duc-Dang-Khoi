import type { PrototypeAction, PrototypeState } from './types'

export const initialState: PrototypeState = {
  onboardingStep: 0,
  connected: false,
  reminderPermission: false,
  onboardingComplete: false,
  task: {
    title: 'Hoàn thành bản phân tích Human-Centered AI',
    course: 'Thiết kế tương tác',
    deadline: '23:59 · Thứ Sáu, 26/06/2026',
    confidence: 72,
    status: 'draft',
    sourceId: 'email-001',
  },
  reminderActive: true,
  courseCorrected: false,
  reminderReason: null,
  lastMessage: null,
}

export function prototypeReducer(
  state: PrototypeState,
  action: PrototypeAction,
): PrototypeState {
  switch (action.type) {
    case 'NEXT_ONBOARDING':
      return { ...state, onboardingStep: Math.min(state.onboardingStep + 1, 1) }
    case 'PREVIOUS_ONBOARDING':
      return { ...state, onboardingStep: Math.max(state.onboardingStep - 1, 0) }
    case 'SET_CONNECTED':
      return { ...state, connected: action.value }
    case 'SET_REMINDER_PERMISSION':
      return { ...state, reminderPermission: action.value }
    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        onboardingComplete: true,
        onboardingStep: 1,
        lastMessage: state.connected
          ? 'Đã kết nối hộp thư mẫu với quyền chỉ đọc.'
          : 'Bạn đang dùng dữ liệu mẫu. Có thể kết nối sau.',
      }
    case 'EDIT_TASK':
      return {
        ...state,
        task: { ...state.task, [action.field]: action.value },
        lastMessage: 'Đã ghi nhận chỉnh sửa của bạn cho bản nháp này.',
      }
    case 'CREATE_TASK':
      if (state.task.status === 'created') return state
      return {
        ...state,
        task: { ...state.task, status: 'created' },
        lastMessage: 'Đã tạo nhiệm vụ. Chưa có thay đổi nào được gửi ra ngoài.',
      }
    case 'CORRECT_COURSE':
      return {
        ...state,
        task: { ...state.task, course: action.course, confidence: 100 },
        courseCorrected: true,
        lastMessage:
          'Đã sửa môn học và cập nhật kế hoạch liên quan. Deadline và email nguồn được giữ nguyên.',
      }
    case 'STOP_REMINDER':
      return {
        ...state,
        reminderActive: false,
        reminderReason: action.reason,
        lastMessage: `Đã dừng nhắc cho nhiệm vụ này: ${action.reason}.`,
      }
    case 'DISMISS_MESSAGE':
      return { ...state, lastMessage: null }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

