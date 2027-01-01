# Kế hoạch triển khai

Nguồn yêu cầu chính thức: [AI_ENGINEER_ROADMAP.md](../product/AI_ENGINEER_ROADMAP.md). Khi có mâu thuẫn, ưu tiên tài liệu này và yêu cầu trực tiếp của chủ dự án. Tiến độ dưới đây là tiến độ xây sản phẩm, không phải tiến độ học.

## Khảo sát và phân tích

- Repository ban đầu chỉ có README, LICENSE, roadmap và quy tắc đóng góp, chưa có code, cấu hình, test hoặc dịch vụ kết nối.
- Sản phẩm cá nhân hướng Applied AI / Generative AI, ưu tiên RAG và Agents, vẫn học nền tảng ML/DL và Model Engineering.
- 32 tuần là ước lượng cho người biết lập trình cơ bản, 2–3 giờ/ngày. Stage 1 (1–4), Stage 2 (5–10), Stage 3 (11–14), Stage 4A/4B (15–22), Stage 5 (23–28), Stage 6 (29–32). Hai nhánh Stage 4 theo dõi riêng.
- P0: dashboard, graph có dependencies/zoom/pan, topic detail, tiến độ, tài liệu, ghi chú, project/milestones. P1 thuộc MVP: study sessions, heatmap, streak. Search/filter, backup/restore và settings hỗ trợ toàn bộ workflow.
- P2 và milestone 5–6: FastAPI, Supabase/auth/RLS, migration, AI Mentor/Quiz/Interview, RAG/Agents, GitHub sync và production deployment. Không gọi API trả phí trong MVP.
- UI tiếng Anh, giải thích/hướng dẫn học tiếng Việt. Palette MVP charcoal/cam đã được thay bằng slate/lavender ở đợt UI mới, có sáng/tối và mặc định tối; responsive, truy cập được bằng bàn phím, có empty/error states thực tế.

## M1 — Nền tảng và dữ liệu

- Khởi tạo Next.js App Router, TypeScript strict, Tailwind, shadcn/ui, lint/test/build.
- Shell sidebar và mobile navigation; design tokens, typography, focus states.
- Seed đủ mọi checklist mục 2 thành topic có ID ổn định, mô tả, prerequisite, giờ dự kiến, tài liệu và acceptance criteria; seed project theo stage.
- Schema version 1, validation, storage adapter, không ghi đè dữ liệu hỏng; mặc định mọi tiến độ chưa bắt đầu.

## M2 — Dashboard và roadmap

- Metrics tính từ dữ liệu thật, next topic, stage progress (Stage 4 tách nhánh).
- React Flow graph có zoom/pan/dependencies, list thay thế cho bàn phím/mobile.
- Topic details, criteria, resources, project liên quan; status/timestamps lưu bền khi reload.
- Prerequisites chỉ là gợi ý, không khóa bài.

## M3 — Nội dung và quản lý dữ liệu

- CRUD resources/notes/projects; milestones, GitHub/demo links, status.
- Tìm kiếm/lọc theo topic, stage, trạng thái; validate URL HTTP(S).
- Export toàn bộ state JSON; import validate schema và references rồi xác nhận thay thế.
- Settings timezone/daily goal, reset có xác nhận; xử lý storage unavailable/quota/corruption.

## M4 — Hoạt động và chất lượng

- CRUD study sessions với topic, timestamp, minutes, summary. Heatmap theo ngày và streak theo timezone; không tạo lịch sử giả.
- Recharts biểu đồ minutes thực; kiểm tra goal hằng ngày.
- Unit tests cho schema, progress, streak, timezone và storage; E2E desktop/mobile cho persistence, CRUD, backup/restore, errors, keyboard/accessibility.
- CI lint/typecheck/unit/build/E2E; README, quyết định kiến trúc, báo cáo kiểm thử và bài học Stage 1.

## Kiến trúc dự kiến

App Router shell → client workspace/views → domain helpers + Zod schema → localStorage adapter. Roadmap seed là dữ liệu curriculum bất biến; learner state (progress, resources, notes, projects, sessions, settings) có export/import. Không có server secrets, auth giả hoặc nút chat giả. Khi cần backend, thay persistence adapter qua FastAPI; tách learner identity và migration trước khi thêm Supabase/RLS. AI chỉ chạy phía server khi có cấu hình và được đồng ý.

## Trạng thái

Đã hoàn tất MVP M1–M4 và kiểm tra production build, lint, typecheck, 19 unit tests, 30 E2E cases trên Chromium desktop/mobile. Kết quả, phạm vi kiểm tra và giới hạn nằm trong [PROGRESS.md](../progress/PROGRESS.md). M5–M6 là các giai đoạn tiếp theo, chưa triển khai.

## Đợt cải tiến sau MVP

Theo yêu cầu tiếp theo, ưu tiên cải thiện giao diện học và tích hợp Supabase để lưu study sessions. Chi tiết thứ tự công việc, phạm vi đồng bộ, schema dự kiến, migration và tiêu chí nghiệm thu nằm trong [UI_SUPABASE_PLAN.md](UI_SUPABASE_PLAN.md). Phương án đề xuất cho đợt đầu là Next.js kết nối Supabase SDK với Auth/RLS; FastAPI vẫn giữ vai trò bài thực hành và backend mở rộng ở giai đoạn học sau.

Đợt UI slate/lavender đã được triển khai theo mẫu người dùng chọn. Theo yêu cầu bắt đầu backend, đã viết migration/RLS, Auth email link/PKCE, repository sessions, chuyển local/backup và nguồn cloud chung cho analytics. Kết nối Supabase remote vẫn chờ được cấp quyền, chưa tạo project hoặc áp migration lên tổ chức người dùng. Xem [tiến độ](../progress/PROGRESS.md) và [hướng dẫn Supabase](../guides/SUPABASE.md) để phân biệt kiểm thử local/giả lập với nghiệm thu dịch vụ thật.
