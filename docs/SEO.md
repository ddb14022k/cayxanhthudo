# Thiết kế SEO cho vuoncaythudo.vn

Cập nhật lần đầu: 2026-12-27. Sửa gì liên quan SEO thì cập nhật file này và thêm một dòng ở "Nhật ký".

## 1. Mục tiêu

Người tìm trên Google (quảng cáo và tự nhiên) vào đúng trang, thấy đúng thương hiệu và số điện thoại, rồi gọi hoặc nhắn Zalo.

Hai việc khác nhau:

- **Google Ads:** từ khoá vào trang nào là do cài đặt **Final URL** của từng nhóm quảng cáo (mục 3). Code chỉ ảnh hưởng Điểm chất lượng (nội dung khớp từ khoá, tốc độ, trải nghiệm mobile).
- **Tìm kiếm tự nhiên:** Google tự chọn trang. Code giúp Google hiểu trang, không bảo đảm thứ hạng.

## 2. Tên miền và URL

- Địa chỉ chuẩn: `https://www.vuoncaythudo.vn` (HTTPS). Tên miền gốc `vuoncaythudo.vn` chuyển 308 về `www`, cài ở Vercel → Settings → Domains. Đổi địa chỉ chuẩn thì sửa `site.url` trong `src/config/site.ts`.
- URL có dấu `/` cuối: `https://www.vuoncaythudo.vn/san-pham/cay-vu-sua/`.
- Khai báo ở `site.url` (`src/config/site.ts`). Canonical, sitemap, robots, Open Graph đều lấy từ đây, nên link `*.vercel.app` không bị tính là trang riêng.

## 3. Bản đồ từ khoá → trang

| Trang | Từ khoá chính | Ghi chú |
|---|---|---|
| `/` | mua cây xanh, mua cây công trình, mua cây bóng mát | |
| `/san-pham/cay-vu-sua/` | vú sữa, cây vú sữa, vu sua, mua cây vú sữa | |
| `/san-pham/cay-vu-sua-hoang-kim/` | vú sữa hoàng kim, vú sữa vàng Đài Loan | Tách khỏi trang trên |
| `/san-pham/<cây>/` | tên cây, "mua cây …", "giá cây …" | 104 trang, tự sinh |
| `/danh-muc/cay-xanh-cong-trinh/` | cây xanh công trình | |
| `/danh-muc/cay-bong-mat/` | cây bóng mát | |
| `/danh-muc/<khác>/` | tên danh mục | |

Đề xuất khi chạy Ads: nhóm "cây công trình" và "cây bóng mát" nên thử cả trang chủ lẫn trang danh mục; trang danh mục khớp từ khoá hơn.

Không nhồi từ khoá không dấu: Google tự hiểu "vu sua" = "vú sữa", slug cũng đã không dấu.

## 4. Kỹ thuật

| Hạng mục | Cách làm | File |
|---|---|---|
| Title, description riêng từng trang | Mẫu chung + ghi đè theo trang | `src/config/seo.ts` |
| Canonical, Open Graph | Một hàm dùng chung | `src/lib/metadata.ts` |
| Dữ liệu có cấu trúc | `GardenStore` + `WebSite` (trang chủ), `BreadcrumbList` (sản phẩm, danh mục) | `src/components/json-ld.tsx` |
| Không khai báo `Product` | Google đòi giá hoặc đánh giá; web chỉ có "Liên Hệ" | |
| `sitemap.xml`, `robots.txt` | Sinh lúc build, chỉ gồm trang có thật | `src/app/sitemap.ts`, `robots.ts` |
| Một `h1` mỗi trang | Trang chủ: "Vườn Cây Thủ Đô – Mua bán cây xanh, cây công trình, cây bóng mát" | `src/app/page.tsx` |
| Tốc độ | Ảnh dưới màn hình đầu `loading="lazy"`, ảnh chính sản phẩm `fetchPriority="high"` | component ảnh |
| Xác minh Search Console | Biến môi trường `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `src/app/layout.tsx` |

Ghi đè riêng một sản phẩm: thêm vào `productSeo` trong `src/config/seo.ts`.

## 5. Thương hiệu trong nội dung

`content/*.json` sinh từ web gốc nên còn tên, điện thoại, email, tên miền cũ. `src/lib/content.ts` thay lúc build, không sửa file JSON, chạy lại `fetch-content` vẫn đúng. **Mọi nơi đọc nội dung phải import từ `@/lib/content`.**

## 6. Việc còn lại, chưa làm (xếp theo mức quan trọng)

1. **Trang chưa dựng** (giới thiệu, liên hệ, báo giá, dịch vụ, chính sách, tin tức, bài viết, giỏ hàng): tạm chuyển hướng 307 về trang chủ bằng `vercel.json`. Quy tắc bắt **mọi đường dẫn một cấp trừ `/san-pham/`** và được ưu tiên hơn file, nên **dựng trang mới thì phải loại slug đó khỏi quy tắc**.
2. **Nội dung trùng web gốc:** chữ được chép từ vuoncayhanoi.com. Google thường ưu tiên bản gốc, nên thứ hạng tự nhiên sẽ rất khó; còn có rủi ro bản quyền. Viết lại tối thiểu: trang chủ, cây vú sữa, các trang chạy quảng cáo.
3. **Ảnh:** ảnh cây tải từ Bing, thuộc người khác (nguồn ở `content/image-sources.json`); banner và nhiều ảnh là ảnh thay thế. Cần ảnh thật của vườn.
4. **Đánh giá khách hàng, "từ 2005", cam kết bảo hành, giao hàng:** của web gốc. Sửa theo thực tế hoặc bỏ, Google Ads cấm thông tin gây hiểu lầm.
5. **Đo chuyển đổi:** gắn Google tag của riêng mình, tính chuyển đổi khi bấm nút Gọi và Zalo. Cần mã `AW-…` từ tài khoản Ads.
6. **Sau khi lên tên miền:** Search Console (gửi `sitemap.xml`), Google Business Profile, chạy PageSpeed Insights cho trang chủ và trang vú sữa.

## Nhật ký

- 2026-12-27: tạo thiết kế; làm mục 2–5.
- 2026-12-27: trang chưa dựng chuyển hướng về trang chủ.
- 2026-12-27: địa chỉ chuẩn chuyển sang `www.vuoncaythudo.vn` (khớp mặc định Vercel); tên miền gốc chuyển 308 về `www`.
