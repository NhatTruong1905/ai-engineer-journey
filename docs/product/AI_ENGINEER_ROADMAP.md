# AI Engineer Journey --- Roadmap & Agent Implementation Brief

## 1. Mục tiêu và chỉ dẫn cho agent

Xây dựng website quản lý lộ trình học AI Engineer cá nhân, đồng thời dùng chính website làm dự án thực hành và portfolio. Hướng chính: Applied AI / Generative AI Engineering, ưu tiên RAG và Agents, sau đó mở rộng Model Engineering. Không chỉ học gọi API mà phải hiểu nền tảng ML, DL và vận hành production.

Agent hãy đọc toàn bộ tài liệu, kiểm tra repository hiện tại trước khi sửa, lập kế hoạch triển khai theo milestone, ưu tiên MVP hoạt động thật. Nếu repository trống, khởi tạo dự án. Không ghi đè công việc hiện có, không đưa API key vào client hoặc Git. Báo cáo các giả định, lỗi, test và việc chưa hoàn thành. Không tự đánh dấu người học đã hoàn thành kiến thức. Giao diện tiếng Anh; giải thích và hướng dẫn học bằng tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh.

## 2. Lộ trình tổng thể

32 tuần (\~8 tháng), giả định đã biết lập trình cơ bản và học 2--3 giờ/ngày. Đây là ước lượng, không phải cam kết thời gian. Hai nhánh ở Stage 4 có thể học tuần tự; ưu tiên Software.

``` mermaid
flowchart TD
 A[Stage 1: Python and Engineering] --> B[Stage 2: ML and DL]
 B --> C[Stage 3: LLMs and APIs]
 C --> D[Stage 4A: RAG and Agents]
 C --> E[Stage 4B: Model Engineering]
 D --> F[Stage 5: Production and Evals]
 E --> F
 F --> G[Stage 6: Portfolio and Get Hired]
```

### Stage 1 --- Python & Engineering Fundamentals (tuần 1--4)

-   [ ] Python syntax, collections, functions, modules, exceptions
-   [ ] OOP, type hints, virtual environments, dependency management
-   [ ] Git, GitHub, branches, pull requests
-   [ ] Linux, terminal, environment variables
-   [ ] SQL, PostgreSQL, joins, indexes, transactions cơ bản
-   [ ] HTTP, JSON, REST API, FastAPI, pytest

Project: REST API quản lý topic học, có CRUD, validation và test. Tiêu chí: tự viết, giải thích và chạy được API.

### Stage 2 --- Machine Learning & Deep Learning (tuần 5--10)

-   [ ] Linear algebra, probability, statistics, gradient descent
-   [ ] NumPy, Pandas, data cleaning, visualization
-   [ ] Regression, classification, clustering, scikit-learn
-   [ ] Train/validation/test split, data leakage, overfitting, metrics
-   [ ] Neural networks, loss, backpropagation, optimizers
-   [ ] PyTorch, training loop, inference

Project: huấn luyện mô hình phân loại, so sánh baseline, báo cáo metrics trên test set.

### Stage 3 --- LLMs & APIs (tuần 11--14)

-   [ ] Transformer, attention, tokenization, embeddings
-   [ ] Context window, decoding, hallucination, model limitations
-   [ ] Hugging Face, hosted vs local inference
-   [ ] Prompt engineering, structured outputs
-   [ ] OpenAI API hoặc provider tương thích, streaming, retries, rate limits
-   [ ] Token usage, cost tracking, secret management

Project: AI Mentor giải thích topic học, có structured output và xử lý lỗi.

### Stage 4 --- RAG, Agents & Model Engineering (tuần 15--22)

#### 4A --- Software (ưu tiên)

-   [ ] Document ingestion, parsing, chunking, metadata
-   [ ] Embeddings, vector databases, pgvector
-   [ ] Retrieval, hybrid search, reranking
-   [ ] RAG pipeline, citations, retrieval evaluation
-   [ ] LangChain, LangGraph, workflow state
-   [ ] Tool calling, MCP, agent workflows
-   [ ] Human approval, prompt injection defense, tool permissions

Project: chatbot hỏi đáp tài liệu học có nguồn trích dẫn; agent đề xuất kế hoạch học nhưng không tự xác nhận hoàn thành.

#### 4B --- Data / Model Engineering

-   [ ] Dataset preparation, quality, licensing, train/test separation
-   [ ] Fine-tuning, LoRA/PEFT, so sánh với prompting và RAG
-   [ ] Quantization, inference, GPU/CPU trade-offs
-   [ ] Model evaluation trước và sau fine-tuning

Project: thử nghiệm fine-tuning mô hình nhỏ, ghi lại baseline, chi phí và kết quả. Có thể hoãn phần nâng cao nếu thiếu tài nguyên GPU.

