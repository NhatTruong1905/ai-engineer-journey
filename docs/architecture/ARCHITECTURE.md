# Kiến trúc và quyết định kỹ thuật

Nguồn yêu cầu: [AI_ENGINEER_ROADMAP.md](../product/AI_ENGINEER_ROADMAP.md). MVP thực hiện milestone 1–4; không tự xác nhận kiến thức của người học.

## ADR 001 — Local-first, không cần tài khoản

Next.js App Router + React + TypeScript strict. Các route workspace dùng cùng client provider. Curriculum tách khỏi learner state; `src/lib/curriculum.ts` chứa 40 topic, 7 nhóm hiển thị (6 stage, Stage 4 chia hai nhánh) và source links. `schema.ts` định nghĩa schema Zod, seed resources/project templates và trạng thái mặc định. `domain.ts` tính tiến độ, next topic, activity/streak; không phụ thuộc React.

`JourneyProvider` hydrate localStorage sau mount để tránh hydration mismatch và không ghi defaults đè dữ liệu hiện có. Mỗi mutation validate schema trước khi lưu. Ghi lỗi quota giữ thay đổi trong bộ nhớ và thông báo export; dữ liệu đọc lỗi bị chặn ghi cho đến khi import/reset có xác nhận. Khi tab khác sửa dữ liệu, tab hiện tại ngừng ghi để tránh ghi đè im lặng. Không giải quyết merge nhiều thiết bị trong MVP.

Nếu browser chặn đọc storage, ứng dụng cho dùng memory với cảnh báo. `beforeunload` bảo vệ thay đổi chưa lưu khi quota/permission gây lỗi ghi. Provider cập nhật đồng hồ mỗi phút để dashboard, heatmap và streak đổi ngày khi workspace đang mở.

localStorage key `ai-engineer-journey:v1`. Schema version có ở root và settings; MVP chỉ nhận version 1, từ chối version lạ thay vì đoán migration. Export chứa toàn bộ learner state; import giới hạn 10 MB, validate fields/IDs/references/URLs/timestamps và xác nhận thay thế. Text hiển thị bằng React text nodes, không render HTML từ ghi chú. Chỉ cho phép URL HTTP(S).

Đánh đổi: dữ liệu không đồng bộ giữa browser/device, có giới hạn dung lượng và không được ứng dụng mã hóa. Backup JSON cần do người dùng quản lý. Không lưu secret trong state.

## ADR 002 — UI và visualization

Tailwind v4 và CSS tokens cho palette charcoal/cam, layout, focus và responsive. shadcn/ui được khởi tạo bằng CLI, sau đó Button được điều chỉnh theo Radix Slot/CVA pattern để hỗ trợ Link và style riêng; dialog dùng Radix primitives với focus trap/Escape/restore focus. `components.json` chọn `radix-nova` cho các component bổ sung. Dùng font hệ thống để build không phụ thuộc tải Google Fonts.

React Flow biểu diễn 40 topic và prerequisite edges, zoom/pan/minimap. React Flow 13 dùng CSS `color-scheme`; kích hoạt topic bằng chuột hoặc Enter/Space ở node. List view mặc định có cùng dữ liệu, tiện cho mobile và bàn phím. Recharts hiển thị minutes 7 ngày, kèm mô tả đọc được bởi screen reader. Graph/chart tải phía client; không tạo dữ liệu minh họa.

Không có ảnh roadmap tham khảo trong repository hiện tại, nên giao diện áp dụng màu đen/xám và cam gradient theo mô tả văn bản. Không suy đoán bố cục ảnh bị thiếu.

## ADR 003 — Quy tắc tiến độ

- Topic chỉ thay đổi trạng thái khi người dùng chọn. Note, session, milestone và project status không thay đổi topic progress.
- Completed / 40 là overall progress; In Progress không cộng completed. Stage chỉ hoàn thành khi mọi topic thuộc stage hoàn thành, Stage 4 cần cả 4A và 4B. Dashboard hiển thị 4A/4B riêng.
- Next topic ưu tiên topic In Progress theo thứ tự curriculum, sau đó topic chưa completed đầu tiên. Prerequisites không khóa bài.
- Session lưu UTC ISO timestamp, nhập bằng giờ local của thiết bị có nhãn timezone rõ ràng. Dashboard/heatmap/streak nhóm theo IANA timezone trong settings. Đổi timezone sẽ nhóm lại lịch sử.
- Streak đếm các ngày học liên tiếp đến hôm nay; nếu hôm nay chưa học, vẫn giữ chuỗi kết thúc hôm qua. Không tạo session ở tương lai. Calendar arithmetic dùng date keys UTC để không bị lệch khi DST thay đổi.
- Heatmap hiển thị cửa sổ trượt 364 ngày (52 cột, mỗi cột 7 ngày từ ngày bắt đầu cửa sổ); không tuyên bố các hàng cố định theo thứ trong tuần.

