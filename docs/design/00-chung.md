# Phần dùng chung

Đo ở 393×659. Đơn vị px. Số đo thô: `docs/reference/measure/`.

## Token

| Tên | Giá trị | Dùng ở |
|---|---|---|
| `--green` | rgb(56,157,78) | nút, tròn menu, giỏ, footer, viền sidebar, phân trang |
| `--green-bright` | rgb(11,162,69) | thanh tìm kiếm, menu trượt, mũi tên slider |
| `--green-dark` | rgb(43,119,59) | khối liên hệ trong footer |
| `--price` | rgb(197,17,0) | "Liên Hệ" |
| `--link` | rgb(30,115,190) | link trong bài |
| `--gray-bg` | rgb(244,244,244) | nền section danh mục |
| `--breadcrumb-bg` | rgb(245,245,245) sản phẩm; (242,242,242) bài/trang | breadcrumb |
| `--mint` | rgb(225,249,222) | khối mô tả ngắn sản phẩm |
| `--hotline-red` | rgb(237,28,36) | nền khai báo của nút nổi (ảnh đè lên thành xanh) |

Font Roboto. Body 16/25.6, màu đen. Lề trang 15. Đoạn văn cách dưới 20.8.
Breakpoint của theme gốc: 550 và 850.

## Header (cao 126)

- **Hàng logo** cao 70, lề 15.
  - Nút menu: tròn 34×33, x=17 y=19, nền `--green`, icon 3 gạch trắng.
  - Logo giữa: khung 254×70 (375 → 242×67; 430 → 254×70). Bản clone đặt `icon.png` kiểu `contain` trong khung.
  - Giỏ: 33×33, x=343 y=19, nền `--green`, bo 5.
- **Thanh tìm kiếm** y=70, cao 56, nền `--green-bright`.
  - Form 363×46 tại x=15 y=75, viền 2 `--green-bright`, bo 5; lòng trắng bo 3.
  - Input 293×40, cỡ 13.19, chữ rgb(51,51,51), padding ngang 9.9, placeholder "Bạn muốn tìm gì...".
  - Nút 58×34, nền `--green-bright`, bo phải 5.
- **Khi cuộn quá ~103px:** header dính (fixed), chỉ còn hàng logo cao 70 nền trắng, bóng `0 0 5px 2px #ccc`, thanh tìm kiếm ẩn, hiện bằng trượt xuống `translateY(-100% → 0)` 0.6s. Ảnh: `home-393-scrolled.jpg`.

## Menu trượt (ảnh `menu-open-393.jpg`, `menu-sub-393.jpg`)

Trượt từ trái, panel rộng 260 (vùng nội dung 255), bóng `0 0 10px rgba(0,0,0,.5)`, transform 0.2s. Lớp phủ rgb(11,11,11) opacity 0.6, fade 0.25s. Nút × trắng 40px tại x=348 y=0, ngoài panel.

