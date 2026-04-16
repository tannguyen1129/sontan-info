# Deploy sontan.info với Next.js SSR + Docker

## 1) Chuẩn bị DNS
- Tạo bản ghi `A` cho `sontan.info` trỏ về IP VPS.
- Chờ DNS propagate (thường vài phút đến vài giờ).

## 2) Mở firewall
- Mở cổng `80/tcp` và `443/tcp` trên VPS/cloud firewall.

## 3) Chuẩn bị SSL cho Nginx
- Đặt cert và key vào thư mục `ssl/` trong project:
  - `ssl/sontan.info.crt`
  - `ssl/sontan.info.key`

## 4) Build và chạy
Chạy tại thư mục project:

```bash
docker compose up -d --build
```

Kiến trúc sau khi chạy:
- `profile-app`: Next.js server ở port nội bộ `3000`
- `profile-web`: Nginx reverse proxy, terminate SSL ở `80/443`

## 5) Kiểm tra
```bash
docker compose ps
docker compose logs -f profile-app
docker compose logs -f profile-web
```

## 6) Cập nhật bản mới
```bash
git pull
docker compose up -d --build
```

## Ghi chú
- Nếu máy đang có service khác dùng cổng `80/443` (Nginx/Apache/Caddy khác), cần dừng service đó trước.
- Khi cert hết hạn, thay file trong `ssl/` rồi chạy lại `docker compose up -d`.
- Nếu chạy không qua Docker, dùng `npm install`, `npm run build`, rồi `npm run start`.
- Nếu đặt sau Nginx/Caddy thủ công, reverse proxy tới `127.0.0.1:3000`.
