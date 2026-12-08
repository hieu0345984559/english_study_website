# EN-20261203-01 — kiểm tra tĩnh

- Phạm vi: Leaf AI chat tiếng Anh, nhập giọng nói qua Web Speech API trình duyệt và đọc câu trả lời bằng SpeechSynthesis.
- `npx tsc --noEmit` trong `english-learning-platform`: PASS, exit 0.
- Không chạy test suite, không gọi dịch vụ AI thật, không kiểm tra micro/giọng đọc trên trình duyệt hoặc thiết bị, không deploy.
- Các tính năng giọng nói cần trình duyệt hỗ trợ Web Speech API, quyền microphone và cấu hình MWAPI hợp lệ để chatbot trả lời.
- Journal export: dùng Python bundled có lxml; export và --check PASS, 99 entries/417 evidence items, nội dung và gói Word khớp. Script vẫn báo các cảnh báo nguồn lịch sử thiếu/thay đổi; phân trang chưa render.
