// Lấy nội dung CHỮ từ web gốc qua WordPress REST API, ghi vào content/*.json
// Chạy: npm run fetch-content
// HTML được lọc: bỏ script/iframe/class, ảnh đổi thành ảnh thay thế (giữ tỉ lệ), link nội bộ thành link tương đối.
import { mkdir, writeFile } from "node:fs/promises";
import sanitizeHtml from "sanitize-html";

const ORIGIN = "https://vuoncayhanoi.com";
const API = `${ORIGIN}/wp-json`;

async function getAll(path) {
  const out = [];
  for (let page = 1, pages = 1; page <= pages; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${API}/${path}${sep}per_page=100&page=${page}`);
    if (!res.ok) throw new Error(`${res.status} ${path} trang ${page}`);
    pages = Number(res.headers.get("x-wp-totalpages") ?? 1);
    out.push(...(await res.json()));
  }
  return out;
}

const colour = [/^#[0-9a-f]{3,8}$/i, /^rgb\([\d,\s]+\)$/];

const clean = (html) =>
  sanitizeHtml(html, {
    allowedTags: [
      "p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "strong", "b", "em", "i", "u",
      "br", "hr", "a", "img", "span", "div", "blockquote", "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: {
      a: ["href"],
      img: ["src", "alt", "width", "height", "style"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan"],
      "*": ["style"],
    },
    allowedStyles: {
      "*": {
        "text-align": [/^(left|right|center|justify)$/],
        color: colour,
        "background-color": colour,
        "font-size": [/^[\d.]+(px|pt|em|%)$/],
      },
      // Giữ khung đúng tỉ lệ ảnh gốc dù ảnh thay thế có tỉ lệ khác
      img: { "aspect-ratio": [/^\d+ \/ \d+$/] },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          src: "/placeholder.jpg",
          alt: attribs.alt ?? "",
          ...(attribs.width && attribs.height
            ? { width: attribs.width, height: attribs.height, style: `aspect-ratio: ${attribs.width} / ${attribs.height}` }
            : {}),
        },
      }),
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        // Link trỏ tới file ảnh của web gốc thì bỏ, link nội bộ thành tương đối
        if (href.includes("/wp-content/")) return { tagName, attribs: {} };
        return { tagName, attribs: { href: href.replace(/^https?:\/\/(www\.)?vuoncayhanoi\.com(?=\/|$)/, "") || "/" } };
      },
    },
  }).trim();

// Giải mã &amp; &#8211; ... cho các trường chữ thuần
const text = (html) =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .trim();

const save = async (name, data) => {
  await writeFile(`content/${name}.json`, JSON.stringify(data, null, 1) + "\n");
  console.log(`content/${name}.json: ${data.length}`);
};

await mkdir("content", { recursive: true });

const categories = await getAll("wc/store/products/categories");
await save("categories", categories.map((c) => ({
  id: c.id, slug: c.slug, name: text(c.name), count: c.count, description: clean(c.description ?? ""),
})));

const products = await getAll("wc/store/products?orderby=date&order=desc");
await save("products", products.map((p) => ({
  id: p.id,
  // Store API không trả slug, lấy từ đường dẫn
  slug: p.permalink.split("/").filter(Boolean).pop(),
  name: text(p.name),
  categories: p.categories.map((c) => c.slug),
  imageCount: p.images.length,
  shortDescription: clean(p.short_description),
  description: clean(p.description),
})));

const postCategories = await getAll("wp/v2/categories?_fields=id,slug,name,count,parent");
await save("post-categories", postCategories.map((c) => ({ ...c, name: text(c.name) })));

const posts = await getAll("wp/v2/posts?_fields=id,slug,date,title,excerpt,content,categories");
await save("posts", posts.map((p) => ({
  slug: p.slug,
  date: p.date,
  title: text(p.title.rendered),
  excerpt: text(p.excerpt.rendered),
  categories: p.categories.map((id) => postCategories.find((c) => c.id === id)?.slug).filter(Boolean),
  content: clean(p.content.rendered),
})));

const pages = await getAll("wp/v2/pages?_fields=slug,title,content");
await save("pages", pages.map((p) => ({ slug: p.slug, title: text(p.title.rendered), content: clean(p.content.rendered) })));
