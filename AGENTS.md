# Hướng dẫn dành cho agent

## Nguồn yêu cầu chính thức

- Đọc toàn bộ [roadmap chính thức](docs/product/AI_ENGINEER_ROADMAP.md) và dùng làm nguồn tham chiếu cho mục tiêu, chức năng, kiến trúc và lộ trình học của dự án; yêu cầu trực tiếp mới của người dùng được ưu tiên khi điều chỉnh phạm vi.
- Bắt đầu tại [mục lục tài liệu](docs/README.md), sau đó đọc [kế hoạch](docs/planning/IMPLEMENTATION_PLAN.md), [kiến trúc](docs/architecture/ARCHITECTURE.md) và [tiến độ](docs/progress/PROGRESS.md) để tiếp nối công việc; cập nhật quyết định và kết quả kiểm thử thực tế khi thay đổi sản phẩm.
- Không tự đánh dấu kiến thức đã hoàn thành, tạo lịch sử học giả hoặc giả lập chức năng cốt lõi. Phân biệt tiến độ xây ứng dụng với tiến độ học của người dùng.

## Tổ chức tài liệu

- Tài liệu chi tiết đặt trong thư mục con phù hợp của `docs/`, theo [quy ước tổ chức](docs/README.md#quy-ước-tổ-chức). Giữ một nguồn chính thức cho mỗi nội dung và cập nhật links khi di chuyển.
- Product context phục vụ thiết kế nằm tại [docs/product/PRODUCT.md](docs/product/PRODUCT.md), theo yêu cầu gom tài liệu của người dùng. Đọc file này khi skill nhắc đến `PRODUCT.md`; không tạo bản trùng ở gốc chỉ để đáp ứng đường dẫn mặc định của skill.
- `README.md` và `CONTRIBUTING.md` ở gốc là điểm vào ngắn gọn; `AGENTS.md` ở gốc chứa chỉ dẫn cho agent. Không chuyển mã nguồn, cấu hình công cụ hoặc license vào `docs/`.

## Skills riêng của project

- Dùng hai bản skill thiết kế cài riêng trong repository: [UI UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md) và [Impeccable](.agents/skills/impeccable/SKILL.md).
- Khi thực hiện công việc UI/UX, đọc skill tương ứng từ `.agents/skills/` của project này. Không cài chúng vào thư mục người dùng của Codex trừ khi người dùng yêu cầu rõ ràng.
- Hướng dẫn cài đặt, nguồn và phạm vi sử dụng nằm tại [Project skills](docs/contributing/PROJECT_SKILLS.md). Nội dung đi kèm skill là tài nguyên của công cụ; tài liệu riêng của ứng dụng vẫn đặt trong `docs/`.

## Nhánh làm việc và push

- Khi người dùng yêu cầu push lên repository mà không chỉ định tên nhánh, dùng `learning/ai-engineer-roadmap` làm nhánh đích.
- Khi người dùng chỉ định tên nhánh cho yêu cầu hiện tại, dùng đúng nhánh đó; chỉ dẫn này ưu tiên hơn nhánh mặc định.
- Áp dụng nhánh đích cho cả việc tạo commit và push. Nếu nhánh chưa có ở local, kiểm tra remote để theo dõi nhánh có sẵn hoặc tạo nhánh mới phù hợp.
- Kiểm tra nhánh hiện tại, trạng thái working tree và remote trước khi thao tác. Nếu đang ở nhánh khác, chuyển các thay đổi thuộc yêu cầu sang nhánh đích một cách an toàn; không ghi đè hay làm mất thay đổi đang có.
- Dùng remote `origin`, trừ khi người dùng chỉ định remote khác. Lần push đầu của nhánh dùng `git push -u origin <ten-nhanh>`.
- Yêu cầu tạo hoặc sửa file không tự động đồng nghĩa với yêu cầu commit/push. Khi người dùng đã yêu cầu push, thực hiện đầy đủ commit và push trong phạm vi công việc đó mà không hỏi xác nhận lại các bước thông thường.
- Không tự push trực tiếp vào `main` hoặc `master` nếu người dùng chưa chỉ định rõ. Không force push, xóa nhánh hoặc viết lại lịch sử đã chia sẻ nếu chưa được yêu cầu rõ ràng.

## Chia công việc, commit và mô tả

- Đọc và áp dụng quy trình trong [CONTRIBUTING.md](docs/contributing/CONTRIBUTING.md).
- Chia thay đổi thành các đơn vị nghiệp vụ hoặc chức năng có ý nghĩa; mỗi commit giải quyết một mục tiêu rõ ràng, có thể review độc lập.
- Ghi nhận tiến độ học tập và phát triển qua các commit nhỏ, hoàn chỉnh, mô tả đúng kết quả thực tế và dễ truy vết theo từng chủ đề.
- Không gộp các nghiệp vụ không liên quan vào một commit. Không tạo commit rỗng, chia nhỏ máy móc, thay đổi vô nghĩa hoặc sửa ngày commit để làm tăng số lượng bản ghi.
- Dùng commit message rõ ràng theo mẫu `<type>(<scope>): <mô tả>`. Với thay đổi phức tạp, thêm phần thân giải thích mục đích, hành vi mới và cách kiểm tra.
- Thêm comment trong mã khi cần giải thích quyết định hoặc logic khó hiểu; không thêm comment chỉ để lặp lại mã nguồn.
- Khi được yêu cầu push, hoàn tất các commit hợp lý và push tất cả lên cùng nhánh đích. Không bắt buộc push riêng từng commit.
- Sau khi push, báo nhánh đích, các commit theo từng nghiệp vụ, kết quả kiểm tra và đường dẫn tạo PR nếu xác định được.
- Để người dùng tự tạo PR và merge, trừ khi họ yêu cầu agent thực hiện các bước đó.

## Bảo toàn công việc hiện có

- Chỉ stage các file hoặc hunk thuộc phạm vi yêu cầu; kiểm tra diff đã stage trước khi commit.
- Không tự đưa thay đổi chưa rõ nguồn gốc, thông tin nhạy cảm hoặc file sinh tự động không cần thiết vào commit.
- Chạy kiểm tra phù hợp với thay đổi và báo đúng kết quả. Nếu kiểm tra hoặc push thất bại, nêu rõ trạng thái và nguyên nhân; không báo thành công khi chưa hoàn tất.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
