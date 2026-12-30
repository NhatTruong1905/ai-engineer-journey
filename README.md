# AI Engineer Journey

A personal learning workspace from Python fundamentals to production AI, built with Next.js, TypeScript, Tailwind CSS, shadcn/ui patterns, React Flow and Recharts.

**Nguồn yêu cầu chính thức:** [AI_ENGINEER_ROADMAP.md](AI_ENGINEER_ROADMAP.md). Ứng dụng triển khai MVP milestone 1–4; tiến độ học là dữ liệu do người dùng tự ghi nhận, độc lập với tiến độ xây sản phẩm.

## Chạy local

Yêu cầu Node.js 24 LTS và npm (đã kiểm tra trên Node 24.21.0 / npm 11.19.0). Không cần API key, database hoặc tài khoản cloud.

```bash
npm ci
npm run dev
```

Mở [http://127.0.0.1:3000](http://127.0.0.1:3000). Nếu cổng bận: `npm run dev -- --port 3001`.

Chạy production local:

```bash
npm run build
npm start
```

## Chức năng MVP

- Dashboard: phần trăm topic completed, số stage hoàn thành, next topic, giờ học, goal, streak và biểu đồ 7 ngày từ dữ liệu thật.
- Roadmap: 40 topic từ toàn bộ checklist, 6 stage với nhánh 4A/4B riêng; tìm kiếm, lọc stage/status, list và graph có dependencies, zoom/pan/minimap.
- Topic detail: mô tả, tiêu chí thực hành, prerequisite gợi ý, resources, project và trạng thái Not Started / In Progress / Completed.
- Resources: thêm, sửa, xóa, tìm và lọc references theo topic/type; chỉ chấp nhận HTTP(S).
- Notes: ghi chú plain text theo topic, tìm kiếm, sửa và xóa. Không render HTML người dùng nhập.
- Projects: project templates theo curriculum, CRUD, milestone checklist, status, repository/demo links.
- Study sessions: thêm/sửa/xóa thời gian học thực tế; heatmap 364 ngày và streak theo timezone trong settings.
- Settings: daily goal, IANA timezone, JSON export/import có schema validation và xác nhận, reset có xác nhận và phục hồi dữ liệu lưu lỗi.
- Desktop/mobile navigation, keyboard focus, dialog Escape/focus trap, reduced motion và text alternatives cho chart/activity.
- Hướng dẫn Stage 1 tiếng Việt tại [/guide](http://127.0.0.1:3000/guide).

AI Mentor hiển thị rõ là chưa triển khai. FastAPI, Supabase/auth/RLS, cloud sync, AI Quiz/Interview, RAG/Agents, GitHub integration và deployment thuộc milestone 5–6; chưa có dịch vụ AI hoặc cloud nào được kết nối.

## Dữ liệu và backup

State lưu tại localStorage key `ai-engineer-journey:v1`. Lần đầu mọi topic/project là Not Started, milestones chưa chọn, notes và sessions trống. Resources và project descriptions là nội dung curriculum, không phải bằng chứng đã học. Ghi note/session hay chọn milestone không tự hoàn thành topic.

Dữ liệu thuộc **origin của trình duyệt**: khác browser, profile, hostname (`localhost` so với `127.0.0.1`) hoặc port sẽ có workspace riêng. Không có đăng nhập hoặc đồng bộ. localStorage có giới hạn dung lượng và có thể mất khi xóa dữ liệu trình duyệt; ứng dụng không mã hóa dữ liệu này.

Vào Settings → Export backup để giữ bản JSON. Trên thiết bị khác, Import backup, xem tóm tắt và xác nhận Replace workspace. Import thay thế toàn bộ state, không merge; chỉ nhận schema version 1, tối đa 10 MB. Unknown version, unsafe URL, unknown references, duplicate IDs, timestamp lỗi hoặc future session bị từ chối trước khi thay dữ liệu.

Nếu dữ liệu lưu bị hỏng, ứng dụng giữ nguyên giá trị gốc và chặn ghi; vào Settings để Export stored data rồi import bản hợp lệ hoặc reset có xác nhận. Nếu hết quota, thay đổi vẫn ở memory với thông báo, hãy export trước khi rời trang. Khi tab khác thay đổi dữ liệu, reload hoặc backup/restore trước khi tiếp tục. Không ghi API key hay thông tin nhạy cảm vào notes hoặc backup.

Session time nhập theo timezone của thiết bị (được ghi trong form), lưu UTC, rồi nhóm theo timezone workspace (mặc định Asia/Ho_Chi_Minh). Streak vẫn giữ khi chuỗi kết thúc hôm qua và hôm nay chưa học; không chấp nhận session tương lai. Heatmap là 52 cột trượt, mỗi cột 7 ngày từ đầu cửa sổ, không phải hàng cố định theo thứ.

## Kiểm tra chất lượng

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

E2E tự mở production server trên port 3100, chạy Chromium desktop và mobile emulation. Cần build trước E2E và để trống port này. Trên Linux CI dùng `npx playwright install --with-deps chromium`. Kết quả ở `playwright-report/`, traces/screenshots lỗi ở `test-results/`; xem bằng `npx playwright show-report`. Test tạo dữ liệu trong browser context riêng, không thay đổi dữ liệu học trong trình duyệt của bạn.

Unit tests kiểm tra curriculum coverage, tiến độ, timestamps, hai nhánh Stage 4, calendar/DST/timezone, schema và storage lỗi. E2E kiểm tra workflows CRUD, reload persistence, graph keyboard, import/export/reset, storage corruption/quota, responsive và axe accessibility. Xem kết quả đã chạy và giới hạn trong [docs/PROGRESS.md](docs/PROGRESS.md). CI chạy các bước trên cho push/PR, chưa xác nhận kết quả remote CI khi chưa push.

## Cấu trúc

```text
src/app/                   App Router, theme, hướng dẫn Stage 1
src/components/            Workspace và các view, provider, UI primitives
src/lib/curriculum.ts      Curriculum chính thức chuyển thành dữ liệu có ID ổn định
src/lib/schema.ts          Schema v1 và trạng thái ban đầu
src/lib/domain.ts          Progress, timezone, streak và activity
src/lib/storage.ts         Validation, load/save và backup parsing
tests/                     Unit và Playwright E2E
docs/                      Kế hoạch, kiến trúc, tiến độ và hướng dẫn học
.github/workflows/ci.yml   Quality checks cho PR/push
```

- [Kế hoạch và phân tích yêu cầu](docs/IMPLEMENTATION_PLAN.md)
- [Kiến trúc và các quyết định kỹ thuật](docs/ARCHITECTURE.md)
- [Tiến độ và kết quả kiểm thử](docs/PROGRESS.md)
- [Kiểm tra nguồn tài liệu](docs/RESOURCE_VERIFICATION.md)
- [Bắt đầu Stage 1](docs/STAGE_1_START.md)
- [Quy trình commit/push](CONTRIBUTING.md)

## Bắt đầu học

Mở Roadmap → topic Python đầu tiên → tự chọn In Progress khi bắt đầu. Đọc tutorial, tự làm CLI quản lý topic, lưu Note giải thích và Log study session với số phút thực tế. Chỉ chọn Completed khi có thể giải thích và thực hiện đầy đủ tiêu chí của topic. Bài tập và kế hoạch bốn tuần có trong hướng dẫn Stage 1.