### Stage 5 --- Production & Evaluations (tuần 23--28)

-   [ ] Docker, CI/CD, cloud deployment
-   [ ] Unit, integration và end-to-end tests
-   [ ] LLM eval datasets, groundedness, task success, regression tests
-   [ ] Logging, tracing, monitoring, latency, cost
-   [ ] Authentication, authorization, rate limiting, privacy
-   [ ] MLOps cơ bản, versioning, rollback, backup

Project: deploy ứng dụng AI có monitoring, eval suite, tài liệu vận hành.

### Stage 6 --- Portfolio & Get Hired (tuần 29--32)

-   [ ] Hoàn thiện các end-to-end AI projects
-   [ ] AI system design, trade-offs, scalability
-   [ ] README, architecture diagram, demo, evaluation report
-   [ ] CV, GitHub portfolio, LinkedIn
-   [ ] Python, SQL, ML, LLM và system design interview preparation

Đầu ra: portfolio có bằng chứng thực hành, không chỉ chứng chỉ hoặc checklist.

## 3. Website product requirements

Tên: AI Engineer Journey. Theo yêu cầu UI mới, dùng palette slate/tím lavender thay cam/đen; mặc định tối, có nút đổi sáng/tối và nhớ lựa chọn trên trình duyệt. Bố cục quen thuộc theo mẫu người dùng đã chọn, chi tiết tại [DESIGN.md](../architecture/DESIGN.md). Responsive desktop/mobile, keyboard accessible, contrast dễ đọc. Sidebar: Dashboard, Roadmap, Resources, Projects, Notes, AI Mentor, Settings. Các chức năng chưa triển khai phải ghi rõ, không dùng nút giả.

  ------------------------------------------------------------------------------------------------------------------
  Feature                 Yêu cầu                                                            Priority
  ----------------------- ------------------------------------------------------------------ -----------------------
  Dashboard               Overall progress, completed topics, completed stages, next topic   P0

  Interactive Roadmap     Node graph, dependencies, zoom/pan, topic details                  P0

  Learning Tracker        Not Started / In Progress / Completed                              P0

  Resources               Link tài liệu, video, khóa học theo topic                          P0

  Notes                   CRUD ghi chú theo topic                                            P0

  Project Tracker         Milestones, status, GitHub/demo links                              P0

  Heatmap                 Lịch hoạt động kiểu GitHub                                         P1

  Study Streak            Số ngày học liên tiếp                                              P1

  AI Mentor               Giải thích, gợi ý bài tập                                          P2

  AI Quiz                 Tạo quiz và phản hồi                                               P2

  GitHub Integration      Đồng bộ project qua quyền phù hợp                                  P2

  AI Interview            Luyện phỏng vấn                                                    P2
  ------------------------------------------------------------------------------------------------------------------

## 4. Tech stack đề xuất

-   Frontend: Next.js, TypeScript, Tailwind CSS, shadcn/ui.
-   Visualization: React Flow (roadmap), Recharts (analytics).
-   MVP persistence: localStorage, schema version, JSON export/import.
-   Backend giai đoạn sau: Python, FastAPI.
-   Database/auth: Supabase PostgreSQL, Supabase Auth, row-level security.
-   AI: OpenAI API hoặc provider tương thích, LangGraph, pgvector.
-   Deployment: Vercel frontend; Railway hoặc môi trường tương đương cho FastAPI; Docker và CI/CD.

MVP không cần API key, tài khoản cloud hoặc backend để chạy. Agent có thể điều chỉnh thư viện theo repository nhưng phải giải thích lý do.

## 5. Data model & logic

-   Stage: id, title, description, order, estimatedWeeks.
-   Topic: id, stageId, branch, title, description, prerequisites, resources, acceptanceCriteria, estimatedHours.
-   Progress: topicId, status, startedAt, completedAt, updatedAt.
-   Note: id, topicId, content, createdAt, updatedAt.
-   Project: id, stageId, title, description, status, milestones, repositoryUrl, demoUrl.
-   StudySession: id, topicId, date, durationMinutes, summary.
-   Settings: timezone, dailyGoalMinutes, schemaVersion.

Overall progress = completed topics / total topics \* 100. Stage progress tính tương tự; stage hoàn thành khi mọi topic thuộc stage hoàn thành. Hiển thị tiến độ riêng cho hai nhánh Stage 4. In Progress không tính là Completed. Prerequisites là gợi ý thứ tự, không khóa cứng người học. Heatmap dựa trên study sessions thực tế; streak tính theo ngày địa phương (mặc định Asia/Ho_Chi_Minh). Không tạo dữ liệu học giả. Reset phải xác nhận. Import cần validate schema và xác nhận trước khi thay thế dữ liệu.

