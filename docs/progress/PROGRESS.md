# Tiến độ triển khai

Nguồn yêu cầu chính thức: [AI_ENGINEER_ROADMAP.md](../product/AI_ENGINEER_ROADMAP.md). Bản ghi này mô tả việc xây sản phẩm; không phải tiến độ học của người dùng.

## Chuẩn bị push 01/01/2027

- Người dùng yêu cầu push lên nhánh bàn giao `learning/ai-engineer-roadmap`, remote `origin`. Kiểm tra fetch trước commit: local và remote không lệch commit.
- Kiểm tra trước push: 30 tests pass, 1 integration test thật skip do credentials/test users đã dọn; format các file thay đổi pass. Lượt integration thật mở rộng trước đó đã pass, lint/typecheck và production build đã pass trong phiên; không chạy lại build/E2E cho lượt tài liệu và commit này. Không đưa `.env` hoặc credentials test vào Git.
- Nội dung chia theo nghiệp vụ: sửa hướng dẫn `.env` trên Settings; mở rộng integration test cho refresh token/client thứ hai/cleanup; tài liệu cấu hình, kết quả remote và checklist tiếp nối. Kết quả push xác minh qua remote và Git log sau thao tác; chưa tạo PR hoặc deploy.

## Bàn giao 01/01/2027 — cách tiếp tục Supabase

