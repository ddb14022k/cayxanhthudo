# Quy trình làm việc

Làm **từng loại trang một**, theo thứ tự trong `PROGRESS.md`. Mỗi trang đi đủ 4 bước.

```
1. Inspect  →  2. Thiết kế  →  3. Code  →  4. So sánh
                     ↑                          │
                     └──── còn lệch ────────────┘
```

## Bước 1. Inspect web gốc

1. `browser_resize` 393×659, mở trang.
2. Cuộn hết trang (ảnh tải trễ), quay lên đầu.
3. Chụp toàn trang → `docs/reference/<trang>-393-full.jpg`.
4. Đo: `browser_evaluate` với nội dung `docs/tools/measure.js`, lưu vào `docs/reference/measure/<trang>.txt`.
5. Thử tương tác: menu, slider (vuốt, mũi tên, chấm, tự chạy), cuộn (header dính, nút lên đầu), accordion, select.
   Với slider, đọc thuộc tính `data-flickity-options`.
6. Đo lại ở 375 và 430 những gì co giãn.

Đã có ảnh và số đo từ ngày 2026-12-23. Chỉ đo lại phần còn thiếu, hoặc khi web gốc đã đổi.

## Bước 2. Viết thiết kế vào `docs/design/`

Mỗi file trang gồm:
- URL mẫu và ảnh tham chiếu
- Các khối theo thứ tự từ trên xuống
- Với mỗi khối: kích thước, khoảng cách, font, màu, hành vi
- Dữ liệu cần có
- Mục **Chưa đo**: những gì còn thiếu

Phần dùng chung ghi ở `00-chung.md`, file trang chỉ tham chiếu, không chép lại.
Đo xong mục nào trong "Chưa đo" thì ghi giá trị vào đúng khối trong file thiết kế (kích thước, màu, thời gian hiệu ứng, cách đo nếu không hiển nhiên) rồi xóa khỏi "Chưa đo". Đo ra khác với số đã ghi thì sửa số cũ.
Không còn mục "Chưa đo" ảnh hưởng tới trang thì mới sang bước 3.

## Bước 3. Code

- Tạo component theo đúng khối trong file thiết kế.
- Ưu tiên component shadcn/ui; icon lấy từ lucide-react, không tự vẽ.
- Màu dùng token trong `globals.css`, không viết rải rác.
- Chữ lấy y hệt web gốc.
- Chạy `npm run build` không lỗi trước khi sang bước 4.

## Bước 4. So sánh

1. Chạy dev server, mở trang clone cùng viewport 393×659.
2. Chụp toàn trang → `docs/reference/compare/<trang>-clone.jpg`.
3. Chạy `measure.js` trên bản clone.
4. So theo thứ tự: chiều cao toàn trang → vị trí và kích thước từng khối từ trên xuống → font, màu → chi tiết (bo góc, bóng, viền) → hành vi.
5. Đặt ảnh gốc và ảnh clone cạnh nhau, xem bằng mắt.

**Ngưỡng đạt:** vị trí và kích thước lệch ≤ 2px; cỡ chữ, màu khớp chính xác; hành vi giống.
Khác biệt do thay ảnh, icon thì bỏ qua.

## Khi thấy sai lệch

1. **Tìm khối lệch đầu tiên từ trên xuống.** Lệch phía dưới thường do nó đẩy xuống.
2. **Inspect đúng phần tử đó ở cả hai bên** (computed style của nó và của thẻ cha), không sửa theo cảm giác.
3. **Xác định nguyên nhân:**

| Nguyên nhân | Sửa ở đâu |
|---|---|
| File thiết kế ghi sai hoặc thiếu | Sửa file thiết kế trước, rồi sửa code |
| File thiết kế đúng, code sai | Sửa code |
| Web gốc đã đổi | Inspect lại, cập nhật thiết kế |
| Khác nhau do ảnh, icon thay thế | Kiểm tra khung ảnh đúng tỉ lệ; nếu đúng thì bỏ qua |
| Lỗi nằm ở phần dùng chung | Sửa component chung, so lại các trang đã xong |

4. Đo lại. Sau 3 lần sửa vẫn lệch thì ghi vào `PROGRESS.md` mục "Sai lệch còn lại" và hỏi người dùng.

## Khi người dùng báo "chỗ này không giống"

Hỏi hoặc xác định: trang nào, khối nào, máy gì. Chụp lại cả hai bên rồi làm theo mục trên.
Giả lập WebKit không hoàn toàn bằng Safari trên iPhone thật, nên lỗi chỉ thấy trên máy thật cần ảnh chụp từ máy đó.

## Bắt đầu một phiên mới

Đọc `PROGRESS.md` → `00-chung.md` → file thiết kế của trang đang làm.
