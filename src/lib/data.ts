import categories from "../../content/categories.json";
import home from "../../content/home.json";
import posts from "../../content/posts.json";
import products from "../../content/products.json";

import { PER_PAGE } from "./paging";
import { plantCover } from "./plant-images";

/** Danh mục theo thứ tự hiển thị của web gốc */
export const orderedCategories = home.categories.map((c) => {
  const full = categories.find((x) => x.slug === c.slug)!;
  return { slug: c.slug, name: c.name, description: full.description };
});

/** Widget sidebar của web gốc xếp "Bóng Mát" trước "Ăn Quả", khác trang chủ */
export const sidebarCategories = [...orderedCategories];
const fruit = sidebarCategories.findIndex((c) => c.slug === "cay-an-qua");
const shade = sidebarCategories.findIndex((c) => c.slug === "cay-bong-mat");
[sidebarCategories[fruit], sidebarCategories[shade]] = [sidebarCategories[shade], sidebarCategories[fruit]];

/** Chỉ giữ trường cần cho danh sách, để không đẩy bài mô tả sang trình duyệt */
export const listProducts = (category?: string) =>
  products
    .filter((p) => !category || p.categories.includes(category))
    .map((p) => ({ slug: p.slug, name: p.name, image: plantCover(p.slug) }));

export const pageCount = (total: number) => Math.max(1, Math.ceil(total / PER_PAGE));

export const latestPosts = [...posts]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 5)
  .map((p) => ({ slug: p.slug, title: p.title }));

export const latestProducts = listProducts().slice(0, 5);

/** 8 cây kế tiếp trong cùng danh mục đầu tiên (quay vòng) */
export function relatedProducts(slug: string) {
  const category = products.find((p) => p.slug === slug)?.categories[0];
  const list = listProducts(category);
  const at = list.findIndex((p) => p.slug === slug);
  return [...list.slice(at + 1), ...list.slice(0, at)].slice(0, 8);
}
