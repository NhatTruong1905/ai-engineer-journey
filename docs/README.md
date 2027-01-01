# Tài liệu AI Engineer Journey

Nguồn yêu cầu chính thức là **[product/AI_ENGINEER_ROADMAP.md](product/AI_ENGINEER_ROADMAP.md)**. Các quyết định mới được người dùng xác nhận có thể điều chỉnh tài liệu này. Tiến độ xây sản phẩm luôn tách biệt với tiến độ học.

## Tìm nhanh

- Mới mở repository: [chạy local](guides/LOCAL_DEVELOPMENT.md).
- Muốn hiểu mục tiêu và các stage: [roadmap chính thức](product/AI_ENGINEER_ROADMAP.md).
- Muốn bắt đầu học: [Stage 1](learning/STAGE_1_START.md).
- Muốn giữ hoặc chuyển dữ liệu: [localStorage và backup](guides/DATA_MANAGEMENT.md).
- Tìm tài khoản/tổ chức Supabase, cấu hình đăng nhập và lưu sessions: [Supabase](guides/SUPABASE.md).
- Agent tiếp tục phần Supabase còn thiếu: [bàn giao và checklist nghiệm thu](guides/SUPABASE.md#bàn-giao-cho-agent-tiếp-theo).
- Tiếp tục phát triển: [kế hoạch](planning/IMPLEMENTATION_PLAN.md), [kiến trúc](architecture/ARCHITECTURE.md) và [tiến độ](progress/PROGRESS.md).
- Đợt tiếp theo: [bảng kế hoạch giao diện và Supabase](planning/UI_SUPABASE_PLAN.md).
- Hệ thống UI: [design tokens và components](architecture/DESIGN.md), [quyết định bố cục](architecture/UI_DESIGN_BRIEF.md).

## Cấu trúc tài liệu

```text
docs/
├── README.md
├── product/
│   ├── AI_ENGINEER_ROADMAP.md
│   ├── PRODUCT.md
│   └── MVP_FEATURES.md
├── planning/
│   ├── IMPLEMENTATION_PLAN.md
│   └── UI_SUPABASE_PLAN.md
├── architecture/
│   └── ARCHITECTURE.md
├── guides/
│   ├── LOCAL_DEVELOPMENT.md
│   └── DATA_MANAGEMENT.md
├── learning/
│   └── STAGE_1_START.md
├── progress/
│   └── PROGRESS.md
├── contributing/
│   ├── CONTRIBUTING.md
│   ├── PROJECT_SKILLS.md
│   └── QUALITY_CHECKS.md
└── references/
    └── RESOURCE_VERIFICATION.md
```

## Mục lục theo chủ đề

| Thư mục         | Tài liệu                                                 | Mục đích                                                                |
| --------------- | -------------------------------------------------------- | ----------------------------------------------------------------------- |
| `product/`      | [AI Engineer Roadmap](product/AI_ENGINEER_ROADMAP.md)    | Đặc tả chính thức, chức năng, tech stack và toàn bộ lộ trình học        |
| `product/`      | [Product context](product/PRODUCT.md)                    | Người dùng, bối cảnh học, ràng buộc và yêu cầu thiết kế đã xác nhận     |
| `product/`      | [Phạm vi MVP](product/MVP_FEATURES.md)                   | Chức năng đang hoạt động và những phần dành cho giai đoạn sau           |
| `planning/`     | [Kế hoạch triển khai](planning/IMPLEMENTATION_PLAN.md)   | Phân tích và phân chia công việc theo milestone                         |
| `planning/`     | [Giao diện và Supabase](planning/UI_SUPABASE_PLAN.md)    | Bảng công việc, phạm vi đồng bộ study sessions, migration và nghiệm thu |
| `architecture/` | [Kiến trúc và ADR](architecture/ARCHITECTURE.md)         | Giải thích các quyết định kỹ thuật                                      |
| `guides/`       | [Chạy local](guides/LOCAL_DEVELOPMENT.md)                | Yêu cầu môi trường, dev server và production local                      |
| `guides/`       | [Quản lý dữ liệu](guides/DATA_MANAGEMENT.md)             | Study sessions, localStorage, timezone, export/import và recovery       |
| `learning/`     | [Bắt đầu Stage 1](learning/STAGE_1_START.md)             | Bài tập, tiêu chí tự kiểm tra và kế hoạch bốn tuần                      |
| `progress/`     | [Tiến độ và kiểm thử](progress/PROGRESS.md)              | Trạng thái thực hiện, bằng chứng kiểm tra và giới hạn                   |
| `contributing/` | [Quy trình đóng góp](contributing/CONTRIBUTING.md)       | Chọn nhánh, commit theo nghiệp vụ và push                               |
| `contributing/` | [Kiểm tra chất lượng](contributing/QUALITY_CHECKS.md)    | Lệnh format, lint, typecheck, unit test, build và E2E                   |
| `references/`   | [Xác minh tài liệu](references/RESOURCE_VERIFICATION.md) | Kết quả kiểm tra nguồn tài liệu bên ngoài                               |

## Quy ước tổ chức

- Tài liệu mới đặt trong thư mục đúng chủ đề; chỉ tạo thư mục mới khi chưa có nhóm phù hợp.
- Cập nhật mục lục này khi thêm, chuyển hoặc đổi tên tài liệu.
- Dùng Markdown links tương đối từ vị trí file hiện tại. Một nội dung chỉ có một file chính thức; các trang khác liên kết đến file đó.
- Khi đổi đường dẫn, cập nhật cả links, quy tắc agent, test và cấu hình có tham chiếu đến tài liệu.
- `README.md` ở gốc là trang vào nhanh; `CONTRIBUTING.md` ở gốc là đường dẫn cho GitHub. `AGENTS.md` ở gốc chứa các chỉ dẫn mà agent cần tự đọc.
- License, cấu hình build, CI và mã nguồn giữ ở vị trí mà công cụ yêu cầu. Trang `/guide` là tính năng chạy của ứng dụng; tài liệu học tương ứng nằm trong `learning/`.
- Skill dành riêng cho repository nằm trong `.agents/skills/`, gồm mã nguồn và tài nguyên đi kèm từ nhà phát hành. Hướng dẫn sử dụng và phạm vi cài đặt nằm trong [Project skills](contributing/PROJECT_SKILLS.md); không cài hai skill này ở global.
