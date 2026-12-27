# Chi tiết sản phẩm `/san-pham/<slug>/`

Mẫu: `/san-pham/cay-sala/` · Ảnh: `product-393-full.jpg`, `lightbox-393.jpg` · Số đo: `measure/product.txt` (đo bổ sung 2026-12-23)
Phần chung: `00-chung.md`.

1. **Breadcrumb** y=126, cao 59, nền rgb(245,245,245), không lề dưới: Trang chủ › Sản phẩm › danh mục đầu tiên của cây.
2. **Ảnh chính** 363×363 tại x=15 y=200. Vuốt được, vòng lặp, không tự chạy, mũi tên ẩn trên mobile.
3. **Thumbnail** y=578, cao 71: cách ảnh 15, dải lề 5 (383), 4 ô ~96 mỗi hàng, ảnh 74 (cắt còn 71). Ô đang chọn viền 1 rgba(0,0,0,.2), ô khác mờ 50%. Mũi tên 20×20 #111 tại x=360. Bấm thumbnail đổi ảnh chính. Không vòng lặp.
4. **h1** y=679, 20/700/26, sát mép (x=0, rộng 393), cách dưới 12.
5. **Giá** "Liên Hệ" 24/700/24 `--price`, lề 12 trên dưới, x=0.
6. **Mô tả ngắn** x=0 rộng 393: nền `--mint`, bo 8, padding 10, cách dưới 30. h3 20/700/32 cách dưới 10. Mỗi dòng: padding-bottom 5, cách 5, canh đều, chữ đậm, icon tròn rgb(226,32,40) 16px cách chữ 8.
7. **Nút** "GỌI NGAY: {phone}" 249×39 tại x=0, `--green`, bo tròn, 15.5/700 IN HOA, icon điện thoại, padding ngang 18.6, cách dưới 15.5. Link `tel:`.
8. **Chia sẻ:** nền rgb(232,232,232) cao 50, padding 10, cách dưới 30. "Chia sẻ" đậm, 4 tròn 30 tại x=84,117,149,181: Facebook rgb(58,88,157), Twitter rgb(36,120,186), Pinterest rgb(203,35,32), LinkedIn rgb(0,114,183).
9. **Tab** "CHI TIẾT SẢN PHẨM" 25/700/40, giãn 0.5, rgb(226,32,40); khối cao 42, kẻ đứt 2 #ccc. Nội dung padding-top 15, lề 15.
10. **Sản phẩm tương tự:** h3 "SẢN PHẨM TƯƠNG TỰ" 25/700/30, giãn 1.25, padding-bottom 10, kẻ đứt 2 #ccc, cách dưới 20. Slider thẻ lưới (dải 383 tại x=5, 2 thẻ, cao 274, ảnh 152), 8 cây, vòng lặp. Mũi tên 20×20 #111.
11. **Sidebar**, sau lề 20.

## Ảnh phóng to (bấm ảnh chính)
Nền đen mờ, "1 / 6" góc trên trái, nút phóng to và đóng góc trên phải, ảnh rộng toàn màn giữa màn hình, mũi tên hai bên, tên cây ở đáy. Vuốt để đổi ảnh. Nút Gọi/Zalo vẫn nổi trên.

## Dữ liệu
`content/products.json`: tên, danh mục, `imageCount` (1–8), mô tả ngắn, mô tả. Sản phẩm tương tự: 8 cây kế tiếp cùng danh mục đầu tiên (web gốc chọn ngẫu nhiên).

## Chưa đo
- Không còn mục ảnh hưởng tới code.
