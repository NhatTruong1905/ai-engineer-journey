# Skills riêng của project

UI UX Pro Max và Impeccable có bản cài **dành riêng cho repository này**, tại `.agents/skills/`. Đã đối chiếu SHA-256 của 93 file UI UX Pro Max và 68 file Impeccable với các bản cài trước đó.

Agent của project dùng các đường dẫn local bên dưới. Không cần và không tự cài thêm hai skill này ở phạm vi global. Các bản global trước đó đã được xác minh không còn tại thời điểm chuẩn bị push.

| Skill         | Entry point                                             | Nguồn                                                                                                                                   |
| ------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| UI UX Pro Max | [SKILL.md](../../.agents/skills/ui-ux-pro-max/SKILL.md) | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), thư mục `.claude/skills/ui-ux-pro-max` |
| Impeccable    | [SKILL.md](../../.agents/skills/impeccable/SKILL.md)    | [pbakaus/impeccable](https://github.com/pbakaus/impeccable), thư mục `.agents/skills/impeccable`                                        |

## Sử dụng

- Skill của project sẽ được nhận diện từ lượt làm việc tiếp theo trong repository này.
- Đọc hướng dẫn tương ứng khi làm UI/UX. Không cần cài bản global để sử dụng bản project.
- Product context của ứng dụng nằm tại [docs/product/PRODUCT.md](../product/PRODUCT.md), theo quy ước gom tài liệu của chủ dự án.
- Việc cài skill không tự thay đổi giao diện, dữ liệu học, tiến độ, cấu hình telemetry hoặc bật design hooks.

## Bảo trì

- Giữ nguyên cấu trúc `scripts/`, `data/`, `reference/`, `references/` và các tài nguyên đi kèm theo từng skill để công cụ tìm đúng dependency.
- Formatter và ESLint của ứng dụng bỏ qua `.agents/skills/` để không sửa hoặc áp quy tắc mã ứng dụng lên tài nguyên bên thứ ba. Python caches không đưa vào Git.
- Khi cập nhật, dùng đúng nguồn ở bảng trên và đặt đích cài đặt là `.agents/skills/` của repository. Không ghi đè một bản hiện có hoặc thay đổi phạm vi cài đặt ngoài yêu cầu của người dùng.
