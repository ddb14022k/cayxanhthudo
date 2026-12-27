// Cửa duy nhất đọc content/*.json: thay tên, liên hệ, tên miền của web gốc lúc build (docs/SEO.md mục 5).
import rawCategories from "../../content/categories.json";
import rawHome from "../../content/home.json";
import rawPosts from "../../content/posts.json";
import rawProducts from "../../content/products.json";
import { site } from "@/config/site";

/** Giữ kiểu viết hoa của chữ bị thay */
const sameCase = (found: string, value: string) =>
  found === found.toUpperCase() ? value.toUpperCase() : found === found.toLowerCase() ? value.toLowerCase() : value;

// Giữa các chữ của tên có thể chen thẻ HTML: giữ nguyên thẻ, chỉ thay chữ
const gap = String.raw`((?:\s|&nbsp;|<[^>]*>)+)`;
const brand = new RegExp(`(vườn)${gap}(cây)${gap}(hà)${gap}(nội)`, "giu");

const rules: [RegExp, (found: string) => string][] = [
  [/vuoncayhanoi\.(?:com\.vn|com|vn)/gi, () => new URL(site.url).host],
  [/vuon\s+cay\s+ha\s+noi/gi, (m) => sameCase(m, "Vuon Cay Thu Do")],
  [/vườn\s+cây\s+HN(?!\p{L})|VC\s?Hà\s+Nội|VCHN(?!\p{L})/giu, () => site.name],
  [/khanhanhy137@gmail\.com/gi, () => site.email],
  [/(?:0968[ .]?702[ .]?490|0968[ .]?629[ .]?268|0986[ .]?983[ .]?893)/g, () => site.phone],
];

function rebrand<T>(data: T): T {
  let text = JSON.stringify(data).replace(
    brand,
    (_, a, s1, b, s2, c, s3, d) => a + s1 + b + s2 + sameCase(c, "Thủ") + s3 + sameCase(d, "Đô"),
  );
  for (const [pattern, replace] of rules) text = text.replace(pattern, replace);
  return JSON.parse(text) as T;
}

export const categories = rebrand(rawCategories);
export const home = rebrand(rawHome);
export const posts = rebrand(rawPosts);
export const products = rebrand(rawProducts);
