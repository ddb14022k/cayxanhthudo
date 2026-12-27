# Quyết định kỹ thuật

## Tech stack (người dùng chọn React + shadcn/ui, 2026-12-23)

| Thành phần | Chọn | Ghi chú |
|---|---|---|
| Framework | **Next.js 16** (App Router) + **React 19**, TypeScript | `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`. Xuất HTML tĩnh, không cần server. |
| UI | **shadcn/ui** + **Tailwind CSS 4** | Có component thì dùng shadcn, rồi chỉnh class cho khớp số đo. |
| Icon | **lucide-react** (mặc định của shadcn) | Không tự vẽ icon. |
| Slider | shadcn **Carousel** (chạy trên Embla) + plugin autoplay, fade | |
| Font | Roboto 400, 700 qua `@fontsource/roboto` (`next/font/google` không tải được lúc build) | |
| Dữ liệu | File JSON/Markdown trong `content/` | Đọc lúc build, `generateStaticParams` cho trang chi tiết. |

Component shadcn dự kiến: `Sheet` (menu trượt), `Collapsible` (menu con), `Carousel`, `Button`, `Input`, `Select`, `Tabs`, `Breadcrumb`, `Pagination`, `Card`.

Giá trị mặc định của shadcn (bo góc, màu, cỡ chữ) khác web gốc: luôn đặt theo số đo, dùng token trong `globals.css` hoặc giá trị tùy ý như `text-[13.6px]`.

Node 22.20.0 trên máy đủ dùng.

## Cấu trúc mã nguồn dự kiến

```
src/
  app/          layout.tsx, page.tsx, globals.css,
                danh-muc/[slug]/, san-pham/, san-pham/[slug]/,
                tin-tuc/, [slug]/, lien-he/, gio-hang/
  components/   ui/ (shadcn) layout/ product/ sidebar/
  config/       site.ts (tên, điện thoại, Zalo, địa chỉ), images.ts, menu.ts
  lib/
content/        categories/ products/ posts/ pages/
public/         placeholder.jpg, icon.png
scripts/        lấy nội dung chữ từ web gốc
```

URL giữ giống web gốc.

## Đã quyết

- Chỉ làm mobile. Màn rộng hơn 549px: cột mobile tối đa 430px, căn giữa.
- **Chữ clone y hệt web gốc**, gồm tên cửa hàng, điện thoại, Zalo, email, địa chỉ, đánh giá khách hàng, bài viết, mô tả sản phẩm. Người dùng sẽ sửa sau.
- Lấy toàn bộ sản phẩm và bài viết (chỉ phần chữ), ảnh dùng file thay thế.
- Ảnh cây (từ 2026-12-26): mỗi cây một thư mục `public/images/cay/<slug>/`, tải 4 ảnh từ Bing (Google chặn truy cập tự động); ảnh còn lại dùng `caychay.jpg`. Icon trang trí: `tree_logo.png`. Icon thao tác: lucide-react.
- Trước khi đưa web lên công khai: ảnh tải về thuộc bản quyền của người khác, cần thay bằng ảnh của cửa hàng (nguồn từng ảnh ở `content/image-sources.json`).
- Không chép mã theme của web gốc; tự viết style theo số đo.
- Không gắn Google Analytics, Ads, Tag Manager của web gốc.
- Giỏ hàng: chỉ trang "giỏ trống".
- Tìm kiếm: lọc theo tên ở trình duyệt, giao diện như trang danh mục.

## Trước khi đưa lên mạng

Chữ đang là của web gốc. Phải thay tên cửa hàng, điện thoại, Zalo, email, địa chỉ, đánh giá khách hàng (hoặc được chủ web cho phép) trước khi công khai.
