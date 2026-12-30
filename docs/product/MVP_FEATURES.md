# Chức năng MVP

- Dashboard: phần trăm topic completed, số stage hoàn thành, next topic, giờ học, goal, streak và biểu đồ 7 ngày từ dữ liệu thật.
- Roadmap: 40 topic từ toàn bộ checklist, 6 stage với nhánh 4A/4B riêng; tìm kiếm, lọc stage/status, list và graph có dependencies, zoom/pan/minimap.
- Topic detail: mô tả, tiêu chí thực hành, prerequisite gợi ý, resources, project và trạng thái Not Started / In Progress / Completed.
- Resources: thêm, sửa, xóa, tìm và lọc references theo topic/type; chỉ chấp nhận HTTP(S).
- Notes: ghi chú plain text theo topic, tìm kiếm, sửa và xóa. Không render HTML người dùng nhập.
- Projects: project templates theo curriculum, CRUD, milestone checklist, status, repository/demo links.
- Study sessions: thêm/sửa/xóa thời gian học thực tế; heatmap 364 ngày và streak theo timezone trong settings.
- Settings: daily goal, IANA timezone, JSON export/import có schema validation và xác nhận, reset có xác nhận và phục hồi dữ liệu lưu lỗi.
- Desktop/mobile navigation, keyboard focus, dialog Escape/focus trap, reduced motion và text alternatives cho chart/activity.
- Hướng dẫn Stage 1 tiếng Việt tại [/guide](http://127.0.0.1:3000/guide).

AI Mentor hiển thị rõ là chưa triển khai. FastAPI, Supabase/auth/RLS, cloud sync, AI Quiz/Interview, RAG/Agents, GitHub integration và deployment thuộc milestone 5–6; chưa có dịch vụ AI hoặc cloud nào được kết nối.
