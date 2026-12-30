# Stage 1 — Python & Engineering Fundamentals

Mục tiêu: tự xây, chạy và giải thích một REST API quản lý topic học, có CRUD, validation và test. Dự kiến tuần 1–4, điều chỉnh theo khả năng. Hướng dẫn tương tự có trong ứng dụng tại `/guide`.

## Buổi 1: Python cơ bản (90–120 phút)

1. Kiểm tra `python --version` hoặc `py --version`. Tạo thư mục bài tập riêng, tránh lẫn code học Python với frontend Next.js.
2. Tạo virtual environment và gọi interpreter của nó:

```powershell
mkdir python-learning
cd python-learning
python -m venv .venv
.\.venv\Scripts\python.exe --version
```

Trên macOS/Linux dùng `.venv/bin/python`. Không cần thay execution policy để chạy interpreter trực tiếp.

3. Đọc [Python tutorial](https://docs.python.org/3/tutorial/): giới thiệu, control flow, functions, collections và errors. Khoảng 30 phút đọc, 50–70 phút thực hành, 10–20 phút ghi chú.
4. Tự viết `topics_cli.py`: menu thêm topic, liệt kê, tìm theo từ khóa và thoát. Dùng list/dictionary, functions, module và exception. Mỗi topic có tên/mô tả; từ chối tên rỗng, thông báo khi lựa chọn sai.
5. Chạy chương trình: `.\.venv\Scripts\python.exe topics_cli.py`. Thử danh sách trống, thêm hai topic, tên chỉ có khoảng trắng, tìm thấy/không tìm thấy và lựa chọn sai.

## Câu hỏi tự kiểm tra

- Khi nào dùng list, khi nào dùng dictionary? Function nhận input và trả output gì?
- Làm sao ngăn tên rỗng mà không làm chương trình crash?
- Module giúp tách code như thế nào? Nên bắt exception nào và ở đâu?
- Bạn có thể giải thích từng function mà không đọc lời giải của agent không?

Lưu README ngắn và ghi chú kết quả thực hành. Đây là bài tập đầu tiên, chưa thay thế toàn bộ tiêu chí topic Python.

## Ghi nhận trong ứng dụng

- Khi thực sự bắt đầu, chọn In Progress cho topic Python đầu tiên.
- Sau buổi học, tạo Note với giải thích bằng lời của bạn, link code, trường hợp đã kiểm tra và câu hỏi còn vướng.
- Log study session với số phút thực học và nội dung đã thực hành. Không tự thêm giờ học cho hoạt động xây website do agent thực hiện.
- Chỉ chọn Completed khi bạn có thể giải thích và thực hiện các tiêu chí của topic; bài đầu tiên không tự hoàn tất toàn bộ topic.

## Gợi ý bốn tuần

| Tuần | Nội dung                                                 | Bằng chứng thực hành                                               |
| ---- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| 1    | Syntax, collections, functions, modules, exceptions      | CLI tự viết, test cases và ghi chú                                 |
| 2    | OOP, type hints, venv/dependencies, Git/PR, terminal/env | Topic model có type hints; branch/PR bài tập; hướng dẫn chạy       |
| 3    | PostgreSQL, joins, indexes, transactions                 | Schema topics/sessions, câu SQL, giải thích query plan và rollback |
| 4    | HTTP, JSON, FastAPI, pytest                              | REST API topic CRUD, validation, 404 và kiểm thử                   |

Mỗi tuần có một buổi review/demo. Agent đóng vai mentor và reviewer: có thể đặt câu hỏi, gợi ý từng bước, review code và giúp tìm lỗi. Bạn tự làm bài và xác nhận kiến thức mình nắm được.