## ADR 004 — Backend và AI ở giai đoạn sau

M5: FastAPI, PostgreSQL/Supabase Auth và RLS, người học có identity, thiết kế migration từ JSON/localStorage, kiểm thử authorization và backup. M6: server-side provider API, structured outputs, token/cost tracking; ingestion/chunking/pgvector, eval suite và citations; LangGraph/tool permissions/human approval; quiz/interview/GitHub sync sau khi có quyền rõ ràng. Secrets chỉ ở server. Chưa kết nối dịch vụ trả phí, chưa deploy và không có giả lập AI.

## ADR 005 — Theme UI độc lập với dữ liệu học

Đợt UI sau MVP thay palette cam bằng slate/lavender theo mẫu dashboard người dùng chọn; [DESIGN.md](DESIGN.md) là nguồn tokens và [UI_DESIGN_BRIEF.md](UI_DESIGN_BRIEF.md) ghi quyết định. Mô tả cam ở ADR 002 là baseline MVP, được thay thế bởi quyết định này. Frontend làm trước, Supabase chưa kết nối.

Theme lưu riêng ở `ai-engineer-journey:theme` (`dark`/`light`), không đổi `LearnerState`, storage key hay backup schema v1. HTML mặc định `data-theme="dark"`; inline script trong head chỉ áp dụng giá trị `light` hợp lệ trước paint, đồng bộ class dark cho Tailwind. Đã đọc hướng dẫn `preventing-flash-before-hydration.md` của Next.js đang cài. `useSyncExternalStore` đồng bộ nút và các tab; storage lỗi vẫn cho đổi giao diện trong memory và báo rõ. Import/reset dữ liệu học không đổi theme.

Mọi màu UI, chart và graph dùng semantic CSS variables. Desktop giữ hàng thống kê trên cùng theo mẫu; mobile đưa bài học tiếp theo trước thống kê để nút học nằm trong màn hình đầu. Status vẫn có nhãn, màu thành công/lỗi tách khỏi màu hành động.

## ADR 006 — Supabase Auth và một nguồn study sessions

Theo yêu cầu bắt đầu backend, dùng `@supabase/supabase-js` trực tiếp từ client workspace. Auth bằng email link/PKCE, SDK xử lý URL exchange, persistence và token refresh. Không có server-rendered private data nên chưa thêm SSR cookies/proxy hoặc FastAPI cho CRUD này. RLS và column grants là ranh giới phân quyền; client chỉ dùng publishable key.

`session-repository.ts` ánh xạ model v1 sang bảng, tải lịch sử bằng cursor và giữ ID khi retry. Update/delete dùng version `updated_at`; trigger database cấp version mới và bảo vệ identity. Import giữ source ID, dùng unique theo owner và bỏ qua duplicate để không ghi đè cloud edits. `database.types.ts` hiện khai báo thủ công khớp migration, chưa phải types được sinh từ remote project.

`use-cloud-sessions.ts` tách auth, request lifecycle, rows và errors; mỗi account có generation để bỏ kết quả cũ. Lock ngăn write/import lặp. Phiên hết hạn giữ lựa chọn cloud, không fallback write sang local; chuyển local cần hành động rõ ràng. `JourneyProvider` trả effective sessions cho analytics, giữ `localState` riêng cho backup/reset và các mutation cũ. Cloud rows không bao giờ được ghi vào localState khi sửa notes hoặc progress.

Migration bật RLS ngay khi tạo bảng, owner CRUD, allowlist 40 topics, validation thời gian/phút/summary và index owner/date. Ngày 01/01/2027 đã áp migration lên project Free riêng trong tổ chức đích, cấu hình `.env` và Auth URL/redirect. Integration test thật trên project test riêng đã pass CRUD/RLS hai tài khoản, refresh token và đọc từ client thứ hai; email/PKCE cá nhân và UI cloud còn chờ nghiệm thu. Kiểm thử SQL nhúng không thay thế kiểm thử Auth/RLS trên project thật. Hướng dẫn và giới hạn vận hành tại [Supabase](../guides/SUPABASE.md).

## Tham khảo kỹ thuật đã tra cứu

- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation)
- [Tailwind + Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui + Next.js](https://ui.shadcn.com/docs/installation/next)
- [React Flow](https://reactflow.dev/learn)

Các version cụ thể nằm trong `package-lock.json`. Unit tests kiểm tra logic, Playwright kiểm tra production server desktop/mobile; axe hỗ trợ phát hiện lỗi accessibility, không thay thế toàn bộ kiểm thử thủ công/screen reader.
