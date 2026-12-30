# Hướng dẫn dành cho agent

## Nhánh làm việc và push

- Khi người dùng yêu cầu push lên repository mà không chỉ định tên nhánh, dùng `learning/ai-engineer-roadmap` làm nhánh đích.
- Khi người dùng chỉ định tên nhánh cho yêu cầu hiện tại, dùng đúng nhánh đó; chỉ dẫn này ưu tiên hơn nhánh mặc định.
- Áp dụng nhánh đích cho cả việc tạo commit và push. Nếu nhánh chưa có ở local, kiểm tra remote để theo dõi nhánh có sẵn hoặc tạo nhánh mới phù hợp.
- Kiểm tra nhánh hiện tại, trạng thái working tree và remote trước khi thao tác. Nếu đang ở nhánh khác, chuyển các thay đổi thuộc yêu cầu sang nhánh đích một cách an toàn; không ghi đè hay làm mất thay đổi đang có.
- Dùng remote `origin`, trừ khi người dùng chỉ định remote khác. Lần push đầu của nhánh dùng `git push -u origin <ten-nhanh>`.
- Yêu cầu tạo hoặc sửa file không tự động đồng nghĩa với yêu cầu commit/push. Khi người dùng đã yêu cầu push, thực hiện đầy đủ commit và push trong phạm vi công việc đó mà không hỏi xác nhận lại các bước thông thường.
- Không tự push trực tiếp vào `main` hoặc `master` nếu người dùng chưa chỉ định rõ. Không force push, xóa nhánh hoặc viết lại lịch sử đã chia sẻ nếu chưa được yêu cầu rõ ràng.

## Chia công việc, commit và mô tả

- Đọc và áp dụng quy trình trong [CONTRIBUTING.md](CONTRIBUTING.md).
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
