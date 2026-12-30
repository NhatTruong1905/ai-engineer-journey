# Chạy local

Yêu cầu Node.js 24 LTS và npm (đã kiểm tra trên Node 24.21.0 / npm 11.19.0). Không cần API key, database hoặc tài khoản cloud.

```bash
npm ci
npm run dev
```

Mở [http://127.0.0.1:3000](http://127.0.0.1:3000). Nếu cổng bận: `npm run dev -- --port 3001`.

Chạy production local:

```bash
npm run build
npm start
```