Đã tập trung danh sách còn thiếu, thứ tự S1–S5, tiêu chí nghiệm thu, project chính/test, trạng thái credentials và phạm vi bảo toàn dữ liệu tại [bàn giao Supabase](../guides/SUPABASE.md#bàn-giao-cho-agent-tiếp-theo). Agent phiên sau bắt đầu từ đó; chưa có bằng chứng mới về xác nhận email sau lượt rà soát bên dưới. Lượt bàn giao chỉ sửa tài liệu, không thao tác remote hoặc chạy lại test ứng dụng.

## Rà soát 01/01/2027 — còn chờ xác nhận email cá nhân

- Kiểm tra lại project chính: `ACTIVE_HEALTHY`, `.env` trỏ đúng `poeodrtysrzwxrdybces`, publishable key có cấu hình, `.env` vẫn được Git ignore. RLS bật và có đủ bốn owner policies.
- Auth có 1 user, 0 user đã xác nhận email và 0 user có `last_sign_in_at`. Bảng study sessions có 0 dòng. Tab Settings trên Brave vẫn hiển thị Local workspace và form đăng nhập. Chưa thể ghi nhận magic link/PKCE cá nhân hoàn tất.
- Còn nghiệm thu: mở link xác nhận trong cùng browser đã gửi yêu cầu, xác minh Settings có tài khoản và tải cloud sessions; sau đó kiểm tra luồng UI/reload trên dữ liệu học thật do người dùng nhập. Kiểm thử CRUD/RLS tự động trên test project đã pass ở đợt trước.
- Security advisor hiện có WARN `auth_leaked_password_protection` (kiểm tra mật khẩu rò rỉ chưa bật). Đây là cấu hình cho đăng nhập bằng mật khẩu, không phải bằng chứng lỗi email link/RLS. Xem [hướng dẫn Supabase](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection); chưa đổi gói hoặc cấu hình Auth trong lượt rà soát này.
- Thay đổi local chưa commit/push; chưa deploy. Không chạy lại test trong lượt kiểm tra trạng thái này.

## Cập nhật 01/01/2027 — Auth URL và integration test thật

- Đã lưu Site URL `http://127.0.0.1:3000` và callback `http://127.0.0.1:3000/settings` trong Dashboard project chính, tải lại trang xác minh thành công.
- Tạo project Free test tách biệt `ai-engineer-journey-test` (`qxwiqfzqikbsoyigthda`) tại Singapore, cùng tổ chức; báo giá 0 USD/tháng. Kiểm tra schema/migrations trống rồi áp cùng migration study sessions.
- Integration test thật pass với hai test users qua Auth/Data API. Bao gồm CRUD, retry, conflict, import lặp, anonymous và chặn đọc/ghi/sửa/xóa chéo owner. Đã bổ sung kiểm tra refresh token và đăng nhập từ client thứ hai để đọc dữ liệu đã lưu; chạy lại pass.
- Cleanup thành công: xóa hai test users, SQL xác nhận 0 users và 0 study sessions ở project test. Hàm bootstrap có token ngẫu nhiên/thời hạn chỉ nằm ở test project; đã thay bằng handler trả 410 và bật JWT check. File credentials test tạm đã xóa. `.env` chính được giữ nguyên; không tạo lịch sử học cá nhân.
- Email magic link/PKCE qua inbox còn đang kiểm tra; chưa đánh dấu nghiệm thu luồng email hoặc toàn bộ DB1–DB5.

## Lịch sử 01/01/2027 — đã kết nối project Supabase

- MCP đã xác minh đúng tổ chức `fxyiqggzxvvwyayjfrhd`, gói Free, danh sách project ban đầu trống. Đã tạo `ai-engineer-journey` tại Singapore với báo giá 0 USD/tháng; ref `poeodrtysrzwxrdybces`, trạng thái `ACTIVE_HEALTHY`.
- Kiểm tra public tables/migrations trống trước khi áp migration `study_sessions`, remote version `20270101090259`. RLS bật cùng bốn owner CRUD policies; bảng có 0 sessions. Không tạo dữ liệu học hoặc chuyển local data.
- Đã điền URL/publishable key vào `.env` đang được Git ignore. Auth settings HTTP 200, Email Auth bật và email confirmation bật. Anonymous Data API SELECT bị từ chối HTTP 401 / `42501`. Security và health advisors không có findings; performance INFO báo hai index mới chưa dùng.
- Chưa kiểm tra/lưu Auth Site URL và redirect: MCP không có công cụ Auth config và browser access host không khả dụng. Giá trị cần đặt cùng Dashboard nằm tại [SUPABASE.md](../guides/SUPABASE.md). Email/PKCE qua inbox, CRUD/RLS chéo hai tài khoản và migration cá nhân chưa nghiệm thu. DB1–DB5 chưa hoàn tất live; types vẫn khai báo thủ công.
- Kiểm tra sau cấu hình: `npm test` đạt 30 tests, 1 integration test thật skip do thiếu project test và hai test users; `npm run build` pass, Next.js xác nhận nạp `.env`. Chưa chạy lại E2E trong lượt cấu hình remote này.

## Lịch sử 01/01/2027 — kết nối remote và file môi trường

- Đã đăng xuất/đăng nhập lại MCP Supabase bằng CLI; người dùng hoàn tất OAuth và CLI báo thành công. Công cụ của cuộc trò chuyện hiện tại vẫn trả tổ chức/project cũ; cần kiểm tra lại trong phiên Codex mới trước khi tiếp tục remote. Chưa xác nhận được quyền truy cập tổ chức đích.
- Người dùng đã chọn tài khoản khác với tổ chức `fxyiqggzxvvwyayjfrhd` làm nơi sử dụng chính thức. Thông tin nhận diện, Dashboard và cách agent tiếp tục được lưu tập trung tại [Tài khoản và tổ chức Supabase](../guides/SUPABASE.md#tài-khoản-và-tổ-chức-sử-dụng). Kiểm tra lại MCP vẫn chỉ thấy tổ chức cũ; cần kết nối lại bằng tài khoản có quyền vào tổ chức mới. Chưa tạo project hoặc có URL/key thật.
- Supabase MCP đã kết nối được. Yêu cầu tạo project miễn phí riêng `ai-engineer-journey` tại Singapore trong tổ chức `jrypccttnfmohhouhgum` bị từ chối vì tài khoản đã đạt giới hạn 2 project miễn phí. Chưa tạo project, áp migration hoặc thay đổi project hiện có; người dùng sẽ kết nối tài khoản khác để tiếp tục.
- Đã tạo `.env` ở gốc từ `.env.example`, với hai biến rỗng; file được Git ignore. Hướng dẫn và thông báo Settings dùng tên `.env`. Chưa có URL/key thực tế cho ứng dụng.
- Next.js xác nhận nạp `.env`; production build, lint và 30 tests pass; 1 test Supabase thật skip vì chưa có môi trường test. Chưa nghiệm thu Auth/RLS remote.
- Các ghi nhận thiếu quyền MCP bên dưới là lịch sử của đợt triển khai trước.

## Auth và lưu study sessions — đợt triển khai trước

- Đã triển khai migration `study_sessions`, allowlist curriculum, constraints, index, RLS owner CRUD và column grants. Trigger kiểm tra thời gian, bảo vệ identity và cấp version `updated_at`.
- Đã thêm Supabase client tùy chọn, email magic link/PKCE, đăng xuất, giữ phiên/refresh qua SDK. Khi chưa có cấu hình vẫn dùng local. Phiên cloud hết hạn yêu cầu login lại hoặc chọn local rõ ràng.
- Đã tách session repository bất đồng bộ và lifecycle auth/request. Create giữ UUID khi retry; update/delete phát hiện conflict; tải lịch sử bằng cursor qua giới hạn 1.000 dòng; đổi tài khoản xóa rows và bỏ kết quả request cũ. Form chờ server xác nhận, giữ nội dung khi lỗi trong lúc còn mở.
- Dashboard, heatmap, streak và phút học dùng một tập sessions local hoặc cloud. Local learner state và backup/reset giữ nguyên; không tự hoàn thành topic, không tạo lịch sử học cá nhân.
- Settings có preview chuyển sessions local hoặc backup v1 sang email đích, unique source IDs chống trùng, báo số đã thêm/đã có, giữ local và không ghi đè cloud edits. Có export cloud sessions thành backup v1 với các nhóm dữ liệu local hiện có.
- Kiểm thử: 30 tests pass (19 domain cũ, 7 repository, 4 SQL PostgreSQL nhúng). Một test Supabase Auth/Data API thật được skip do chưa có project test/credentials được cấp quyền. Migration thật được thực thi trên PGlite với fixture `auth.uid()` và roles; đây không phải nghiệm thu Supabase Auth thật.
- E2E production local: 36/36 regression pass trên Chromium desktop/Pixel 7 emulation; lượt tổng hợp với 10 ca cloud cũng đạt 46/46. E2E cloud cuối: 12/12 pass với SDK thật và HTTP bị intercept, kiểm tra retry/draft, email feedback/link hết hạn, hết phiên, import lặp, late response sau đổi account. Axe không có violations trên Settings cloud trong phạm vi test. Đã xem screenshot mobile/desktop; detector trả `[]`. Chưa gửi email thật hoặc xác minh redirect qua inbox.
- Typecheck, lint (không warning), format check và production build pass. Chưa deploy ứng dụng.
- **Remote còn bị chặn:** chưa có Supabase connection được cấp quyền trong phiên. Chưa tạo project, áp migration, sinh types từ remote hoặc chạy Auth/RLS qua Data API thật. Docker CLI có trên máy nhưng daemon chưa chạy nên chưa chạy Supabase local. DB1–DB5 có mã triển khai nhưng chưa nghiệm thu live; không đánh dấu hoàn tất.
- Hướng dẫn cấu hình, chuyển dữ liệu và chạy test thật: [SUPABASE.md](../guides/SUPABASE.md). Các mục MVP/UI bên dưới là lịch sử kiểm thử trước tích hợp này.

## Milestone 1–4

- M1: Đã khởi tạo Next.js/TypeScript/Tailwind/shadcn, shell responsive, curriculum 40 topic, 7 nhóm stage/branch, resources và project templates, schema/storage v1.
- M2: Đã triển khai dashboard, roadmap list/React Flow, topic detail/status, prerequisite gợi ý và persistence.
- M3: Đã triển khai CRUD resources/notes/projects/milestones, search/filter, preferences, export/import/reset có validation và xác nhận.
- M4: Đã triển khai CRUD study sessions, heatmap, timezone/streak, Recharts, accessibility và test suites. Hoàn tất kiểm tra MVP trên production server local.

## Kiểm tra đã chạy

- `npm run format:check`: pass.
- `npm run lint`: pass, không lỗi hoặc warning lint.
- `npm run typecheck`: pass; chạy `next typegen` trước `tsc --noEmit` để hoạt động trên checkout mới chưa có `.next`.
- `npm test`: 19/19 unit tests pass.
- `npm run build`: production build pass, gồm workspace routes, guide và app icon.
- `npm run test:e2e`: 30/30 pass (15 workflow × Chromium desktop và Pixel 7 mobile emulation), chạy trên production server port 3100.
- E2E xác minh: trạng thái ban đầu trung thực; status/timestamp/reload; graph bằng bàn phím; CRUD notes/resources/projects/sessions; milestone độc lập với learning progress; settings; export/import/reset; từ chối backup lỗi; bảo toàn storage hỏng; quota/storage unavailable; chặn ghi đè giữa hai tab; responsive không tràn ngang; không có page runtime error trong các route được duyệt.
- Axe WCAG 2 A/AA + 2.1 AA không phát hiện violation trong các workspace routes được kiểm tra và dialog log session, cả desktop/mobile. Đã sửa vùng heatmap cuộn để nhận focus bàn phím. Có kiểm tra Tab, Escape và mở node bằng Enter; đây không phải chứng nhận accessibility đầy đủ.
- Đã xem screenshot dashboard desktop/mobile; screenshot và báo cáo được tạo trong `test-results/` và `playwright-report/` (không đưa vào Git). `npx playwright show-report` mở báo cáo local.
- Chưa deploy, chưa chạy remote CI, chưa kết nối backend/AI.

## Giới hạn và lưu ý vận hành

- Chưa kiểm thử trên thiết bị mobile vật lý, Safari/Firefox hoặc screen reader thực tế. Mobile hiện là Chromium emulation.
- localStorage thuộc origin của browser; không có đồng bộ thiết bị hay đăng nhập. JSON export/import là cách di chuyển dữ liệu của MVP. Cần giữ backup trước khi xóa dữ liệu browser.
- Khi ghi storage thất bại, thay đổi ở memory và có cảnh báo trước khi rời trang; dữ liệu này cần export trước khi đóng. Đọc storage bị chặn vẫn cho dùng memory; dữ liệu hỏng được giữ nguyên và chặn ghi cho đến khi khôi phục có xác nhận.
- Đồng hồ trong provider cập nhật mỗi phút để activity đổi ngày khi để ứng dụng mở. Quy tắc streak/timezone được kiểm tra bằng unit tests, gồm midnight, DST và leap day.
- CI workflow đã cấu hình; kết quả kiểm tra trong tài liệu này là kết quả chạy local. Trạng thái chạy CI trên GitHub cần được kiểm tra riêng trên nhánh hoặc PR.

## Tổ chức lại tài liệu

- Đã chuyển roadmap và product context vào `docs/product/`; giữ nội dung curriculum chính thức.
- Chia tài liệu theo `planning/`, `architecture/`, `guides/`, `learning/`, `progress/`, `contributing/` và `references/`, có [mục lục chung](../README.md).
- README gốc giữ phần giới thiệu và chạy nhanh; hướng dẫn local, quản lý dữ liệu và quality checks đã chuyển vào tài liệu chuyên đề. CONTRIBUTING gốc liên kết đến quy trình đầy đủ trong `docs/contributing/`.
- Đã cập nhật hướng dẫn agent, đường dẫn curriculum trong unit test và cấu hình formatter theo vị trí mới.
- Tại thời điểm tổ chức tài liệu, việc làm lại giao diện còn chờ telemetry. Người dùng đã đồng ý chia sẻ ở đợt UI bên dưới.

## Bắt đầu học sau MVP

Đọc [STAGE_1_START.md](../learning/STAGE_1_START.md) hoặc mở `/guide`. Bài đầu tiên là CLI Python quản lý topic bằng collections/functions/modules/exceptions. Người dùng tự chọn In Progress/Completed và ghi thời gian thực học; việc agent xây MVP không tạo learning progress, notes hoặc study sessions cho người dùng.

## Đợt UI sau MVP — slate/lavender và sáng/tối

- Người dùng đã chọn mẫu dashboard quen thuộc và xác nhận bám đúng mẫu. Dùng hai skill local; quyết định tại [direction contract](../architecture/UI_DESIGN_BRIEF.md), tokens tại [DESIGN.md](../architecture/DESIGN.md).
- Thay palette cam/đen bằng slate/lavender, theme tối mặc định kể cả khi hệ điều hành đang sáng. Có nút chuyển tại topbar, Settings và guide; nhớ theme, đồng bộ các tab, báo rõ nếu browser chặn lưu.
- Nâng body lên 16px; tăng nhãn, form và nội dung topic; đồng bộ màu status, focus, dialog, chart và graph. Dashboard có next topic bên trái và tiêu chí thực hành thật; mobile ưu tiên topic trước thống kê.
- Giữ nguyên learner state, curriculum và schema backup v1. E2E xác minh đổi theme không sửa dữ liệu học. Chưa đọc/xuất backup từ profile cá nhân; trước migration backend vẫn cần người dùng export dữ liệu ở đúng origin đang học. Không có ảnh baseline trước chỉnh sửa; ảnh kiểm tra hiện tại ở `.impeccable/review/` và `test-results/` (ignored).
- Kiểm tra local: lint, typecheck, production build pass; 19/19 unit tests và 36/36 E2E pass trên Chromium desktop/Pixel 7 emulation. E2E mới kiểm tra default dark khi OS sáng, nhớ theme sau reload/navigation, đồng bộ theme giữa tab, storage unavailable, light theme qua các route/form, axe và reflow ở 375/768/1024/1440px.
- Lượt E2E đầu phát hiện khối code guide cuộn ngang không nhận focus; đã thêm vùng có nhãn và `tabIndex`, chạy lại toàn bộ đạt 36/36. `first-viewport` xác minh topic và nút học nằm trong màn hình đầu ở 1440×900 và 390×844; detector không có findings. Review hình ảnh yêu cầu bỏ hai nhãn trang trí; đã sửa, build và chạy lại 36/36 E2E pass, chụp lại dark/light desktop/mobile. Verdict Pass: **ship** cho các sửa đổi được review, không còn finding trong phạm vi này. Format check cuối pass.
- Chưa kiểm chứng Safari/Firefox, screen reader hoặc thiết bị vật lý. Chưa triển khai Supabase/Auth/RLS, backend hay deploy.

## Giai đoạn sau

Đã lập [bảng kế hoạch cải thiện giao diện và tích hợp Supabase](../planning/UI_SUPABASE_PLAN.md). Phạm vi database ban đầu là study sessions, gồm Auth/RLS, migration localStorage và kiểm thử lưu dữ liệu thật. Đây là công việc dự kiến, chưa phải tính năng đã triển khai.

- M5: FastAPI, PostgreSQL/Supabase Auth/RLS, migration dữ liệu và kiểm thử authorization khi người dùng sẵn sàng.
- M6: AI Mentor/Quiz/Interview, RAG/Agents, evals, GitHub integration, observability và production deployment theo tiến trình học.

Các yêu cầu bổ sung của M5/M6 sẽ cần thiết kế riêng và cấu hình thực tế. MVP không phát sinh dịch vụ trả phí và không mô phỏng các chức năng AI.
