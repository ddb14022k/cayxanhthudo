// Title và description cho Google. Bản đồ từ khoá: docs/SEO.md
import { site } from "@/config/site";

export type Seo = { title: string; description: string };

export const homeSeo: Seo = {
  title: `Mua cây xanh, cây công trình, cây bóng mát | ${site.name}`,
  description: `${site.name} mua bán cây xanh, cây công trình, cây bóng mát, cây ăn quả tại Hà Nội. Gọi hoặc nhắn Zalo ${site.phone} để được báo giá.`,
};

export const shopSeo: Seo = {
  title: `Sản phẩm cây xanh, cây cảnh tại Hà Nội | ${site.name}`,
  description: `Danh sách cây xanh công trình, cây bóng mát, cây ăn quả, cây cảnh của ${site.name}. Liên hệ ${site.phone} để được báo giá.`,
};

export const categorySeo = (name: string): Seo => ({
  title: `${name} – Mua bán tại Hà Nội | ${site.name}`,
  description: `Các loại ${name.toLowerCase()} tại ${site.name}. Xem hình ảnh từng cây, gọi hoặc Zalo ${site.phone} để được tư vấn và báo giá.`,
});

/** Ghi đè cho sản phẩm cần đẩy từ khoá riêng */
const productSeo: Record<string, Seo> = {
  "cay-vu-sua": {
    title: `Cây Vú Sữa – Mua cây vú sữa tại Hà Nội | ${site.name}`,
    description: `Mua cây vú sữa ăn quả, cây bóng mát tại ${site.name}, Hà Nội. Gọi hoặc Zalo ${site.phone} để hỏi kích thước và giá cây vú sữa.`,
  },
};

export const seoForProduct = (slug: string, name: string): Seo =>
  productSeo[slug] ?? {
    title: `${name} – Mua bán tại Hà Nội | ${site.name}`,
    description: `Mua ${name} tại ${site.name}, Hà Nội. Xem hình ảnh, đặc điểm cây; gọi hoặc Zalo ${site.phone} để được báo giá.`,
  };
