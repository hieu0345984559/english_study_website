# EN-20261203-05 — Kết nối PostgreSQL production

Ngày ghi nhận: 03/12/2026 (Asia/Saigon)

## Kết quả đã đối chiếu
- Supabase project adaptive-english-db, ref rarldbpjhjzaceyaeynf, organization aifus Org, Singapore, trạng thái ACTIVE_HEALTHY.
- Áp dụng schema Prisma PostgreSQL: 29 bảng trong public; RLS bật trên cả 29 bảng.
- Role Prisma runtime: LOGIN, BYPASSRLS, không có CREATEDB; có USAGE schema và SELECT/INSERT/UPDATE/DELETE trên 29 bảng.
- Pooler đúng của project: aws-1-ap-southeast-1.pooler.supabase.com, session mode 5432. Kiểm tra Prisma CLI từ máy local bằng SELECT 1 thành công.
- Host aws-0-ap-southeast-1.pooler.supabase.com trả ENOTFOUND tenant/user; aws-2 và aws-3 không kết nối được. Không suy đoán hostname pooler theo số 0.
- Render deploy dep-dc8p30dg1s2s73alnd2g, commit a91a2e014c4512d46b9ef9a4effe8557969b6d80, trạng thái live.
- GET homepage trả HTTP 200. POST /api/auth/login với email thử nghiệm thuộc example.invalid trả HTTP 401 và thông báo tài khoản không tồn tại; đây là kết quả mong đợi và xác nhận truy vấn Prisma đã đọc database thay vì lỗi 500.

## Giới hạn
- Không thử đăng ký tài khoản thật và không ghi dữ liệu thử vào production để tránh lưu bản ghi rác.
- Chưa xác nhận người dùng đăng nhập được bằng tài khoản cũ. Database mới chưa nhập tài khoản/dữ liệu từ SQLite cũ; người dùng cần đăng ký lại hoặc duyệt quy trình chuyển dữ liệu riêng.
- 29 thông báo security advisor ở mức INFO là RLS bật nhưng chưa có policy. Ứng dụng truy cập DB server-side bằng Prisma role BYPASSRLS; quyền trực tiếp của anon/authenticated đã bị thu hồi trong lần cấu hình ban đầu. Không dùng Supabase Data API trực tiếp từ trình duyệt.
- Chưa kiểm thử toàn bộ luồng đăng ký, reset mật khẩu, ghi/xóa lớp học và backup/restore.

