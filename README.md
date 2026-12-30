# AI Engineer Journey

A personal learning workspace from Python fundamentals to production AI, built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, React Flow and Recharts.

**Nguồn yêu cầu chính thức:** [AI Engineer Roadmap](docs/product/AI_ENGINEER_ROADMAP.md). MVP đã triển khai milestone 1–4; tiến độ học do bạn tự ghi nhận.

## Chạy local

Yêu cầu Node.js 24 và npm. Không cần API key hoặc tài khoản cloud.

```bash
npm ci
npm run dev
```

Mở **[http://127.0.0.1:3000](http://127.0.0.1:3000)**. Giữ Terminal mở; bấm `Ctrl + C` để dừng.

Ứng dụng có roadmap 40 topic, dashboard, resources, notes, projects/milestones, study sessions, heatmap và streak. Dữ liệu hiện lưu trong trình duyệt, có xuất/nhập JSON để sao lưu. [Xem đầy đủ chức năng MVP](docs/product/MVP_FEATURES.md).

## Tài liệu dự án

Mở **[mục lục docs](docs/README.md)** để tìm tài liệu theo chủ đề:

| Nhóm                                                        | Nội dung                                             |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| [Sản phẩm](docs/product/AI_ENGINEER_ROADMAP.md)             | Roadmap chính thức, bối cảnh và phạm vi MVP          |
| [Kế hoạch](docs/planning/IMPLEMENTATION_PLAN.md)            | Phân tích yêu cầu và milestones                      |
| [Kiến trúc](docs/architecture/ARCHITECTURE.md)              | Cấu trúc hệ thống và quyết định kỹ thuật             |
| [Hướng dẫn sử dụng](docs/guides/LOCAL_DEVELOPMENT.md)       | Chạy local, lưu dữ liệu và backup                    |
| [Bắt đầu học](docs/learning/STAGE_1_START.md)               | Bài tập Python đầu tiên và kế hoạch Stage 1          |
| [Tiến độ](docs/progress/PROGRESS.md)                        | Kết quả triển khai, kiểm thử và giới hạn             |
| [Đóng góp](docs/contributing/CONTRIBUTING.md)               | Commit/push, kiểm tra chất lượng và tổ chức tài liệu |
| [Nguồn tham khảo](docs/references/RESOURCE_VERIFICATION.md) | Kiểm tra các đường dẫn học tập                       |

## Cấu trúc chính

```text
src/app/          Routes, theme và hướng dẫn học trong ứng dụng
src/components/   Giao diện workspace và các view
src/lib/          Curriculum, schema, domain logic và storage
tests/            Unit tests và Playwright E2E
docs/             Tài liệu chia theo chủ đề; bắt đầu tại docs/README.md
.github/          CI workflow
```

Để bắt đầu học, mở [hướng dẫn Stage 1](http://127.0.0.1:3000/guide), tự làm bài CLI Python rồi ghi chú và log thời gian thực học. Chỉ chọn Completed khi bạn có thể giải thích và thực hiện tiêu chí của topic.
