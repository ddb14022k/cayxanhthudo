# Clone giao diện mobile của vuoncayhanoi.com

Web tĩnh trưng bày cây cảnh. Khách xem sản phẩm rồi gọi điện hoặc nhắn Zalo. Không có backend, đặt hàng, đăng nhập hay thanh toán.
Web gốc: https://vuoncayhanoi.com/ (WordPress, theme Flatsome + WooCommerce)

Trao đổi với người dùng bằng tiếng Việt.
Stack: Next.js (xuất tĩnh) + React + shadcn/ui + Tailwind. Chi tiết: `docs/DECISIONS.md`.

## Luật

1. **Mobile là bắt buộc và phải giống web gốc.** Desktop không cần quan tâm.
2. Viewport chuẩn: **393×659** (iPhone 15, WebKit). Kiểm thêm chiều rộng 375 và 430.
3. Số đo, màu, font, hành vi lấy từ web gốc. Không ước lượng, không tự "cải tiến".
4. Đi đúng 4 bước trong `docs/WORKFLOW.md`. Chưa có file thiết kế cho trang thì chưa code trang đó.
5. Ảnh và icon dùng file có sẵn (bảng dưới). Không tải ảnh, icon, logo, CSS, JS của web gốc vào mã nguồn.
6. Chữ (nội dung, tên, liên hệ) clone y hệt web gốc. Thông tin liên hệ chỉ khai báo ở `src/config/site.ts` để sửa sau.
7. Đo được gì mới thì **cập nhật ngay vào `docs/design/`** trước khi code, và xóa mục đó khỏi "Chưa đo".
8. Xong việc thì cập nhật `docs/PROGRESS.md`.
9. Ngoại lệ của luật 3 và 6: web dùng tên, liên hệ riêng (Vườn Cây Thủ Đô). Đọc nội dung qua `src/lib/content.ts`; trang mới phải có metadata, canonical và vào sitemap (`docs/SEO.md`).

## Ảnh và icon thay thế

| Dùng cho | File gốc | Trong mã nguồn |
|---|---|---|
| Ảnh từng cây | ảnh tải từ Bing (`npm run fetch-images`), nguồn ghi ở `content/image-sources.json` | `public/images/cay/<slug>/`, mọi file trong thư mục đều hiện, không phải sửa code |
| Ảnh khác (banner, bài viết, avatar, đối tác) và cây chưa có ảnh | `caychay.jpg` | `public/placeholder.jpg` |
| Logo (header, footer) và favicon | logo riêng VUONCAYTHUDO.VN | `public/logo.svg`, `public/logo-light.svg`, `src/app/icon.png` |
| Mọi icon trang trí, nút Gọi/Zalo, icon cam kết | `tree_logo.png` | `public/tree-icon.png` |
| Icon thao tác (menu, tìm kiếm, giỏ, mũi tên, đóng...) | thư viện, **không tự vẽ** | `lucide-react` |

Ảnh thay thế luôn phải giữ đúng khung (tỉ lệ, kích thước) của ảnh gốc bằng `object-fit: cover`.
Đường dẫn ảnh khai báo một chỗ trong `src/config/images.ts`; ảnh cây đọc qua `src/lib/plant-images.ts` (chỉ phía server).

## File nằm ở đâu

| Nội dung | Vị trí |
|---|---|
| SEO: từ khoá, metadata, thay thương hiệu (đọc trước khi thêm trang) | `docs/SEO.md` |
| Quy trình làm việc và xử lý sai lệch | `docs/WORKFLOW.md` |
| Tech stack, quyết định, câu hỏi còn mở | `docs/DECISIONS.md` |
| Tiến độ từng trang | `docs/PROGRESS.md` |
| Thiết kế phần dùng chung (đọc trước tiên) | `docs/design/00-chung.md` |
| Thiết kế từng loại trang | `docs/design/*.md` |
| Ảnh chụp web gốc, số đo thô | `docs/reference/` (không commit) |
| Script đo giao diện | `docs/tools/measure.js` |
| Mã nguồn | `src/` |
| Chữ lấy từ web gốc | `content/*.json` (sinh bởi `scripts/fetch-content.mjs`, đừng sửa tay nếu còn chạy lại) |

Playwright MCP cấu hình trong `.mcp.json` (WebKit + iPhone 15).

## Lệnh

- `npm run dev` chạy thử · `npm run build` xuất ra `out/` · `npm run lint`
- `npm run fetch-content` lấy lại chữ từ web gốc (ghi đè `content/`)
- Next.js 16 khác bản cũ: đọc `AGENTS.md` trước khi viết code.
