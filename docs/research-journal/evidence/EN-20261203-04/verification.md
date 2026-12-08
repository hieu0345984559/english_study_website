# Minh chứng EN-20261203-04 — Kiểm tra lưu dữ liệu đăng nhập

## Kết quả

Cấu hình cho thấy dữ liệu đăng ký/session trên Render không được lưu bền vững. Đây là chẩn đoán cấu hình, chưa phải bằng chứng một request cụ thể bị lỗi.

- `prisma/schema.prisma` dùng SQLite `file:./dev.db`; `prisma/dev.db` có trong Git làm ảnh dữ liệu ban đầu.
- Render dùng build command `npm ci && npx prisma generate && npm run build`, không gọi `npm run build:vercel`. Script `build:vercel` mới dùng schema PostgreSQL và yêu cầu `DATABASE_URL`.
- Workspace Render không có Postgres instance. Service chạy Free; filesystem của service là tạm. Render nêu SQLite/local file bị mất khi redeploy, restart hoặc service spin down: [Render Free](https://render.com/docs/free).
- Vì vậy tài khoản/session mới có thể tồn tại trên instance hiện tại nhưng bị mất khi instance dừng/khởi động lại; deploy mới trở về `dev.db` đã commit. Đây là lời giải thích khả dĩ và phù hợp cấu hình cho việc tài khoản không còn tìm thấy.
- Route đăng ký tạo User và hồ sơ kỹ năng trong transaction; route đăng nhập đọc User và tạo Session. Không thấy route chủ động bỏ lưu User.
- Log lỗi ứng dụng và request register/login trong khoảng đã truy vấn không có bản ghi. Không tạo request đăng nhập/đăng ký, không đọc/ghi database, không đọc secret.

## Giới hạn và hướng xử lý

Chưa thể khẳng định tài khoản cụ thể nào đã mất hoặc request nào lỗi. Để lưu bền cần chuyển production Prisma sang PostgreSQL, kết nối database, áp schema/migrations đã đối chiếu và sao lưu/cutover dữ liệu tài khoản an toàn. Chưa đổi cấu hình hay dữ liệu.
