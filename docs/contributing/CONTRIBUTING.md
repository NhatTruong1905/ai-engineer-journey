# Quy trình đóng góp và ghi nhận tiến độ

Mỗi thay đổi nên thể hiện một bước tiến cụ thể trong lộ trình AI Engineer, giúp lịch sử repository dễ theo dõi, review và đối chiếu với nội dung đã học.

## Chọn nhánh đích

| Yêu cầu | Nhánh dùng để commit và push |
| --- | --- |
| Yêu cầu push nhưng không nêu tên nhánh | `learning/ai-engineer-roadmap` |
| Yêu cầu push có nêu tên nhánh | Đúng tên nhánh được chỉ định trong yêu cầu đó |

Ví dụ:

- “Push phần vừa làm lên repo” → `learning/ai-engineer-roadmap`.
- “Push phần này lên `learning/python-basics`” → `learning/python-basics`.

Nhánh được chỉ định cho một yêu cầu không thay thế nhánh mặc định cho các yêu cầu tiếp theo, trừ khi người dùng yêu cầu đổi mặc định.

## Tổ chức commit theo nghiệp vụ

1. Xem diff và xác định các mục tiêu độc lập: tài liệu học tập, bài tập, tính năng, sửa lỗi hoặc kiểm thử.
2. Hoàn thành và kiểm tra từng mục tiêu. Giữ chung các thay đổi phụ thuộc chặt chẽ, ví dụ mã triển khai và kiểm thử tương ứng.
3. Stage đúng phần liên quan và kiểm tra staged diff.
4. Tạo một commit cho mỗi mục tiêu hoàn chỉnh, với mô tả đủ rõ để hiểu thay đổi mà không cần đọc lại cuộc trò chuyện.
5. Khi người dùng yêu cầu push, đẩy các commit lên nhánh đích và báo kết quả để người dùng tạo PR, review rồi merge.

Số lượng commit phụ thuộc vào các đơn vị công việc thực tế. Ưu tiên lịch sử tiến độ đều đặn, có nội dung hữu ích và có thể truy vết; không tạo thay đổi chỉ để tăng số commit.

## Quy ước commit message

Mẫu: `<type>(<scope>): <mô tả ngắn>`.

Các loại thường dùng:

- `feat`: thêm chức năng hoặc bài thực hành có thể sử dụng.
- `fix`: sửa lỗi hành vi hoặc nội dung.
- `docs`: cập nhật roadmap, ghi chú hoặc hướng dẫn.
- `test`: bổ sung hoặc điều chỉnh kiểm thử.
- `refactor`: tổ chức lại mã mà không đổi hành vi.
- `chore`: cấu hình công cụ hoặc bảo trì repository.

Ví dụ cho các công việc độc lập:

```text
docs(roadmap): bổ sung mục tiêu học Python tuần đầu
feat(python): thêm bài tập xử lý danh sách
fix(progress): sửa cách tính số bài đã hoàn thành
```

Với commit phức tạp, phần thân nên giải thích lý do thay đổi, kết quả đạt được và cách kiểm tra. Comment trong mã dùng để giải thích logic hoặc quyết định cần thiết cho người đọc sau này.

## Báo cáo sau khi push

Báo ngắn gọn:

- Remote và nhánh đã push.
- Mã commit cùng nội dung nghiệp vụ tương ứng.
- Kiểm tra đã chạy và kết quả, hoặc lý do chưa chạy.
- Đường dẫn tạo PR nếu có thể xác định chính xác.

Agent không tự tạo PR hoặc merge khi người dùng chỉ yêu cầu commit/push.

## Tài liệu và kiểm tra

- Đặt tài liệu trong các thư mục con của `docs/` theo [mục lục và quy ước tổ chức](../README.md).
- `README.md`, `CONTRIBUTING.md` và `AGENTS.md` ở gốc phục vụ việc nhận diện repository và hướng dẫn agent; nội dung chuyên đề thuộc `docs/`.
- Khi chuyển hoặc đổi tên tài liệu, cập nhật các liên kết, tham chiếu trong test và cấu hình tương ứng.
- Xem [QUALITY_CHECKS.md](QUALITY_CHECKS.md) để chạy các lệnh kiểm tra phù hợp trước khi commit/push.
