# Kiểm tra tài liệu khởi đầu

Đã kiểm tra truy cập ngày 2026-12-30 trước khi đưa links vào curriculum. Đây là kiểm tra URL và nguồn tài liệu, không phải đánh giá toàn bộ nội dung khóa học. Không fetch lại nội dung bên ngoài khi khởi chạy ứng dụng.

| Nguồn                     | Kết quả                                                                                |
| ------------------------- | -------------------------------------------------------------------------------------- |
| Python tutorial           | HTTP 200                                                                               |
| Pro Git                   | HTTP 200                                                                               |
| PostgreSQL tutorial       | HTTP 200                                                                               |
| FastAPI tutorial          | HTTP 200                                                                               |
| scikit-learn user guide   | HTTP 200                                                                               |
| PyTorch tutorials         | HTTP 200, chuyển sang docs.pytorch.org/tutorials/                                      |
| Hugging Face LLM course   | HTTP 200, chapter1/1                                                                   |
| OpenAI API docs           | HTTP 200, chuyển sang developers.openai.com/api/docs                                   |
| LangChain/LangGraph docs  | HTTP 200                                                                               |
| pgvector GitHub           | HTTP 200                                                                               |
| Docker getting started    | HTTP 200, chuyển sang docs.docker.com/learn/                                           |
| MCP introduction          | Root trả redirect; xác minh được trang /docs/getting-started/intro qua trình duyệt web |
| NumPy, Pandas user guides | HTTP 200                                                                               |
| Learning the Shell        | HTTP 200                                                                               |
| Google ML Crash Course    | HTTP 200                                                                               |
| pytest documentation      | HTTP client trả 429; xác minh được nội dung trang qua công cụ web                      |
| GitHub getting started    | HTTP 200                                                                               |

Đường dẫn sử dụng cụ thể nằm trong `src/lib/curriculum.ts`. Resources gắn với từng topic và cho phép người dùng bổ sung/sửa/xóa. Một reference có thể là tài liệu nền để bắt đầu, không cam kết bao trùm mọi acceptance criterion. Roadmap gốc được giữ nguyên, kể cả các ghi chú về URL chưa được xác minh ở thời điểm soạn ban đầu.
