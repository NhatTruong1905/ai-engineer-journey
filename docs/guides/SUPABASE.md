# Supabase Auth và study sessions

Mã ứng dụng đã hỗ trợ Supabase; việc tạo project, áp dụng migration và xác minh Auth/Data API trên tổ chức `jrypccttnfmohhouhgum` còn chờ kết nối được cấp quyền. Link tổ chức không phải Project URL hoặc project ref. Không có thông tin đăng nhập hay dữ liệu cloud cá nhân được ghi vào repository.

## Kết nối và cấu hình project

1. Kết nối Supabase trong ChatGPT/Codex và cấp quyền cho tổ chức đã gửi. Kiểm tra danh sách project trước khi tạo mới; dùng project development miễn phí, không tự nâng gói. Agent cần tools quản lý project và migration để thực hiện phần remote.
2. Áp dụng [migration study sessions](../../supabase/migrations/20270101000000_study_sessions.sql) một lần qua MCP `apply_migration`, SQL Editor hoặc Supabase CLI. Migration được version hóa; không chạy lại trực tiếp trên bảng đã tồn tại. Kiểm tra advisors và migrations sau khi áp dụng.
3. Bật Email Auth. Trong Auth → URL Configuration, đặt Site URL theo origin đang chạy và cho phép redirect chính xác đến `http://127.0.0.1:3000/settings`. Nếu dùng hostname/port khác hoặc deploy, thêm URL tương ứng. Email template dùng liên kết xác nhận mặc định của Supabase (`ConfirmationURL`).
4. Sao chép `.env.example` thành `.env.local`; điền **Project URL** và **publishable key**:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
   ```

5. Khởi động lại `npm run dev`, hoặc build lại trước khi `npm start`. Next.js đóng gói biến `NEXT_PUBLIC_*` tại thời điểm build. Không dùng secret/service-role key trong hai biến này.
6. Settings → Account & cloud sessions → Email sign-in link. Mở email trong cùng browser đã yêu cầu link vì ứng dụng dùng PKCE. Sau xác nhận, SDK đổi code, giữ phiên và tự refresh token trong browser. Không có server-rendered dữ liệu tài khoản; mọi quyền truy cập bảng được PostgreSQL RLS kiểm tra.

Thiếu cấu hình thì ứng dụng dùng local như trước. Trong chế độ cloud mà login hết hạn, ứng dụng yêu cầu đăng nhập lại hoặc chọn **Use local sessions on this device**. Không âm thầm lưu cloud draft vào local.

Nguồn kỹ thuật: [Supabase email passwordless](https://supabase.com/docs/guides/auth/auth-email-passwordless), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs).

## Phạm vi dữ liệu và contribution

- Cloud chỉ chứa study sessions của tài khoản hiện tại. Dashboard, heatmap, streak và biểu đồ phút cùng đọc tập sessions này; không cộng local vào cloud.
- Heatmap hiện tại là cửa sổ trượt 364 ngày, phân mức theo thời gian học. Đây là contribution học tập trong ứng dụng, không phải đồng bộ commits GitHub.
- Notes, progress, resources, projects và settings là dữ liệu chung của browser này, có nhãn local. Không tự gán hoặc gửi các nhóm đó lên tài khoản.
- Tải đủ lịch sử bằng cursor UUID, mỗi trang 1.000 dòng. Refetch khi login, quay lại tab hoặc bấm Reload cloud sessions; chưa có Realtime hay offline queue. Khi tải lỗi, giữ bản cloud gần nhất đã xác nhận và hiển thị lỗi.
- Create giữ UUID xuyên suốt retry. Update/delete dùng `updated_at` để phát hiện xung đột. Sau conflict, đóng form, reload rồi mở bản mới để chỉnh sửa.
- Lỗi lưu giữ nội dung form đang mở. Draft chưa lưu chỉ ở bộ nhớ; đóng dialog/trang sẽ mất draft. Không có tự động lưu draft offline.
- Khi đổi account, xóa state sessions của account cũ và bỏ qua kết quả request cũ. Đăng xuất có chủ đích chuyển về local; local sessions trước đó được giữ.

## Chuyển sessions và backup

Export local backup trước khi chuyển. Settings → Preview local transfer hoặc chọn backup v1 tại mục Account & cloud sessions. Xác nhận số sessions và email đích. Chỉ sessions được sao chép, giữ timestamp gốc; `source_local_id` giữ ID v1 kể cả không phải UUID. Unique `(user_id, source_local_id)` chống nhập lại và không ghi đè session đã sửa trên cloud.

Import tuần tự; khi lỗi báo số đã thêm/đã có và cho retry cùng nguồn. Không xóa local. Nếu tải lại lịch sử sau import lỗi, dùng Reload cloud sessions trước khi tiếp tục. Import cùng nội dung nhưng IDs khác được coi là sessions khác; xóa một session cloud rồi import lại nguồn đó có thể tạo lại session.

Backup & restore / Reset workspace vẫn chỉ thao tác **local**. Export cloud sessions backup tạo JSON v1 gồm cloud sessions và các nhóm dữ liệu local hiện có; file này không chứa auth tokens. Restore local không tự ghi cloud. Không có nút bulk delete cloud; xóa từng session ở Study sessions sau xác nhận.

## Kiểm thử

`npm test` chạy domain/repository và PostgreSQL nhúng PGlite. SQL migration thật được thực thi với roles/`auth.uid()` fixture để kiểm tra constraints, grants, RLS và conflict. Đây không phải Supabase Auth/Data API thật.

`tests/supabase.integration.test.ts` chỉ chạy khi đặt biến sau **trên project test tách biệt**, đã áp dụng migration và có hai test users email/password:

```text
SUPABASE_TEST_ALLOW_WRITES=true
SUPABASE_TEST_URL=<test project URL>
SUPABASE_TEST_PUBLISHABLE_KEY=<test publishable key>
SUPABASE_TEST_EMAIL_A=<test user A>
SUPABASE_TEST_PASSWORD_A=<test password A>
SUPABASE_TEST_EMAIL_B=<test user B>
SUPABASE_TEST_PASSWORD_B=<test password B>
```

Chạy `npx vitest run tests/supabase.integration.test.ts`. Test không tự đọc `.env.local`; truyền biến vào process, không đưa credentials vào Git hoặc chat. Test tạo sessions giả được nhận diện là automated fixtures rồi dọn các IDs đã tạo, không dùng account học cá nhân. Cần kiểm tra cleanup nếu test bị ngắt hoặc mạng lỗi. Luồng email link thật vẫn cần kiểm tra thủ công qua inbox và redirect URL.

E2E cloud sử dụng Supabase SDK thật với HTTP responses bị intercept, không gửi email hoặc ghi database bên ngoài. Để chạy bằng PowerShell, ở terminal riêng:

```powershell
$env:NEXT_PUBLIC_SUPABASE_URL='https://journey-test.supabase.co'
$env:NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='sb_publishable_test'
npm run build
$env:CLOUD_E2E='1'
npm run test:e2e -- tests/e2e/cloud.spec.ts
```

Đóng terminal test hoặc xóa ba biến trên và **build lại với cấu hình thật/local** trước khi dùng ứng dụng. Không dùng build với dummy URL để học. Suite cloud mặc định được skip; các test hồi quy local vẫn chạy với `npm run test:e2e`.
