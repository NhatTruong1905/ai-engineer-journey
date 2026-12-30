# Kiểm tra chất lượng

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

E2E tự mở production server trên port 3100, chạy Chromium desktop và mobile emulation. Cần build trước E2E và để trống port này. Trên Linux CI dùng `npx playwright install --with-deps chromium`. Kết quả ở `playwright-report/`, traces/screenshots lỗi ở `test-results/`; xem bằng `npx playwright show-report`. Test tạo dữ liệu trong browser context riêng, không thay đổi dữ liệu học trong trình duyệt của bạn.

Unit tests kiểm tra curriculum coverage, tiến độ, timestamps, hai nhánh Stage 4, calendar/DST/timezone, schema và storage lỗi. E2E kiểm tra workflows CRUD, reload persistence, graph keyboard, import/export/reset, storage corruption/quota, responsive và axe accessibility. Xem kết quả đã chạy và giới hạn trong [báo cáo tiến độ](../progress/PROGRESS.md). CI chạy các bước trên cho push/PR, chưa xác nhận kết quả remote CI khi chưa push.
