# Day20-Lab-Track1-2A202600889-Tran Duc Dang Khoi

Prototype cho bài **Day 20 — Retention, Engagement & Habit Loop**, tiếp tục trực tiếp sản phẩm và scenario của Day 18.

StudyFlow giúp sinh viên chuyển email trường thành nhiệm vụ có nguồn kiểm chứng, có thể sửa và xác nhận trước khi đưa vào kế hoạch học tập.

## Nhóm thực hiện

- Trần Đức Đăng Khôi — 2A202600889
- Bùi Ngọc Khánh — 2A202600743

## Use case chính

Minh, sinh viên năm 2, cần gom deadline từ nhiều email trường thành một kế hoạch đáng tin để không bỏ lỡ việc quan trọng, nhưng vẫn muốn kiểm soát các suy luận của AI.

- Natural frequency: 2–4 lần/tuần trong học kỳ; có thể daily ở tuần cao điểm.
- Core action: kiểm tra nguồn và xác nhận đưa một nhiệm vụ học tập vào kế hoạch.
- Active user: user xác nhận ít nhất một nhiệm vụ có nguồn trong tuần.
- Retention metric: Weekly Core-Action Cohort Retention.
- North Star: Weekly Verified Tasks Added to Plan.

## Nội dung Day 20

Prototype gồm:

1. Current State / baseline tối thiểu phục vụ onboarding audit.
2. Customer Retention Canvas.
3. Core Action và Active User.
4. Natural Frequency và Retention Metric.
5. Onboarding Audit.
6. Redesigned Onboarding → First Core Action.
7. Before/After và Recovery Path.
8. Measurement Ladder.
9. North Star và Input Metrics.
10. Nature vs Nurture.
11. Hook Review.
12. Metric Tracking Requirement.
13. Demo Path 8 phút.

Luồng onboarding mới delay reminder permission tới sau `task_created → activation_reached`. Nếu user không cấp quyền email, họ vẫn có thể hoàn thành first core action bằng email mẫu.

## Chạy dự án

```bash
npm install
npm run dev
```

Kiểm thử và build production:

```bash
npm test
npm run build
```

Toàn bộ dữ liệu trong prototype là dữ liệu mô phỏng. Ứng dụng không kết nối email, mô hình AI, analytics hoặc API bên ngoài.

## Triển khai

Workflow GitHub Pages chạy khi có commit được đẩy lên nhánh `main`.

`https://khoi1905.github.io/Day20-Lab-Track1-2A202600889-Tran-Duc-Dang-Khoi/`
