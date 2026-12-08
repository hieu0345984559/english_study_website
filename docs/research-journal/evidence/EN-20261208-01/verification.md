# EN-20261208-01 — Khắc phục kẹt tải trang, sửa từ điển offline và hoàn thiện connect.py đa nền tảng

Ngày ghi nhận: 08/12/2026 (Asia/Saigon)

## Nguyên nhân phát hiện
- Khi cổng mặc định 3000 bị tiến trình khác chiếm dụng (ghi nhận trên máy chạy thử có process chiếm cổng 3000/3001), `next dev` tự nhảy sang cổng khác (3001/3002), trong khi bản `connect.py` ban đầu chỉ kiểm tra TCP cổng 3000 rồi mở trình duyệt tới cổng 3000, dẫn tới mở nhầm ứng dụng khác hoặc trang treo.
- Thư mục `.next` dùng chung/stale trong `next dev` gây lỗi `Cannot find module './vendor-chunks/next.js'` khi truy cập `/auth/login` (HTTP 500 trong log chạy thử `next dev`).
- `src/lib/dictionary.ts` chỉ giải nén `dictionary.db.gz` khi `VERCEL === '1'`, khiến chạy local thiếu `data/dictionary.db` trả HTTP 503 ở `/api/dictionary`.
- `src/middleware.ts` dùng `new URL('/auth/login', request.url)` khiến redirect từ `127.0.0.1` sang `localhost` gây lỗi CORS khi prefetch RSC; `src/lib/store.tsx` chưa có timeout cho các lệnh `fetch` hydration.

## Thay đổi đã thực hiện
- Tạo và hoàn thiện `connect.py` hỗ trợ Linux (Ubuntu) và Windows 11: kiểm tra `node`/`npm`/`npx`, cài `node_modules` khi thiếu, tạo Prisma Client đúng hệ điều hành, giải nén `data/dictionary.db.gz` ra `data/dictionary.db`, tự chọn cổng trống (ưu tiên 3008/3000/3100+), mặc định chạy bản production local (`next start` với `BASE_URL` đồng bộ), tự động build lại khi nguồn đổi hoặc khác hệ điều hành, hỗ trợ `--dev`, chờ HTTP 200 chứa nội dung `Adaptive study` và `/api/auth/me` trước khi mở trình duyệt, và xử lý tắt sạch process con qua `SIGINT`/`SIGTERM`.
- Cập nhật `english-learning-platform/src/lib/store.tsx`: thêm timeout 8 giây (`AbortController`) cho `fetch` lúc hydrate để tránh treo vô hạn ở trạng thái khôi phục tiến trình.
- Cập nhật `english-learning-platform/src/lib/dictionary.ts`: hỗ trợ tự giải nén `dictionary.db.gz` khi chạy local nếu thiếu `dictionary.db` và bắt lỗi an toàn nếu Node chưa hỗ trợ `node:sqlite`.
- Cập nhật `english-learning-platform/src/middleware.ts`: dùng `request.nextUrl.clone()` giữ nguyên origin khi redirect đăng nhập.
- Cập nhật `.gitignore` (thêm `data/dictionary.db`) và `README.md` (thêm hướng dẫn khởi động nhanh qua `connect.py`).

## Kiểm thử đã chạy trên Linux Ubuntu (Node v24.21.0)
- `cd english-learning-platform && npx tsc --noEmit`: PASS exit 0.
- `python3 connect.py --no-browser` (cổng tự chọn 3008) và `python3 connect.py --dev --no-browser --port 3020`: khởi động thành công; `/`, `/auth/login`, `/api/dictionary?q=hello` trả HTTP 200; `/api/auth/me` khi chưa đăng nhập trả HTTP 401.
- Kiểm thử trình duyệt thật bằng `puppeteer-core` + Brave (`/opt/brave.com/brave/brave`) qua `connect.py --no-browser --port 3022`: build 63/63 routes PASS, đăng nhập Student/Teacher/Admin và kiểm tra các route `/`, `/auth/login`, `/student/home`, `/student/learn`, `/student/vocabulary`, `/api/dictionary?q=adapt` (200), `/student/roleplay`, `/student/classroom`, `/student/progress`, `/teacher/dashboard`, `/teacher/classes`, `/teacher/assignments`, `/teacher/grading`, `/admin`, `/admin/users`, `/admin/content` -> `Page errors: 0`, `HTTP 5xx: 0`, không còn lỗi CORS.
- Unit tests thuần: `tests/learning.test.cjs` (5/5 PASS), `tests/auth-cookie.test.cjs` (3/3 PASS), `tests/placement-sync.test.cjs` (3/3 PASS). Ghi nhận các kiểm thử khác: `tests/lesson-engine.test.cjs` FAIL 1/21 ở assertion cũ của `1.14. Writing Task`; `tests/vocab-scheduling.test.cjs` PASS 3/6 phần logic và FAIL 3/6 phần gọi API `127.0.0.1:3000` do không chạy server trên cổng 3000 lúc chạy unit test.

## Giới hạn
- Chỉ trực tiếp chạy kiểm thử trên Linux Ubuntu (Node v24.21.0); nhánh chạy trên Windows 11 (`npm.cmd`, `taskkill`, `query_engine-windows.dll.node`) được thiết kế theo tài liệu chuẩn nhưng chưa chạy trực tiếp trên máy Windows 11 thật.
- Không reset hoặc seed lại `prisma/dev.db`.
