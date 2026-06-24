import type { Evidence } from './types'

export const team = [
  { name: 'Trần Đức Đăng Khôi', id: '2A202600889', initials: 'ĐK' },
  { name: 'Bùi Ngọc Khánh', id: '2A202600743', initials: 'NK' },
]

export const evidence: Evidence = {
  id: 'email-001',
  source: 'Email môn AI ứng dụng · PGS. Nguyễn Minh Anh',
  receivedAt: '09:14 · 22/06/2026',
  excerpt:
    'Các nhóm nộp bản phân tích Human-Centered AI trước 23:59 thứ Sáu, ngày 26/06. Bài nộp gồm prototype và phần giải thích quyết định thiết kế.',
  freshness: 'Đồng bộ 3 phút trước',
}
