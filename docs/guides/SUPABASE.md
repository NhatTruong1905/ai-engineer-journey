# Supabase Auth và study sessions

Mã ứng dụng đã hỗ trợ Supabase. Thông tin bên dưới là nguồn tham chiếu chính thức để người dùng và agent tìm đúng tài khoản/tổ chức khi cấu hình, kiểm thử hoặc tiếp tục phát triển.

## Tài khoản và tổ chức sử dụng

| Thông tin                     | Giá trị                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| Tài khoản sử dụng             | Tài khoản Supabase khác do người dùng chỉ định ngày 01/01/2027, có quyền truy cập tổ chức bên dưới     |
| Organization ID               | `fxyiqggzxvvwyayjfrhd`                                                                                 |
| Dashboard tổ chức             | [Mở tổ chức Supabase của AI Engineer Journey](https://supabase.com/dashboard/org/fxyiqggzxvvwyayjfrhd) |
| Tên project                   | `ai-engineer-journey` — project Free riêng, đã tạo                                                     |
| Region đã chọn                | Singapore (`ap-southeast-1`)                                                                           |
| Project ref / API URL         | `poeodrtysrzwxrdybces` / `https://poeodrtysrzwxrdybces.supabase.co`                                    |
| File cấu hình trên máy        | `.env` ở gốc repository; được Git ignore. `.env.example` chỉ chứa tên biến mẫu                         |
| Email đăng nhập / tên tổ chức | Tên tổ chức: `ntruong195205@gmail.com's Org`; không suy ra email đăng nhập từ tên tổ chức              |

Để tìm lại tài khoản, mở link Dashboard trên rồi đăng nhập bằng tài khoản có quyền vào tổ chức `fxyiqggzxvvwyayjfrhd`. Nếu không thấy tổ chức hoặc bị từ chối truy cập, kiểm tra tài khoản đang đăng nhập. Link tổ chức giúp nhận diện nơi quản lý, không phải Project URL để điền vào `.env`, và không tự cấp quyền cho MCP.

**Trạng thái mới nhất ngày 01/01/2027:** MCP đã xác minh đúng tổ chức `fxyiqggzxvvwyayjfrhd`, tên `ntruong195205@gmail.com's Org`, gói Free. Danh sách project ban đầu trống. Đã tạo `ai-engineer-journey` tại Singapore với báo giá 0 USD/tháng, ref `poeodrtysrzwxrdybces`, trạng thái `ACTIVE_HEALTHY`. [Dashboard project](https://supabase.com/dashboard/project/poeodrtysrzwxrdybces). API URL: `https://poeodrtysrzwxrdybces.supabase.co`.

Đã kiểm tra public tables/migrations trống trước khi áp migration `study_sessions` (remote version `20270101090259`). RLS bật, có bốn owner CRUD policies, bảng có 0 sessions. Đã điền URL và publishable key vào `.env`, giữ các biến khác; file vẫn được Git ignore. Auth settings HTTP 200, Email Auth bật và email confirmation bật. Anonymous Data API SELECT bị từ chối HTTP 401 / PostgreSQL `42501`. Security/health advisors không có findings; performance chỉ có hai INFO về index mới chưa dùng.

**Auth URL đã cấu hình:** Site URL `http://127.0.0.1:3000` và redirect chính xác `http://127.0.0.1:3000/settings`. Đã lưu qua Dashboard trên Brave và tải lại trang để xác minh cả hai giá trị còn đúng. Công cụ browser host không khả dụng; đã dùng điều khiển cửa sổ native và bàn phím.

**Kiểm thử dịch vụ thật:** project Free riêng `ai-engineer-journey-test`, ref `qxwiqfzqikbsoyigthda`, Singapore, cùng tổ chức. Áp cùng migration sau khi kiểm tra schema/migrations trống. `tests/supabase.integration.test.ts` đã pass với hai test users qua Supabase Auth/Data API: CRUD, đọc lại từ client thứ hai, refresh token, retry không trùng, import lặp, conflict và chặn SELECT/INSERT/UPDATE/DELETE chéo owner; anonymous bị từ chối. Hai test users và mọi sessions thử đã được dọn, SQL xác nhận cả hai số lượng bằng 0. Hàm bootstrap chỉ dùng ở project test, có token ngẫu nhiên và thời hạn, đã thay bằng handler vô hiệu hóa trả 410 với JWT check bật. File credentials test tạm đã xóa; `.env` ứng dụng vẫn trỏ project chính.

**Còn xác minh:** email magic link/PKCE qua inbox trên trình duyệt cá nhân. Lượt rà soát mới nhất ngày 01/01/2027: Auth có 1 user nhưng 0 user xác nhận email và 0 user đăng nhập; Settings vẫn ở Local workspace, bảng có 0 sessions. Người dùng đã gửi yêu cầu email nhưng chưa ghi nhận hoàn tất callback. Chưa chuyển dữ liệu cá nhân. Security advisor hiện báo WARN về leaked password protection chưa bật; đây là kiểm tra mật khẩu, chưa đổi cấu hình hoặc nâng gói. Các đoạn OAuth/tổ chức cũ bên dưới là lịch sử trước lần kết nối thành công này.

Đã chạy `codex mcp logout supabase` và `codex mcp login supabase`; sau khi người dùng hoàn tất OAuth, CLI báo `Successfully logged in to MCP server 'supabase'.` Tuy nhiên, gọi lại `list_organizations` và `list_projects` trong cuộc trò chuyện hiện tại vẫn trả về tổ chức/project cũ. Cần mở lại Codex hoặc bắt đầu phiên mới để kiểm tra với kết nối được khởi tạo lại. Chưa đủ bằng chứng để kết luận nguyên nhân là phiên MCP giữ thông tin cũ hay OAuth chọn chưa đúng tài khoản; không cần đăng xuất/đăng nhập lặp lại trước bước kiểm tra này.

Tổ chức cũ `jrypccttnfmohhouhgum` có hai project `real-estate-db` và `realestate-chatbot-index`, đã đạt giới hạn project miễn phí. Đây là lịch sử thử kết nối, **không phải tổ chức được chọn cho ứng dụng này**. Không tự dùng chung, tạm dừng hoặc sửa hai project đó để tiếp tục công việc.

Project hiện tại đã áp migration và cấu hình `.env`; các bước tạo project, áp migration và sao chép file bên dưới chỉ dùng khi thiết lập môi trường mới. Không chạy lại migration trên bảng hiện có hoặc ghi đè `.env` đang sử dụng.

## Bàn giao cho agent tiếp theo

Chốt trạng thái ngày **01/01/2027**. Đây là danh sách việc còn thiếu của đợt Supabase, không phải tiến độ học. Đọc [mục lục](../README.md), roadmap, kế hoạch, kiến trúc và [tiến độ mới nhất](../progress/PROGRESS.md) theo `AGENTS.md` trước khi sửa. Các ghi nhận thiếu kết nối MCP/test thật trong những mục lịch sử đã được thay thế bằng kết quả ở đầu tài liệu này.

### Bắt đầu phiên mới

1. Kiểm tra nhánh và `git status`/diff. Nhánh bàn giao là `learning/ai-engineer-roadmap`; người dùng đã yêu cầu commit/push các thay đổi của đợt Supabase lên nhánh này. Kiểm tra log và remote để biết kết quả thực tế, không giả định working tree sạch hoặc tự stage thay đổi của phiên khác.
2. Kiểm tra MCP thấy tổ chức `fxyiqggzxvvwyayjfrhd`, project chính `poeodrtysrzwxrdybces` và project test `qxwiqfzqikbsoyigthda`. Không tạo project mới, chạy lại migration đã áp hoặc dùng tổ chức cũ. Chỉ OAuth lại nếu kiểm tra quyền thực tế thất bại.
3. Kiểm tra project chính sẵn sàng; `.env` có đúng URL/key công khai và còn được Git ignore. Không in giá trị key/token ra log hoặc chat, không ghi đè biến khác. `.env` chính phải tiếp tục trỏ project chính, không trỏ sang project test.
4. Kiểm tra server local/port trước khi chạy `npm run dev`; không giả định tiến trình của phiên trước còn sống. Dùng đúng origin `http://127.0.0.1:3000`, callback `/settings`. Nếu đổi origin, cần cập nhật allowlist và yêu cầu link mới từ origin đó.

### Việc còn thiếu theo thứ tự

| Mã  | Trạng thái bàn giao                                                 | Việc cần tiếp tục và bằng chứng để hoàn tất                                                                                                                                                                                                                                                                                                                                                                            |
| --- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S1  | **Chưa hoàn tất — ưu tiên đầu tiên**                                | Xác nhận email và callback PKCE trên browser cá nhân. Lần kiểm tra cuối có 1 user, 0 email đã xác nhận, 0 user từng đăng nhập; Settings vẫn Local workspace. Người dùng đã báo gửi email nhưng chưa có bằng chứng mở link thành công. Hướng dẫn mở link trong cùng browser/profile đã gửi yêu cầu; xác minh Settings hiện đúng tài khoản và tải cloud sessions thành công, kể cả danh sách rỗng. Reload vẫn giữ phiên. |
| S2  | **Chưa nghiệm thu UI với dịch vụ thật**                             | Sau S1, kiểm tra UI lưu/đọc/sửa/xóa, reload, analytics cùng nguồn cloud và chuyển local/cloud đúng phạm vi. Integration test qua SDK đã pass nhưng không thay thế kiểm tra UI này. Dùng fixtures trên project test; ở account cá nhân chỉ dùng nội dung học thật do người dùng nhập. Không tự tạo buổi học giả.                                                                                                        |
| S3  | **Chưa chuyển dữ liệu cá nhân; chỉ làm khi người dùng muốn chuyển** | Người dùng export backup tại đúng browser/origin đang có dữ liệu. Xem preview số sessions và tài khoản đích, xác nhận rồi mới chuyển. Kiểm tra giữ timestamp, nhập lại không trùng, local còn nguyên. Không có dữ liệu cần chuyển thì ghi rõ không áp dụng, không tạo mẫu giả để đánh dấu hoàn thành.                                                                                                                  |
| S4  | **Còn kiểm tra cloud qua UI ở client/thiết bị thứ hai**             | Integration test đã chứng minh client thứ hai đọc được dữ liệu; còn kiểm tra browser/thiết bị thứ hai đăng nhập và tải đúng cloud sessions, analytics không cộng local hai lần. Kiểm tra với tài khoản/dữ liệu test trên project test nếu tự động hóa.                                                                                                                                                                 |
| S5  | **Chưa khép nghiệm thu toàn bộ DB1–DB5**                            | Tổng hợp bằng chứng S1–S4 theo phạm vi áp dụng. Nếu sửa code, chạy kiểm tra phù hợp, gồm hồi quy local/cloud, và ghi rõ phần dùng HTTP intercept so với Supabase thật. Cập nhật bảng kế hoạch và tiến độ theo kết quả thực tế; không đánh dấu mọi mục hoàn tất chỉ vì integration test pass.                                                                                                                           |

Nếu link hết hạn hoặc đã dùng, yêu cầu link mới từ Settings và mở link mới nhất trên cùng browser/profile. Khi lỗi, kiểm tra thông báo UI, callback origin/allowlist và Auth logs; không tắt email confirmation/RLS để vượt qua lỗi, không yêu cầu gửi magic link, OTP hoặc auth token vào docs/chat. Chưa xác minh được email được phát thành công hoặc vào inbox thì ghi rõ bước bị chặn, không suy ra từ việc có user trong Auth.

### Bảo trì và phần ngoài nghiệm thu email

- **Security advisor:** đang có WARN `auth_leaked_password_protection`; kiểm tra lại [hướng dẫn chính thức](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection), khả năng áp dụng và giới hạn gói trước khi xử lý. Không coi đây là nguyên nhân lỗi magic link, không tự nâng gói.
- **Database types:** `src/lib/supabase/database.types.ts` vẫn khai báo thủ công. Có thể sinh types từ remote và đối chiếu schema khi làm bảo trì; giữ giới hạn cột insert/update theo grants. Chưa thực hiện việc này, không phải điều kiện để người dùng bấm xác nhận email.
- **Project test:** hai users/fixtures đã bị xóa, lần cuối xác nhận 0 users và 0 sessions. Credentials tạm `.env.supabase-test` đã xóa. Hàm `integration-fixture-setup` đã bị thay bằng handler vô hiệu hóa, JWT check bật; không có bootstrap đang dùng. Nếu chạy lại test thật, chuẩn bị hai test users mới theo mục Kiểm thử, giữ credentials ở file ignored/process và dọn fixtures sau chạy. Không chạy suite ghi dữ liệu lên project chính hoặc account cá nhân.
- **Giới hạn đã chủ động chọn:** chỉ study sessions lên cloud. Notes, progress, resources, projects và settings còn local; Realtime/offline queue, FastAPI và AI là phần mở rộng riêng. Không tự triển khai chúng như lỗi còn thiếu của kết nối này.
- **Git/deploy:** người dùng đã yêu cầu push nhánh bàn giao; kiểm tra Git log/remote khi tiếp nối. Chưa deploy. Làm theo [quy trình đóng góp](../contributing/CONTRIBUTING.md); không tự tạo PR/merge. Deploy cần origin/redirect riêng và cấu hình môi trường tương ứng.

### Nơi đọc mã và ghi kết quả

- Auth/config: `src/lib/supabase/client.ts`, `src/components/cloud-settings.tsx`, `src/components/use-cloud-sessions.ts`.
- Persistence/schema: `src/lib/session-repository.ts`, `src/lib/supabase/database.types.ts`, [migration](../../supabase/migrations/20270101000000_study_sessions.sql).
- Test thật: [supabase.integration.test.ts](../../tests/supabase.integration.test.ts); cloud E2E giả lập HTTP: `tests/e2e/cloud.spec.ts`.
- Ghi kết quả và giới hạn vào [PROGRESS.md](../progress/PROGRESS.md); cập nhật trạng thái DB1–DB5/QA1 trong [UI_SUPABASE_PLAN.md](../planning/UI_SUPABASE_PLAN.md). Checklist vận hành ở mục bàn giao này là nguồn chính cho việc tiếp tục Supabase.

## Kết nối và cấu hình project

1. Kết nối Supabase trong ChatGPT/Codex bằng tài khoản có quyền vào tổ chức `fxyiqggzxvvwyayjfrhd` được ghi ở trên. Kiểm tra danh sách tổ chức/project trước khi tạo mới; dùng project development miễn phí, không tự nâng gói. Agent cần tools quản lý project và migration để thực hiện phần remote.
2. Áp dụng [migration study sessions](../../supabase/migrations/20270101000000_study_sessions.sql) một lần qua MCP `apply_migration`, SQL Editor hoặc Supabase CLI. Migration được version hóa; không chạy lại trực tiếp trên bảng đã tồn tại. Kiểm tra advisors và migrations sau khi áp dụng.
3. Bật Email Auth. Trong Auth → URL Configuration, đặt Site URL theo origin đang chạy và cho phép redirect chính xác đến `http://127.0.0.1:3000/settings`. Nếu dùng hostname/port khác hoặc deploy, thêm URL tương ứng. Email template dùng liên kết xác nhận mặc định của Supabase (`ConfirmationURL`).
4. Sao chép `.env.example` thành `.env`; điền **Project URL** và **publishable key**:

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

Chạy `npx vitest run tests/supabase.integration.test.ts`. Test không tự đọc `.env`; truyền biến vào process, không đưa credentials vào Git hoặc chat. Test tạo sessions giả được nhận diện là automated fixtures rồi dọn các IDs đã tạo, không dùng account học cá nhân. Cần kiểm tra cleanup nếu test bị ngắt hoặc mạng lỗi. Luồng email link thật vẫn cần kiểm tra thủ công qua inbox và redirect URL.

E2E cloud sử dụng Supabase SDK thật với HTTP responses bị intercept, không gửi email hoặc ghi database bên ngoài. Để chạy bằng PowerShell, ở terminal riêng:

```powershell
$env:NEXT_PUBLIC_SUPABASE_URL='https://journey-test.supabase.co'
$env:NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='sb_publishable_test'
npm run build
$env:CLOUD_E2E='1'
npm run test:e2e -- tests/e2e/cloud.spec.ts
```

Đóng terminal test hoặc xóa ba biến trên và **build lại với cấu hình thật/local** trước khi dùng ứng dụng. Không dùng build với dummy URL để học. Suite cloud mặc định được skip; các test hồi quy local vẫn chạy với `npm run test:e2e`.
