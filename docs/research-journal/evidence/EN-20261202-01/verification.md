# EN-20261202-01 – Tích hợp nhập vai ISC vào Adaptive English

Ngày thực hiện: 02/12/2026 (Asia/Saigon). Người yêu cầu: chủ dự án. Thực hiện: Claude (agent). Thành viên khác: chưa xác nhận.

## Phạm vi đã làm
- Nội dung: 3 khu, 18 gian đang hiển thị, xuất từ `isc-platform/backend/data/isc.db` (bản trên máy ngày 02/12/2026) sang `english-learning-platform/src/lib/roleplay/stations.ts`.
- Học sinh: `/student/roleplay` (dấu A/B, gợi ý gian tiếp theo, lịch sử) và `/student/roleplay/[slug]` (5 bước như ISC). Logic giọng đọc, micro, chấm khớp, nói theo cấu trúc, nói tự do giữ nguyên từ `speech.tsx` của ISC; chỉ đổi màu và cú pháp lặp Set.
- Lưu: bảng `RolePlayPractice`; mỗi lượt thêm một `LessonAttempt` kỹ năng `speaking` với `assessmentStatus = completion_only` (không quy đổi % khớp thành trình độ Nói).
- Giáo viên: `/teacher/roleplay` (tổng quan và chi tiết A/B theo gian, theo lớp của giáo viên).
- Menu: thêm "Nhập vai" cho học sinh và giáo viên.

## Kiểm thử đã chạy (môi trường container Linux, không phải máy chủ dự án)
| Kiểm thử | Kết quả | Log |
|---|---|---|
| TypeScript `tsc --noEmit` trên file mới + auth/prisma | PASS exit 0 | typecheck.log |
| `next build` sandbox chỉ gồm route nhập vai | PASS exit 0, 6 route | next-build.log |
| API trên SQLite thử, dữ liệu giả | 12 PASS / 0 FAIL, exit 0 | api-test.log, api-test.sh |
| Migration dev.db | Áp dụng được, số dòng không đổi | devdb-migration.log |

Lần chạy API đầu tiên trong phiên bị 400 ở 4 ca vì kịch bản thử dùng sai số câu của vai (4 thay vì 5); đã sửa kịch bản, không sửa mã. Lần chạy ghi log là lần thứ hai.

## Chưa làm / giới hạn
- Chưa chạy `npm run build` đầy đủ của toàn dự án trên máy; chưa chạy bộ test cũ (tests/*.cjs).
- Chưa thử trên trình duyệt thật: giọng đọc, micro, mobile/iOS. Nhận dạng giọng nói phụ thuộc trình duyệt (Chrome/Edge).
- Chưa áp migration PostgreSQL production (`postgres.sql`) và chưa deploy.
- Không chuyển: cuộc thi KHKT, giám khảo, trình sửa gian cho admin, đăng nhập mã lớp + PIN của ISC.
- dev.db có lệch cấu trúc từ trước (xem devdb-migration.log), không xử lý trong phiên này.
