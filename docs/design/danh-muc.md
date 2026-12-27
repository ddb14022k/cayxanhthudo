# Danh mục `/danh-muc/<slug>/` (dùng cho cả `/san-pham/` và kết quả tìm kiếm)

Ảnh: `category-393-full.jpg`, `shop-393-full.jpg`, `search-393-full.jpg` · Số đo: `measure/category.txt` (đo bổ sung 2026-12-23)
Phần chung: `00-chung.md`.

1. **Breadcrumb** y=126, cao 57, nền rgb(245,245,245), padding 10 0; dòng chữ padding 5 15, 14/16.8, chữ thường. "Trang chủ", mũi ›, tên (bắt đầu x=110). Cách dưới 20.
2. **Khối tiêu đề** y=202 → 353 (cao 151): h1 28.8/700/37.4 IN HOA giữa tại y=207; kẻ đứt tại y≈255; select tại y=287.
3. **Select** 363×39, viền 1 #ddd, 15.52px, chữ #333, padding trái 11.6. Lựa chọn (giá trị: nhãn):
   popularity: Thứ tự theo mức độ phổ biến · date: **Mới nhất** (mặc định) · price: Thứ tự theo giá: thấp đến cao · price-desc: Thứ tự theo giá: cao xuống thấp.
   Mọi sản phẩm đều "Liên Hệ" nên: popularity và price-desc trùng "Mới nhất"; price là thứ tự đảo ngược.
4. **Lưới** 2 cột, 15 sản phẩm/trang, lề 15. Cột 181.5×263 (padding 0 9.8 19.6). Khung trắng padding 10 có bóng.
   Ảnh vuông ~142; chữ padding-top 10; tên **13.6/17.68** (khác thẻ slider), khối cao 43 kể cả lề; "Liên Hệ" 17/700, hàng cao 27.
5. **Phân trang** y=2464 (dưới lưới 5), giữa: tròn 34, viền 2, 14.96/700, cách 5.4. Hiện tại: nền và viền `--green`, chữ trắng. Còn lại viền đen. Có nút ‹ (từ trang 2) và › (trước trang cuối).
   URL: `/danh-muc/<slug>/page/<n>/`. Cây Xanh Công Trình: 52 cây, 4 trang.
6. **Mô tả danh mục** chỉ ở trang 1, margin 30 0: đoạn 16/25.6 cách 20.8, h2 22/700/28.6 cách 11, h3 20/700/32 cách 10, ảnh rộng 363.
7. **Sidebar** (xem `00-chung.md`), bắt đầu sau lề dưới 20 của cột nội dung.

## `/san-pham/`
Breadcrumb "Trang chủ › Sản phẩm", h1 "Sản phẩm", tất cả 104 sản phẩm, 7 trang, không có mô tả.

## Tìm kiếm `/san-pham/?s=<từ>`
Breadcrumb "Trang chủ › Bạn đã tìm <từ>", h1 `Kết quả tìm kiếm: “<từ>”`, không mô tả. Bản clone lọc theo tên, không phân biệt dấu.

## Chưa đo
- Không còn mục ảnh hưởng tới code.
