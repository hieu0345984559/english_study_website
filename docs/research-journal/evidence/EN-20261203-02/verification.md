# Minh chứng EN-20261203-02

## Phạm vi

- Thêm API hội thoại nhập vai có xác thực student/admin; lấy nội dung gian và vai từ danh mục phía máy chủ, gửi câu trả lời cùng lịch sử giới hạn tới MWAPI, trả về phản hồi và câu hỏi tiếp theo.
- Thay phần luyện nói tự do theo câu hỏi cố định/chấm luật bằng hội thoại nhiều lượt; nhận câu nói qua Web Speech API, hỗ trợ gõ, đọc phản hồi bằng SpeechSynthesis.
- Cập nhật mô tả bước luyện nói nâng cao.

## Kiểm tra và phát hành

- `npm ci`: cài 192 packages, exit 0; npm báo 12 vulnerability (1 moderate, 9 high, 2 critical). Không thay dependency.
- `npx prisma generate`: PASS; tạo Prisma Client v5.21.1.
- `npx tsc --noEmit`: PASS, exit 0.
- `npm run build`: PASS, exit 0; Next.js 14.2.35, build có route `/api/roleplay/conversation` và `/student/roleplay/[slug]`. Không chạy test suite.
- `git -c core.whitespace=cr-at-eol diff --check`: PASS, exit 0.
- `py -3 scripts/export_research_journal.py` và `--check`: PASS; nội dung/đóng gói DOCX khớp. Lần đầu 100 entries/420 evidence; final check sau MB421 và MB422: 100 entries/422 evidence. Cảnh báo nguồn lịch sử thiếu/thay đổi vẫn được giữ; phân trang Word NOT_VERIFIED.
- Render service `Adaptive-English`, commit `fc93704315770b802bf18a3a27ba71e6a6f03d27`, deploy `dep-dc8jjk1srm7s73cnlg5g`: status `live`. Homepage GET 200; POST API hội thoại không session trả 401. Chi tiết ở `render-live.log`.
- Chưa thử hội thoại với session, MWAPI key production, browser/micro; không xác nhận đầu-cuối hội thoại AI. Không ghi transcript vào DB.

## Giới hạn

- Cần MWAPI key trên máy chủ để tạo lời thoại. Key production chưa được đọc hoặc xác minh.
- Nhận dạng/đọc giọng phụ thuộc Web Speech API/giọng hệ thống và quyền micro.
- Mã đã push lên `main` và deploy; chưa kiểm tra browser/micro thực tế.
