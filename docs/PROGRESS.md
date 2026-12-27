# Tiến độ

Ký hiệu: ✅ xong · 🟡 một phần (còn mục "Chưa đo") · ⬜ chưa làm

| Thứ tự | Việc | Inspect | Thiết kế | Code | So sánh |
|---|---|---|---|---|---|
| 0 | Khởi tạo Next.js + shadcn/ui, config, tokens, ảnh thay thế, lấy nội dung chữ | — | — | ✅ | — |
| 1a | Header, menu, footer, nút nổi | ✅ | ✅ | ✅ | ✅ |
| 1b | Tiêu đề section, thẻ slider, slider | ✅ | ✅ | ✅ | ✅ |
| 1c | Thẻ lưới, sidebar | ✅ | ✅ | ✅ | ✅ |
| 2 | Trang chủ | ✅ | ✅ | ✅ | ✅ |
| 3 | Danh mục, `/san-pham/`, tìm kiếm | ✅ | ✅ | ✅ | ✅ |
| 4 | Chi tiết sản phẩm | ✅ | ✅ | ✅ | ✅ |
| 5 | Danh sách bài + bài viết | 🟡 | 🟡 | ⬜ | ⬜ |
| 6 | Liên hệ, giỏ hàng | 🟡 | 🟡 | ⬜ | ⬜ |

## Việc tiếp theo
1. Đo mục "Chưa đo" của `design/bai-viet-va-trang-phu.md`.
2. Làm danh sách bài và trang bài viết / trang tĩnh (5).

## Sai lệch còn lại
- Menu: bản clone rộng đủ 260; ảnh web gốc chụp bằng WebKit máy tính chỉ thấy 255 (thanh cuộn).
- Chưa thử trên iPhone thật.
- Link tới các trang chưa làm đang báo 404.
- Chi tiết sản phẩm: "Sản phẩm tương tự" lấy 8 cây kế tiếp cùng danh mục (web gốc chọn ngẫu nhiên); lightbox làm gần giống; mới so sánh với mẫu `cay-sala`.

## Nhật ký
- 2026-12-23: khảo sát web gốc, lập tài liệu. Chưa có mã nguồn.
- 2026-12-23: đổi stack sang Next.js + shadcn/ui; chữ clone y hệt.
- 2026-12-23: xong khung dự án, `content/` (104 sản phẩm, 201 bài, 13 trang), header/menu/footer/nút nổi.
- 2026-12-23: xong trang chủ. Dữ liệu chữ ở `content/home.json` (không do `fetch-content` sinh ra).
- 2026-12-23: xong danh mục, sản phẩm, tìm kiếm, sidebar.
- 2026-12-24: xong chi tiết sản phẩm. Sửa thêm thứ tự danh mục ở sidebar và canh lề footer (mũi ▸, dòng bản quyền).
- 2026-12-26: thêm ảnh thật cho 104 cây (416 ảnh, 4 ảnh/cây) ở `public/images/cay/<slug>/`, tải bằng `npm run fetch-images`. Banner, bài viết, dự án, đối tác vẫn dùng ảnh thay thế.
- 2026-12-26: logo mới VUONCAYTHUDO.VN ở header, footer, favicon. Chữ trong nội dung web vẫn là "Vườn Cây Hà Nội".
- 2026-12-26: đổi tên thương hiệu thành Vườn Cây Thủ Đô; số liên hệ 0976391019 (Liên Hệ + số ở thẻ/sidebar/chi tiết, footer, nút nổi); email binhbg14@gmail.com; footer chỉ còn 1 địa chỉ. Nút nổi: tree_logo.png + icon điện thoại (Gọi) và chữ Zalo (Nhắn Zalo). Chữ trong content/ (bài viết, mô tả) vẫn là "Vườn Cây Hà Nội".
- 2026-12-27: làm SEO theo `docs/SEO.md` (title, description, canonical, sitemap, robots, JSON-LD, thay thương hiệu trong nội dung). Đổi chữ h1 trang chủ. Việc còn lại ở mục 6 của file đó.
- 2026-12-27: trang chưa làm chuyển hướng tạm về trang chủ (vercel.json); dựng trang mới phải loại khỏi quy tắc.
