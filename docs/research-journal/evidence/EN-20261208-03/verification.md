# Verification — EN-20261208-03

- **Ngày**: 08/12/2026 (Asia/Saigon)
- **Nguyên nhân**:
  - Trước đây `/api/audio/upload` và `/api/audio/upload-token` kiểm tra `audioStorageReady()` (yêu cầu `BLOB_READ_WRITE_TOKEN` hoặc `BLOB_STORE_ID + VERCEL_OIDC_TOKEN` của Vercel Blob). Trên Render không có các biến này nên trả về HTTP `503: Kho ghi âm chưa được cấu hình.`.
- **Thay đổi đã thực hiện**:
  - `english-learning-platform/src/lib/audioStorage.ts`: Thêm `MAX_INLINE_AUDIO_SIZE` (3 MB) và `parseInlineAudioUrl`, đồng thời cập nhật `validateSubmissionAudio` để chấp nhận `data:audio/...;base64,...` hợp lệ (từ 500 bytes đến 3 MB) khi không dùng Vercel Blob.
  - `english-learning-platform/src/app/api/audio/upload/route.ts`: Khi `audioStorageReady()` là `false`, trả về `{ storage: 'inline', maxBytes: 3145728 }` cho request chuẩn bị và chuyển `FormData` audio thành `data:audio/...;base64,...` để lưu bền trong cột `Submission.audioUrl` trên PostgreSQL (hoặc SQLite local) mà không cần Vercel Blob. Khi `BLOB_READ_WRITE_TOKEN` có mặt, giữ nguyên luồng Vercel Blob private.
  - `english-learning-platform/src/lib/uploadAudio.ts`: Hỗ trợ nhánh `storage === 'inline'` gửi `FormData` trực tiếp tới `/api/audio/upload`.
  - `english-learning-platform/tests/audio-storage.test.cjs`: Bổ sung test `inline audio fallback works without Vercel Blob and validates data URLs`.
- **Kiểm thử đã chạy**:
  - `cd english-learning-platform && node --test tests/audio-storage.test.cjs && npx tsc --noEmit && npm run build`: PASS (exit 0, 11/11 tests PASS, 63/63 routes build thành công).
- **Giới hạn**:
  - Luồng inline giới hạn 3 MB/bản ghi (đủ cho bài nói 45–60 giây định dạng WebM/MP4/OGG). Nếu cần tệp lớn hơn (tới 20 MB), vẫn cần cấu hình `BLOB_READ_WRITE_TOKEN`.
  - Chưa chạy kiểm thử trình duyệt/micro thật trên Render sau deploy.
