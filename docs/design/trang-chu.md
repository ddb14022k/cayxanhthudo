# Trang chủ `/`

Ảnh: `docs/reference/home-393-full.jpg` · Số đo: `measure/home.txt` · Cao tổng ≈ 7670–7737.
Header, footer, nút nổi, tiêu đề, thẻ sản phẩm: xem `00-chung.md`. Trang chủ **không** có sidebar.

| # | Khối | Cao | Nền | Padding section |
|---|---|---|---|---|
| 1 | Banner slider | 167 | trắng | 0 |
| 2 | Danh mục sản phẩm | 910 | gray-bg | 30 0 15 |
| 3–6 | 4 slider sản phẩm (Công Trình, Ngoại Thất, Nội Thất, Quý Hiếm) | 452 / 452 / 452 / 473 | xen kẽ trắng và xám | 30 0 0 |
| 7 | Giới thiệu công ty | 1108 | rgba(11,162,69,.8) | 50 0 30 |
| 8 | Cam kết | 584 | xám | 50 0 20 |
| 9 | Các dự án | 331 | trắng | 30 0 20 |
| 10 | Cảm nhận khách hàng | 1221 | xám | 50 0 20 |
| 11 | Đối tác – khách hàng | 264 | trắng | 40 0 |
| 12 | Dòng h1 khẩu hiệu | 58 | trắng | h1 22.4/700/29.1, giữa, chữ xanh |

## 1. Banner
3 slide ảnh 870×400, hiển thị 363×167, lề 15. Hiệu ứng **mờ dần (fade)**, tự chạy 6000ms, vòng lặp, vuốt được.
Chấm 12×12, viền trắng 3, chấm chọn đặc trắng, cách nhau 10, đè lên đáy ảnh (y=263).

## 2. Danh mục
Lưới 2 cột, 7 ô vuông 177 (375 → 168; 430 → 195), khoảng cách ~20.
Ảnh phủ `linear-gradient(to top, rgb(50,50,50) 0%, rgba(50,50,50,0) 33%)`. Tên 14/700/18.2 trắng IN HOA, giữa; dưới là "N SẢN PHẨM" 9.5 màu rgb(241,241,241).
Số lượng: Công Trình 52, Ngoại Thất 87, Nội Thất 14, Quý Hiếm 9, Ăn Quả 28, Bóng Mát 20, Phong Thủy 11.
Thứ tự: theo danh sách trên.

## 3–6. Slider sản phẩm
Tiêu đề, slider 2 thẻ (không tự chạy, không chấm, có mũi tên), nút "Xem thêm ›" giữa:
107×33, `--green`, 12.8/700 trắng, padding ngang 15.4, không bo.
Sản phẩm: Công Trình 6, các mục khác xem ảnh tham chiếu và danh sách link.

## 7. Giới thiệu
- Tiêu đề 22/600/28.6 trắng IN HOA, căn trái, lề 15.
- Hai đoạn 16/25.6 trắng, **canh đều**. "Công Ty Vườn Cây Hà Nội" đầu đoạn màu đỏ rgb(255,0,0); tên cây in đậm.
- Nút "Xem chi tiết ›" 143×39, `--green`, bo 5, 15.5/700, giữa, cách trên 15.
- Ảnh 363 rộng (~245 cao), viền trắng bo ~8.

## 8. Cam kết
Tiêu đề, một dòng phụ giữa, rồi 4 hàng icon trái (tròn 60) + chữ (padding-left 15), mỗi hàng ~75, cách 10.
Tên 15/700, mô tả 15/24.
1. Giao hàng trên toàn quốc / Tất cả giá trị của đơn hàng.
2. Đổi trả miễn phí / Trong vòng 7 ngày
3. Hotline: {phone} / Hỗ trợ 24/7
4. Thanh toán / Bảo mật thanh toán

## 9. Các dự án
Slider 2 thẻ, lề ngoài 15, thẻ 152 rộng (cột 182), ảnh 152×102, tiêu đề 13.6/17.7 giữa, cắt ở 2 dòng (cao 42), khung trắng bóng nhẹ. 6 dự án. Mũi tên như slider chung.

## 10. Cảm nhận khách hàng
Slider theo nhóm: trên mobile mỗi trang xếp **3 đánh giá theo chiều dọc**, 2 chấm ở đáy, tự chạy 6000ms, không mũi tên.
Mỗi đánh giá: avatar tròn 80, 5 sao xanh (81×16), lời nghiêng giữa, "**Tên** / Nơi ở" giữa.

## 11. Đối tác
Tiêu đề, dòng phụ giữa, slider logo 2 cái mỗi lượt (ô 196.5×70), **tự chạy 2000ms**, có mũi tên.

## Số đo bổ sung (đo 2026-12-23)

Dữ liệu chữ của trang chủ: `content/home.json`.

- Nền: section chẵn tính từ 0 (Danh mục, Ngoại Thất, Quý Hiếm, Cam kết, Cảm nhận) rgb(244,244,244); còn lại trắng.
- Tiêu đề: khối h2 cách dưới 30 (Danh mục, slider, Dự án, Cảm nhận); Cam kết và Đối tác cách dưới 10 rồi tới dòng phụ giữa.
- Giãn chữ: tên danh mục 0.7px, "N sản phẩm" 0.48px, h5 cam kết 0.75px, nút 0.38px.
- Ô danh mục: khối chữ padding 9.5 20.4 19, ảnh kiểu fill.
- Slider sản phẩm: cột 196.5×298, ô 278 (ảnh 177 + chữ: padding 9.5 10 19, tên lề 1.36, hàng giá 27). Các thẻ trong một slider cao bằng nhau. Mũi tên top 127. Nút "Xem thêm" lề dưới 12.8.
- Giới thiệu: sau 2 đoạn có khoảng trống 41 rồi nút. Ảnh 353×235 + viền trắng 5, bo 10.
- Cam kết: h2 2 dòng; dòng phụ 16/25.6, cách dưới 31; mỗi hàng cao 75, cách 10.
- Dự án: hàng x=15 rộng 363, cột 181.5 (padding 0 15 30), thẻ 152×172 cắt phần thừa, ảnh 102, tiêu đề 13.6/17.7 trong khung cao 42 (cắt phần thừa). Mũi tên x=22.
- Cảm nhận: cột padding 0 15 30; avatar 80×83, cách dưới 16; sao xanh `--green` lề 8; lời 16/22.4 nghiêng; tên 16/700, padding trên 15. Chiều cao đổi theo trang slide. Lời của "Xuân Trường" có thêm 1 đoạn trống ở cuối (cao 43). Chấm viền 3 rgb(17,17,17), chấm chưa chọn opacity .4.
- Đối tác: dòng phụ cách dưới 30, logo 167×70.
- h1: chữ 20px/700 màu rgb(0,128,0), dòng 29.1, khối cách dưới 11.2.

Theo chiều rộng: ảnh Giới thiệu giữ tỉ lệ 363:245; ảnh thẻ Dự án 152:102, phần chữ cao cố định 70.

Chiều cao các khối (banner → h1) của web gốc để so:
- 393: 167 910 452 452 452 473 1108 584 331 1154 264 58
- 375: 159 874 443 443 443 464 1122 584 325 1154 290 58
- 430: 184 984 471 471 471 471 1081 524 343 1087 264 58

(Khối Cảm nhận đổi chiều cao theo trang slide đang hiện.)

## Chưa đo
- Hiệu ứng khi chạm ô danh mục.