## 6. Milestones triển khai

1.  Khởi tạo repository, layout, theme, seed toàn bộ roadmap từ mục 2 với ID ổn định. Tạo README và hướng dẫn chạy local.
2.  Dashboard, React Flow graph, topic detail, status controls và persistence. Hoàn thiện responsive.
3.  Resources, Notes, Project Tracker, search/filter, export/import.
4.  Study sessions, heatmap, streak, tests và accessibility. Đây là MVP hoàn chỉnh.
5.  FastAPI, PostgreSQL, auth và migration dữ liệu local khi người dùng sẵn sàng.
6.  AI Mentor, RAG, Agents, quiz, evals, GitHub integration và production deployment theo tiến trình học.

## 7. Tiêu chí nghiệm thu MVP

-   Có đủ 6 stage và hai nhánh Stage 4; mỗi topic có mô tả, checklist/tiêu chí và project liên quan.
-   Đổi trạng thái topic cập nhật đúng dashboard và graph; reload vẫn giữ dữ liệu.
-   CRUD notes, resources và projects hoạt động; export/import khôi phục được dữ liệu.
-   Heatmap và streak dựa trên hoạt động thực tế; trạng thái ban đầu là chưa học.
-   Không lỗi khi chưa có dữ liệu; xử lý localStorage lỗi hoặc import sai định dạng.
-   Desktop/mobile sử dụng được; keyboard navigation và focus rõ ràng.
-   Build, lint, typecheck và tests chạy thành công; README ghi đúng lệnh thực tế.
-   Không có secret trong repository; không phát sinh dịch vụ trả phí khi chưa được đồng ý.

## 8. Phương pháp học và theo dõi

Mỗi ngày 2--3 giờ: khoảng 30% lý thuyết, 50% thực hành, 20% ghi chú/ôn tập. Mỗi tuần có một buổi review, demo kết quả và điều chỉnh kế hoạch. Topic chỉ nên hoàn thành khi người học giải thích được khái niệm, thực hiện bài tập và có bằng chứng (code, note, quiz hoặc demo). Agent đóng vai mentor, gợi ý và review, không làm thay toàn bộ bài tập.

Tài liệu khởi đầu (ưu tiên tài liệu chính thức; agent kiểm tra link trước khi đưa vào website): - Python: https://docs.python.org/3/tutorial/ - Git: https://git-scm.com/book/en/v2 - SQL: https://www.postgresql.org/docs/current/tutorial.html - FastAPI: https://fastapi.tiangolo.com/tutorial/ - ML: https://scikit-learn.org/stable/user_guide.html - PyTorch: https://pytorch.org/tutorials/ - LLM: https://huggingface.co/learn/llm-course/ - OpenAI: https://platform.openai.com/docs/ - LangGraph: https://docs.langchain.com/ - pgvector: https://github.com/pgvector/pgvector - Docker: https://docs.docker.com/get-started/ - MCP: https://modelcontextprotocol.io/

## 9. Phát triển website song song với việc học

  Kiến thức     Nâng cấp website
  ------------- ---------------------------
  Python        FastAPI backend
  SQL           Database lưu tiến trình
  LLM APIs      AI Mentor
  RAG           Chatbot hỏi đáp tài liệu
  Agents        Agent lập kế hoạch học
  Evaluations   Đánh giá chất lượng AI
  Production    Deploy, monitoring, CI/CD

## 10. Yêu cầu bắt đầu dành cho coding agent

Đọc file này như product specification. Kiểm tra codebase, nêu kế hoạch ngắn và bắt đầu milestone 1--2, sau đó tiếp tục milestone 3--4 nếu môi trường cho phép. Tạo tài liệu hướng dẫn chạy và cập nhật tiến độ phát triển. Không tuyên bố đã deploy hoặc test nếu chưa thực hiện. Tách tiến độ xây website khỏi tiến độ học của người dùng. Sau khi có MVP, hướng dẫn người dùng bắt đầu Stage 1 bằng bài học và bài tập đầu tiên. Không triển khai tính năng AI trả phí trước khi có cấu hình và sự đồng ý của người dùng.

## 11. Giả định và phạm vi

Roadmap được mở rộng từ sơ đồ người dùng cung cấp (Python → LLMs & APIs → RAG + Agents → Production & Evals → Get Hired); phần dưới của ảnh bị cắt nên nhánh Model Engineering là đề xuất bổ sung, không phải bản chép nguyên văn. ML/DL, timeline, stack, data model, tiêu chí nghiệm thu và tài liệu học là đề xuất triển khai. Chưa khảo sát trình độ hiện tại, ngân sách hoặc repository; cần điều chỉnh khi có thông tin. Các URL tài liệu chưa được kiểm tra trực tuyến trong lần soạn này.
