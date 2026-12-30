# Tiến độ triển khai

Nguồn yêu cầu chính thức: [AI_ENGINEER_ROADMAP.md](../product/AI_ENGINEER_ROADMAP.md). Bản ghi này mô tả việc xây sản phẩm; không phải tiến độ học của người dùng.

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
- Yêu cầu làm lại giao diện vẫn đang chờ lựa chọn chia sẻ dữ liệu sử dụng của skill Impeccable; bước tổ chức tài liệu không thay đổi UI hoặc dữ liệu học.

## Bắt đầu học sau MVP

Đọc [STAGE_1_START.md](../learning/STAGE_1_START.md) hoặc mở `/guide`. Bài đầu tiên là CLI Python quản lý topic bằng collections/functions/modules/exceptions. Người dùng tự chọn In Progress/Completed và ghi thời gian thực học; việc agent xây MVP không tạo learning progress, notes hoặc study sessions cho người dùng.

## Giai đoạn sau

Đã lập [bảng kế hoạch cải thiện giao diện và tích hợp Supabase](../planning/UI_SUPABASE_PLAN.md). Phạm vi database ban đầu là study sessions, gồm Auth/RLS, migration localStorage và kiểm thử lưu dữ liệu thật. Đây là công việc dự kiến, chưa phải tính năng đã triển khai.

- M5: FastAPI, PostgreSQL/Supabase Auth/RLS, migration dữ liệu và kiểm thử authorization khi người dùng sẵn sàng.
- M6: AI Mentor/Quiz/Interview, RAG/Agents, evals, GitHub integration, observability và production deployment theo tiến trình học.

Các yêu cầu bổ sung của M5/M6 sẽ cần thiết kế riêng và cấu hình thực tế. MVP không phát sinh dịch vụ trả phí và không mô phỏng các chức năng AI.
