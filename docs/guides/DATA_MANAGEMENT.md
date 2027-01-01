# Dữ liệu và backup

State lưu tại localStorage key `ai-engineer-journey:v1`. Lần đầu mọi topic/project là Not Started, milestones chưa chọn, notes và sessions trống. Resources và project descriptions là nội dung curriculum, không phải bằng chứng đã học. Ghi note/session hay chọn milestone không tự hoàn thành topic.

Giao diện mặc định tối. Đổi sáng/tối ở thanh trên cùng, Settings → Appearance hoặc trang hướng dẫn. Lựa chọn lưu riêng tại `ai-engineer-journey:theme`, không nằm trong backup học tập v1; import/reset workspace không đổi theme. Khi browser chặn lưu, nút vẫn đổi theme trong lượt mở hiện tại và thông báo chưa lưu được lựa chọn.

Dữ liệu local thuộc **origin của trình duyệt**: khác browser, profile, hostname (`localhost` so với `127.0.0.1`) hoặc port sẽ có workspace riêng. localStorage có giới hạn dung lượng và có thể mất khi xóa dữ liệu trình duyệt; ứng dụng không mã hóa dữ liệu này. Tích hợp [Supabase Auth và cloud sessions](SUPABASE.md) là tùy chọn; khi dùng cloud, các nhóm khác vẫn local và backup/reset ở mục Backup & restore không sửa cloud. Xem hướng dẫn đó để chuyển sessions có xác nhận và export cloud sessions.

Vào Settings → Export backup để giữ bản JSON. Trên thiết bị khác, Import backup, xem tóm tắt và xác nhận Replace workspace. Import thay thế toàn bộ state, không merge; chỉ nhận schema version 1, tối đa 10 MB. Unknown version, unsafe URL, unknown references, duplicate IDs, timestamp lỗi hoặc future session bị từ chối trước khi thay dữ liệu.

Nếu dữ liệu lưu bị hỏng, ứng dụng giữ nguyên giá trị gốc và chặn ghi; vào Settings để Export stored data rồi import bản hợp lệ hoặc reset có xác nhận. Nếu hết quota, thay đổi vẫn ở memory với thông báo, hãy export trước khi rời trang. Khi tab khác thay đổi dữ liệu, reload hoặc backup/restore trước khi tiếp tục. Không ghi API key hay thông tin nhạy cảm vào notes hoặc backup.

Session time nhập theo timezone của thiết bị (được ghi trong form), lưu UTC, rồi nhóm theo timezone workspace (mặc định Asia/Ho_Chi_Minh). Streak vẫn giữ khi chuỗi kết thúc hôm qua và hôm nay chưa học; không chấp nhận session tương lai. Heatmap là 52 cột trượt, mỗi cột 7 ngày từ đầu cửa sổ, không phải hàng cố định theo thứ.
