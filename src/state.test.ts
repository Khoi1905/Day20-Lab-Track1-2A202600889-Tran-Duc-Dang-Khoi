import { describe, expect, it } from 'vitest'
import { initialState, prototypeReducer } from './state'

describe('prototypeReducer', () => {
  it('chỉ tạo nhiệm vụ sau hành động xác nhận', () => {
    expect(initialState.task.status).toBe('draft')
    const next = prototypeReducer(initialState, { type: 'CREATE_TASK' })
    expect(next.task.status).toBe('created')
    expect(next.lastMessage).toContain('Chưa có thay đổi nào được gửi ra ngoài')
  })

  it('không tạo lại cùng nhiệm vụ khi retry sau khi đã created', () => {
    const created = prototypeReducer(initialState, { type: 'CREATE_TASK' })
    expect(prototypeReducer(created, { type: 'CREATE_TASK' })).toBe(created)
  })

  it('giới hạn redesigned onboarding ở hai bước', () => {
    const stepTwo = prototypeReducer(initialState, { type: 'NEXT_ONBOARDING' })
    expect(stepTwo.onboardingStep).toBe(1)
    expect(prototypeReducer(stepTwo, { type: 'NEXT_ONBOARDING' }).onboardingStep).toBe(1)
  })

  it('cho phép delay và bật reminder permission sau activation', () => {
    expect(initialState.reminderPermission).toBe(false)
    expect(prototypeReducer(initialState, { type: 'SET_REMINDER_PERMISSION', value: true }).reminderPermission).toBe(true)
  })

  it('sửa môn học nhưng giữ nguyên deadline và nguồn', () => {
    const corrected = prototypeReducer(initialState, { type: 'CORRECT_COURSE', course: 'AI ứng dụng' })
    expect(corrected.task.course).toBe('AI ứng dụng')
    expect(corrected.task.deadline).toBe(initialState.task.deadline)
    expect(corrected.task.sourceId).toBe(initialState.task.sourceId)
    expect(corrected.courseCorrected).toBe(true)
  })

  it('dừng nhắc đúng nhiệm vụ và lưu lý do cụ thể', () => {
    const recovered = prototypeReducer(initialState, { type: 'STOP_REMINDER', reason: 'Deadline đã được gia hạn' })
    expect(recovered.reminderActive).toBe(false)
    expect(recovered.reminderReason).toBe('Deadline đã được gia hạn')
  })

  it('đưa toàn bộ demo về trạng thái ban đầu', () => {
    const changed = { ...initialState, onboardingComplete: true, connected: true }
    expect(prototypeReducer(changed, { type: 'RESET' })).toEqual(initialState)
  })
})
