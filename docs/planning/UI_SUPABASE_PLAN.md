# Kế hoạch cải thiện giao diện và tích hợp Supabase

**Trạng thái:** đã triển khai UI và mã Supabase Auth/session repository/migration. Đã tạo project chính và test riêng trên gói Free tại Singapore, áp migration, cấu hình `.env` cùng Auth Site URL/redirect. Integration test thật đã pass CRUD/RLS hai tài khoản, refresh token và đọc từ client thứ hai; đã dọn fixtures. Còn chờ xác nhận email/PKCE trên browser cá nhân và nghiệm thu UI cloud đầy đủ, nên chưa đánh dấu toàn bộ DB1–DB5 hoàn tất. Kết quả mới nhất tại [PROGRESS.md](../progress/PROGRESS.md); các trạng thái chờ test trong bảng dưới là ghi nhận trước lượt integration thật. Nguồn yêu cầu: [AI Engineer Roadmap](../product/AI_ENGINEER_ROADMAP.md).

## Mục tiêu và phạm vi

- Tổ chức Supabase đích đã được người dùng chọn và MCP xác minh quyền; tra cứu [tài khoản, tổ chức và hướng dẫn tiếp nối](../guides/SUPABASE.md#tài-khoản-và-tổ-chức-sử-dụng) trước khi thao tác remote. Kiểm tra lại quyền ở phiên mới, chỉ kết nối lại MCP khi cần.
- Giúp người học biết nên học gì tiếp theo, đọc nội dung dễ hơn và ghi nhận buổi học nhanh hơn.
- Phục vụ chủ yếu laptop, cả ban ngày lẫn buổi tối; vẫn dùng được trên điện thoại.
- Lưu study sessions trên Supabase để truy cập lại khi đăng nhập trên thiết bị khác.
- Giữ nguyên curriculum 40 topic, tiêu chí học và quyền tự xác nhận hoàn thành của người dùng.
- Giai đoạn database đầu tiên đồng bộ **study sessions**. Notes, topic progress, resources, projects và các thiết lập vẫn là dữ liệu local có nhãn rõ ràng; đồng bộ các nhóm này là phần mở rộng riêng.
- Chưa bổ sung FastAPI, AI Mentor, RAG hoặc triển khai dịch vụ trả phí trong đợt này. FastAPI vẫn thuộc lộ trình thực hành Python/AI, không bị loại khỏi roadmap.

## Hiện trạng làm cơ sở

| Hạng mục                 | Hiện tại                                 | Đích cần đạt                                                               |
| ------------------------ | ---------------------------------------- | -------------------------------------------------------------------------- |
| Giao diện                | Nền tối/cam, nhiều nhãn và thông tin nhỏ | Chữ dễ đọc, phân cấp rõ; hành động học tiếp đứng trước biểu đồ phụ         |
| Study session            | CRUD và localStorage đã hoạt động        | CRUD thật trên Supabase sau đăng nhập, giữ các quy tắc validation          |
| Heatmap, streak, giờ học | Tính từ sessions local theo timezone     | Tính từ một nguồn sessions đang được chọn, không cộng trùng local và cloud |
| Đăng nhập                | Chưa có                                  | Supabase Auth; phân biệt workspace local và cloud của từng tài khoản       |
| Backup                   | JSON schema v1, import có xác nhận       | Giữ khả năng đọc backup v1, thêm luồng chuyển sessions có chống trùng      |
| Kiểm thử đã có           | 19 unit tests, 30 E2E của MVP            | Giữ các kiểm tra cũ và bổ sung cho giao diện, Auth, database và migration  |

## Bảng triển khai theo thứ tự

Các hàng đánh dấu **Chưa bắt đầu** là công việc dự kiến, không phải chức năng đã có. Không đặt ngày hoàn thành khi chưa chốt mẫu giao diện và môi trường Supabase.

| Mã  | Ưu tiên  | Công việc                                                           | Kết quả bàn giao                                                                             | Điều kiện nghiệm thu                                                                                                             | Trạng thái                                            |
| --- | -------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| P0  | Đầu tiên | Chụp baseline, rà luồng học và sao lưu dữ liệu hiện có              | Danh sách điểm khó dùng, ảnh desktop/mobile, checklist bảo toàn dữ liệu                      | Mô tả được luồng mở topic → học → ghi chú → log session; có cách phục hồi dữ liệu trước migration                                | Một phần; xem tiến độ                                 |
| UI1 | Cao      | Chuẩn bị và chọn hướng giao diện bằng hai skill local               | Bản xem trước, lựa chọn được xác nhận, quyết định tại `docs/architecture/DESIGN.md`          | Mẫu thể hiện dashboard, topic detail, form và trạng thái rỗng; màu không được coi là đã chốt khi chưa xem mẫu                    | Đã chọn mẫu                                           |
| UI2 | Cao      | Xây design tokens, typography và theme                              | Bộ màu, spacing, button, input, status, focus dùng chung                                     | Body khoảng 16px, line-height dễ đọc; chữ thường đạt tương phản tối thiểu 4.5:1; nhãn không dựa vào màu đơn thuần                | Đã triển khai                                         |
| UI3 | Cao      | Tổ chức lại dashboard theo việc học tiếp                            | Topic tiếp theo và tiêu chí thực hành rõ; log session dễ tìm; analytics ở mức phụ            | Người dùng thấy topic, bước cần làm và thao tác bắt đầu ngay ở vùng đầu trang; không có dữ liệu học giả                          | Đã triển khai                                         |
| UI4 | Cao      | Cải thiện Roadmap, Resources, Notes, Projects, Sessions và Settings | Layout và form nhất quán, tìm kiếm/lọc rõ phạm vi, empty/error/loading states                | CRUD hiện có hoạt động; topic title dài vẫn đọc được; bàn phím, focus và mobile không bị che/tràn                                | Đã triển khai                                         |
| DB1 | Cao      | Chuẩn bị Supabase, SQL migrations và RLS                            | Môi trường development, bảng `study_sessions`, constraints, indexes và policies              | Migration chạy lại trên database sạch; hai tài khoản không đọc/sửa/xóa dữ liệu của nhau                                          | Mã đã có; chờ kiểm thử Supabase thật                  |
| DB2 | Cao      | Tích hợp Supabase Auth và cấu hình client                           | Đăng nhập/đăng xuất, phiên đăng nhập, `.env.example`, hướng dẫn cấu hình                     | Refresh giữ đúng phiên; hết hạn có đường đăng nhập lại; thiếu cấu hình vẫn mở được chế độ local                                  | Mã đã có; chờ kiểm thử Supabase thật                  |
| DB3 | Cao      | Tách persistence adapter và nối CRUD sessions bất đồng bộ           | Local session repository và Supabase session repository; provider quản lý trạng thái request | Chỉ báo lưu thành công sau khi server xác nhận; double-click/retry không tạo bản ghi trùng; thao tác lỗi giữ nội dung để thử lại | Mã đã có; chờ kiểm thử Supabase thật                  |
| DB4 | Cao      | Chuyển sessions từ localStorage/backup lên cloud                    | Preview số bản ghi, xác nhận tài khoản đích, mapping IDs và báo cáo kết quả                  | Nhập lại cùng dữ liệu không nhân đôi; giữ thời điểm học; không tự xóa bản local hoặc thay đổi topic progress                     | Mã đã có; chờ kiểm thử Supabase thật                  |
| DB5 | Cao      | Kết nối dữ liệu cloud với dashboard, heatmap, streak và backup      | Cùng một tập sessions nhất quán cho các màn hình; nhãn Local/Cloud và trạng thái đồng bộ     | Thiết bị thứ hai thấy dữ liệu đã lưu sau khi tải lại; pagination không bỏ sót lịch sử; đổi timezone không sửa timestamp gốc      | Mã đã có; chờ kiểm thử Supabase thật                  |
| QA1 | Bắt buộc | Kiểm thử tích hợp, accessibility và hồi quy                         | Unit/integration/E2E, ảnh desktop/mobile, báo cáo kiểm thử và hướng dẫn mới                  | Các tiêu chí ở phần kiểm thử bên dưới pass trên database thật dành cho test hoặc Supabase local                                  | Local/SQL nhúng/SDK giả lập pass; live DB chờ kết nối |

Thứ tự chính: **P0 → UI1 → UI2 → UI3 → UI4 → DB1 → DB2 → DB3 → DB4 → DB5 → QA1**. DB1 có thể chuẩn bị song song trong lúc review UI sau khi đã chốt phạm vi; không nối database vào ứng dụng trước khi kiểm tra RLS.

## Định hướng UX để chuẩn bị mẫu

Người dùng đã chọn mẫu dashboard quen thuộc slate/lavender và xác nhận bám đúng mẫu. Quyết định tại [DESIGN.md](../architecture/DESIGN.md); các tiêu chí sau tiếp tục áp dụng:

- Dùng hai skill tại [UI UX Pro Max](../../.agents/skills/ui-ux-pro-max/SKILL.md) và [Impeccable](../../.agents/skills/impeccable/SKILL.md), không dùng đường dẫn global.
- Ưu tiên màn hình làm việc quen thuộc: một việc chính cần làm, thao tác lưu rõ ràng, không tạo thêm bước trang trí.
- Theme tối mặc định, có nút đổi sáng/tối và nhớ lựa chọn; không tự chọn theo hệ thống. Dùng nền dịu, chữ tương phản tốt, một màu hành động chính; màu cảnh báo và lỗi có nhãn đi kèm.
- Roadmap có list dễ đọc bên cạnh graph. Topic detail dẫn đến tiêu chí, tài liệu, project và note liên quan.
- Form có label, kiểm tra lỗi gần trường nhập, giữ nội dung khi lỗi mạng; không đóng form và báo thành công khi chưa lưu được.
- Kiểm tra desktop 1440px, laptop 1024px, tablet 768px, mobile 375px; zoom 200%, nội dung dài, reduced motion và thao tác bàn phím.
- Nếu dùng quy trình chọn mẫu của Impeccable, giải quyết lựa chọn telemetry đang chờ và cho người dùng xem mẫu trước khi sửa giao diện. Việc này không cản trở lập kế hoạch hoặc chuẩn bị schema database.

## Kiến trúc database dự kiến

**Next.js → Supabase SDK → Supabase Auth + PostgreSQL/RLS**. Tích hợp trực tiếp SDK là phương án cho study sessions; chưa cần thêm một backend FastAPI chỉ để chuyển tiếp CRUD. Supabase có Data API và hướng dẫn tích hợp Next.js chính thức. [Nguồn: Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs).

Các phần dự kiến cần thay đổi:

| Khu vực                                   | Công việc                                                                                                               |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `supabase/migrations/`                    | Version schema, constraints, RLS, index và cơ chế cập nhật `updated_at`                                                 |
| `src/lib/supabase/`                       | Khởi tạo client đúng môi trường, auth và database types                                                                 |
| Session repository                        | Các hàm list/create/update/delete và import; chuyển `date` của model hiện tại thành `studied_at` ở database             |
| `journey-provider.tsx`                    | Tách session persistence khỏi việc ghi toàn bộ `LearnerState`; quản lý async, tài khoản, loading/error và nguồn dữ liệu |
| `sessions-view.tsx`, dashboard và heatmap | Dùng tập sessions từ repository; giữ nguyên logic học và tính timezone đã có                                            |
| Settings/backup                           | Phân biệt backup đầy đủ của local với export/import sessions cloud; không đổi nghĩa nút reset cũ thành xóa cloud ngầm   |
| `docs/`                                   | Cập nhật kiến trúc, hướng dẫn chạy, quản lý dữ liệu và báo cáo tiến độ sau từng mốc                                     |

### Bảng `study_sessions` dự kiến

| Cột                | Kiểu dự kiến     | Ý nghĩa/ràng buộc                                                                                  |
| ------------------ | ---------------- | -------------------------------------------------------------------------------------------------- |
| `id`               | `uuid`           | Primary key; UUID ổn định cho một thao tác create/retry                                            |
| `user_id`          | `uuid`           | Chủ sở hữu, tham chiếu `auth.users`; không được đổi sang tài khoản khác                            |
| `topic_id`         | `text`           | ID trong curriculum hiện tại; validation ứng dụng và allowlist bằng migration ở database           |
| `studied_at`       | `timestamptz`    | Thời điểm học; không nhận thời gian tương lai; nhóm ngày theo timezone workspace                   |
| `duration_minutes` | `integer`        | Từ 1 đến 1440, tương ứng schema hiện có                                                            |
| `summary`          | `text`           | Nội dung thực hành khác rỗng sau trim; giới hạn 20.000 ký tự                                       |
| `source_local_id`  | `text`, nullable | Ghi nhận ID nguồn khi chuyển dữ liệu; duy nhất theo `(user_id, source_local_id)` để chống nhập lại |
| `created_at`       | `timestamptz`    | Thời điểm tạo do database ghi                                                                      |
| `updated_at`       | `timestamptz`    | Thời điểm cập nhật do database ghi; dùng kiểm tra xung đột                                         |

Index truy vấn chính: `(user_id, studied_at)`. Chỉ chuyển study sessions trong đợt đầu; không đưa toàn bộ `LearnerState` vào một cột JSON rồi coi đó là đồng bộ mọi chức năng.

### Đăng nhập, phân quyền và dữ liệu nhạy cảm

- Chốt phương thức đăng nhập trước DB2; đề xuất email OTP/link cho tài khoản cá nhân, chưa cần nhiều OAuth providers. Kiểm thử thời hạn, lỗi xác nhận và redirect URL của phương thức được chọn.
- Bật RLS ngay khi tạo bảng. `SELECT/DELETE` kiểm tra chủ sở hữu; `INSERT` có `WITH CHECK`; `UPDATE` kiểm tra cả bản ghi hiện tại và chủ sở hữu sau cập nhật. Không cấp dữ liệu sessions cho người chưa đăng nhập. [Nguồn: Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).
- Client dùng Project URL và publishable key theo tài liệu hiện hành; secret/service-role key không đưa vào browser, `NEXT_PUBLIC_*` hoặc Git. Không cần cấp quyền quản trị database cho người dùng ứng dụng. [Nguồn: API keys](https://supabase.com/docs/guides/getting-started/api-keys).
- Nếu dùng Auth phía server, tách browser/server client và xử lý cookie/refresh theo hướng dẫn SDK tương thích với Next.js đang cài; kiểm tra API trong `node_modules/next/dist/docs/` trước khi viết code. [Nguồn: Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client?queryGroups=framework&framework=nextjs).
- Tách cache và state theo tài khoản; hủy/bỏ qua request của tài khoản cũ khi đổi tài khoản. Đăng xuất không để sessions cũ còn trên màn hình hoặc được gán sang người dùng mới.

## Chuyển dữ liệu, sync và khôi phục

| Tình huống                                    | Hành vi cần triển khai                                                                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Chưa cấu hình Supabase hoặc muốn dùng offline | Chế độ local hiện tại vẫn dùng được; hiển thị rõ chưa có cloud sync                                                                              |
| Đăng nhập lần đầu, browser đang có sessions   | Hiện bản xem trước và tài khoản đích; chỉ import sau xác nhận, không tự nhận dữ liệu local là của tài khoản vừa đăng nhập                        |
| ID trong backup v1 không phải UUID            | Tạo UUID cloud và giữ ID gốc trong `source_local_id`; lưu mapping để import lại không trùng                                                      |
| Gửi lặp do double-click hoặc timeout          | Dùng lại operation/session ID; kiểm tra server trước retry khi kết quả chưa rõ, không tạo ID mới mỗi lần                                         |
| Lỗi giữa chừng khi import                     | Báo số bản ghi đã lưu/thất bại; cho tiếp tục bằng ID/mapping cũ. Không xóa local khi mới gửi request                                             |
| Mất mạng khi đang dùng cloud                  | Giữ draft và báo chưa lưu; không âm thầm chuyển write sang local. Tự động offline queue ngoài phạm vi đợt đầu                                    |
| Hai thiết bị cùng sửa một session             | Kiểm tra phiên bản qua `updated_at`; báo conflict và cho tải bản mới trước khi ghi đè                                                            |
| Tải dashboard ở thiết bị khác                 | Lấy đủ các trang lịch sử; tính metrics từ cùng một nguồn. Trước mắt refetch khi vào trang, quay lại tab hoặc bấm tải lại; Realtime chưa bắt buộc |
| Export/import/reset                           | Ghi rõ phạm vi local/cloud; reset local không xóa cloud. Xóa dữ liệu cloud cần luồng riêng có xác nhận và chỉ ảnh hưởng tài khoản hiện tại       |
| Quay về local sau lỗi triển khai              | Dùng backup đã xuất và lựa chọn chuyển chế độ rõ ràng; không merge local/cloud hoặc xóa dữ liệu tự động                                          |

Topic progress, notes, resources và projects local phải có nhãn phạm vi rõ ràng khi đã đăng nhập. Khi tách workspace theo identity, giữ nguyên dữ liệu guest cũ và chỉ sao chép sang workspace tài khoản khi người dùng xác nhận; không tự gửi những nhóm dữ liệu này lên Supabase.

## Kiểm thử và điều kiện hoàn thành

| Nhóm      | Các ca bắt buộc                                                                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| UI/UX     | List/graph, tìm/lọc, form, modal, empty/loading/error, light/dark nếu bàn giao hai theme, keyboard focus, mobile, zoom và nội dung dài                       |
| Auth/RLS  | Hai user A/B và người chưa đăng nhập; thử SELECT/INSERT/UPDATE/DELETE chéo user bằng SDK/Data API, không chỉ kiểm tra nút trên giao diện                     |
| CRUD thật | Tạo/sửa/xóa session, refresh trang, đăng nhập trên browser context thứ hai và kiểm tra dữ liệu được lưu thật                                                 |
| Migration | Backup v1, dữ liệu trống, ID không phải UUID, import lặp, lỗi một phần, retry, xác nhận tài khoản đích và khôi phục local                                    |
| Sync      | Mất mạng, timeout sau khi server đã lưu, nhấn lưu lặp, đổi tài khoản khi request đang chạy, phiên hết hạn và xung đột hai thiết bị                           |
| Metrics   | Midnight, timezone/DST, sửa/xóa session làm thay đổi đúng heatmap/streak/tổng phút; lịch sử nhiều trang không bị thiếu hoặc cộng đôi                         |
| Hồi quy   | Notes/projects/progress local còn nguyên; session không tự hoàn thành topic; backup/reset đúng phạm vi; các test MVP được giữ hoặc cập nhật theo hành vi mới |
| Công cụ   | Format, lint, typecheck, unit/integration tests, production build, E2E và axe; ghi kết quả thực tế, không ghi pass trước khi chạy                            |

Database tests chạy với Supabase local hoặc project test tách biệt. Test double có thể hỗ trợ unit tests cho lỗi request, nhưng không thay thế kiểm tra persistence và RLS trên database thật. Không dùng dữ liệu học cá nhân trong test tự động. Chỉ coi hoàn tất khi có kiểm thử Auth/RLS, migration và CRUD thật; chưa có môi trường thì ghi rõ phần chưa kiểm chứng.

## Những gì cần chuẩn bị khi bắt đầu tích hợp

| Đầu vào                                               | Cách chuẩn bị                                                                                  | Khi cần                             |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- |
| Lựa chọn giao diện                                    | Xem và chọn bản preview; quyết định theme cho ban ngày/buổi tối                                | UI1                                 |
| Lựa chọn telemetry của Impeccable nếu công cụ yêu cầu | Chọn chia sẻ hoặc từ chối; không tự chọn thay người dùng                                       | Trước bước chọn mẫu bằng công cụ đó |
| Supabase development project hoặc Supabase local      | Dùng project riêng cho development; không tự nâng gói trả phí                                  | DB1                                 |
| Project URL và publishable key                        | Cấu hình trên máy trong `.env`; repository chỉ có `.env.example` với placeholder               | DB2                                 |
| Auth và redirect URLs                                 | Chọn email OTP/link hoặc phương án được người dùng xác nhận; cấu hình callback local tương ứng | DB2                                 |
| Backup dữ liệu hiện có                                | Export JSON trước migration; giữ bản nguồn cho đến khi kiểm tra xong                           | P0 và DB4                           |

Không cần gửi secret key, service-role key, mật khẩu database hoặc nội dung backup cá nhân vào chat để lập kế hoạch này.

## Bắt đầu thực hiện và ghi nhận thay đổi

1. Làm P0 và UI1 trước, sau đó từng hàng theo dependencies; mỗi mốc cập nhật [PROGRESS.md](../progress/PROGRESS.md).
2. Ghi quyết định giao diện và Supabase vào `docs/architecture/`; tài liệu cũ mô tả MVP được giữ như baseline, không sửa thành mô tả chức năng chưa triển khai.
3. Khi người dùng yêu cầu push, chia commit theo phần thực tế hoàn thành: design tokens/layout, từng luồng học, database schema/RLS, Auth, CRUD, migration và kiểm thử. Dùng nhánh mặc định `learning/ai-engineer-roadmap` nếu không được chỉ định nhánh khác.
4. Chỉ tạo PR hoặc merge khi người dùng yêu cầu. Việc ghi bảng kế hoạch không tự tạo Supabase project, cài SDK, chạy SQL hoặc thay đổi dữ liệu học.