Từ trên xuống (đệm trên 30):
1. Khối tìm kiếm cao 74 (padding 20): input 157×33 (13.19px, chữ #333), nút 58×34 nền `--green` icon kính lúp.
2. Dải "☰ Danh mục sản phẩm": y=103, cao 46, nền `--green-dark`, 16/600 trắng, padding 10 20.
3. 5 danh mục: cao 53, 14/400 trắng, padding trái 15, kẻ trên 1px rgb(236,236,236) (từ mục thứ 2).
4. "Xem thêm ...": cao 39, 16/400, padding 6 0 6 20.
5. Dải "MENU CHÍNH": cao 46, nền `--green-dark`, 16/600, padding 10 20.
6. Mục chính: cao 53, 14/700 trắng, padding 15 0 15 15, kẻ trên 1px rgb(236,236,236).
   Có menu con: nút ˅ 45×39 tại x=210, icon đen; mở ra đổi thành ˄, không đẩy trang.
   Mục con: cao 33, 14/400, padding 5 0 5 20, có tiền tố "- ", cũng có kẻ trên.

Cây menu: Trang chủ · Giới Thiệu (Về Chúng Tôi, Tầm Nhìn Sứ Mệnh) · Sản phẩm · Báo Giá · Dịch Vụ (5 mục: Chăm Sóc Cây Cảnh, Thiết Kế Sân Vườn, Trồng Cây Xanh, Di Dời Cây Xanh, Thu Mua Cây Xanh) · Tin tức (Tư Vấn → Chuyên Môn, Hỏi Đáp) · Dự án · Liên hệ.

## Tiêu đề section

h2 26/700/33.8, IN HOA, giữa, padding-bottom 15, khối cao 49, cách dưới 30.
Dưới chữ là hoa văn xanh nhạt (ảnh nền rộng 245, giữa đáy) → thay bằng `icon.png` nhỏ giữa hai đường kẻ mảnh.

## Thẻ sản phẩm

Hai cột. Cột rộng 196.5 (padding 0 9.8 19.6), ô 177.
- Ảnh vuông.
- Tên: khung 13.6/21.76, **chữ link bên trong 16px/20.8**, giữa, lề ngang 10. 2 dòng cao 43; tên dài 3 dòng cao 64 và các thẻ cùng slider cao theo.
  (Bài học: đo cả phần tử con chứa chữ, không chỉ khung ngoài.)
- "Liên Hệ" 17/700, `--price`.
- **Kiểu slider (trang chủ):** ô 177×278, nền trắng, bóng `0 1px 3px -2px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.24)`, không padding.
- **Kiểu lưới (danh mục, liên quan):** khung trắng padding 10, ảnh ~142 (danh mục) hoặc 152 (liên quan), bóng `0 1px 3px -2px rgba(0,0,0,.12), 0 1px 2px rgba(0,0,0,.24)`.

## Slider chung

Vòng lặp vô hạn, vuốt được (ngưỡng 5–10), căn trái, mỗi lần 1 thẻ.
Mũi tên: ô 20×40 nền `--green-bright`, bóng `1px 2px 4px rgba(0,0,0,.4)`, sát hai mép (x=8 và x=365), mũi tên trắng.

## Nút nổi (mọi trang, z-index trên cùng)

- Gọi (`tel:`) và Zalo (`zalo.me/`, tab mới): khung 45×45, x=15 và x=70, cách đáy 10. Hình tròn viền trắng 2, bóng `0 0 5px #888`.
- Hiệu ứng `tada` 1s lặp vô hạn: 0% scale 1; 10–20% scale .9 xoay -3°; 30,50,70,90% scale 1.1 xoay 3°; 40,60,80% scale 1.1 xoay -3°; 100% scale 1. (Vì vậy số đo lúc chụp dao động 45–51.)
- Lên đầu trang: tròn 36, `--green`, viền trắng 2, x≈335 y≈614, hiện khi cuộn ≥ ~660px (hơn một màn hình).

## Footer (nền `--green`, chữ 15/24 rgb(241,241,241))

1. Khối liên hệ nền `--green-dark`, padding 15: logo 290×80, tên cửa hàng, địa chỉ (icon ghim), điện thoại, email.
2. "Về chúng tôi": Giới Thiệu, Tầm Nhìn Sứ Mệnh, Liên hệ.
3. "Chính sách hỗ trợ": 4 mục chính sách.
4. "Fanpage Facebook": ảnh 300×176.
Tiêu đề khối 20/700 trắng, IN HOA. Mỗi khối padding 25 15 0. Mục có ▸ và kẻ ngăn.
5. Dải bản quyền đen, 12/19.2, padding 10, cao 58, chữ canh trái.

Chi tiết: khối liên hệ cao 350; mục địa chỉ 15/24 rgb(241,241,241), padding trái 20, không kẻ, mỗi mục cao 24 hoặc 48. Link menu footer trắng 15/24, padding 6 0 (cao 36), kẻ trên 1px rgba(255,255,255,.08) từ mục thứ 2, mũi ▸ ở x=15, chữ bắt đầu x=28. Tiêu đề khối cao 32, cách dưới 15.

## Sidebar (nằm dưới nội dung trên mọi trang con)

Lề 15, mỗi widget cách dưới 24. Tiêu đề cao 40, gạch dưới 2 `--green`, cách dưới 9: nhãn nền `--green` padding 10 15 cao 38, 15/700/24 trắng IN HOA, đuôi vát chéo rộng ~25.
1. **Danh mục sản phẩm** (7 mục, thứ tự: Công Trình, Ngoại Thất, Nội Thất, Quý Hiếm, **Bóng Mát, Ăn Quả**, Phong Thủy; khác trang chủ): khung viền 1 `--green`, cao 264; mỗi dòng 37.5, 14/22.4, padding 7 15 7 25, kẻ đứt dưới 1px #ccc; icon tròn › 12px.
2. **Hỗ trợ trực tuyến** cao 239 (kể từ dưới tiêu đề), nền `--gray-bg`: ảnh người trực (270×128, giữa, trên cùng; khối padding-top 135), "HOTLINE" 16/700 giữa (cao 26) trên đường kẻ, viên 290×38 `--green` bo 20 (lề ngang 36, lề dưới -20) icon tròn trắng bên trái + số, khối email nền `--green` padding-top 10, 17/50 trắng.
3. **Tin mới**: khung viền 1 `--green`, padding 0 5; 5 dòng cao 65 (padding 10 0), kẻ ngăn; ảnh 45×45 cách phải 15; tiêu đề 14/22.4.
4. **Sản phẩm mới**: khung viền 1 `--green` bo góc trên phải và dưới trái 20, padding 0 10; 5 dòng cao 80 (padding 10 0 5 75), kẻ ngăn; ảnh 60×60 cách trái 0; tên 14/18.6, giá 16/700 `--price`.

Thứ tự dữ liệu: Tin mới = bài mới nhất; Sản phẩm mới = 5 cây đầu `products.json`.
