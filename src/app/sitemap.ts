import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products } from "@/lib/content";
import { listProducts, orderedCategories, pageCount } from "@/lib/data";

export const dynamic = "force-static";

/** Trang 1 … n của một danh sách */
const listPaths = (base: string, total: number) =>
  Array.from({ length: pageCount(total) }, (_, i) => (i ? `${base}page/${i + 1}/` : base));

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...listPaths("/san-pham/", listProducts().length),
    ...orderedCategories.flatMap((c) => listPaths(`/danh-muc/${c.slug}/`, listProducts(c.slug).length)),
    ...products.map((p) => `/san-pham/${p.slug}/`),
  ].map((path) => ({ url: site.url + path }));
}
