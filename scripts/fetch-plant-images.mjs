// Tải ảnh minh họa cho từng cây từ Bing Hình ảnh: npm run fetch-images
// Thư mục đã đủ ảnh thì bỏ qua, nên chạy lại không ghi đè ảnh bạn tự thêm.
// `npm run fetch-images -- cay-chay` chỉ chạy cho vài cây chỉ định.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WANTED = 4;
const OUT = "public/images/cay";
const SOURCES = "content/image-sources.json";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";

// Tên trên web khác tên thường gọi: tìm theo tên thường gọi
const ALIAS = { "cay-thot-lot": "Cây Thốt Nốt" };

const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();
const unescapeHtml = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const get = (url) => fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "vi" }, signal: AbortSignal.timeout(15000) });

async function search(query) {
  const res = await get(`https://www.bing.com/images/async?q=${encodeURIComponent(query)}&first=0&count=60&mmasync=1&setlang=vi&cc=vn`);
  const html = await res.text();
  return [...html.matchAll(/ m="(\{[^"]*\})"/g)].flatMap(([, raw]) => {
    try {
      const m = JSON.parse(unescapeHtml(raw));
      return [{ url: m.murl, page: m.purl, title: m.t ?? "" }];
    } catch {
      return [];
    }
  });
}

// Dấu vân tay 64 bit để nhận ra cùng một ảnh dù khác cỡ, khác độ nén hoặc bị lật ngang
async function fingerprint(input, flip = false) {
  const px = await sharp(input).flop(flip).grayscale().resize(9, 8, { fit: "fill" }).raw().toBuffer();
  return Array.from({ length: 64 }, (_, i) => (px[i + (i >> 3)] > px[i + (i >> 3) + 1] ? "1" : "0")).join("");
}
const near = (a, b) => [...a].filter((bit, i) => bit !== b[i]).length <= 8;

const products = JSON.parse(await readFile("content/products.json", "utf8"));
const sources = JSON.parse(await readFile(SOURCES, "utf8").catch(() => "{}"));
const only = process.argv.slice(2);
const seen = new Set(Object.values(sources).flat().map((s) => s.hash));
const short = [];

for (const { slug, name } of products) {
  if (only.length && !only.includes(slug)) continue;
  const dir = path.join(OUT, slug);
  await mkdir(dir, { recursive: true });
  const existing = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  let count = existing.length;
  if (count >= WANTED) continue;

  const plant = ALIAS[slug] ?? name.split("(")[0].trim();
  // Tiêu đề phải chứa tên cây (bỏ chữ "Cây") để loại kết quả lạc đề
  const key = fold(plant).replace(/^cay /, "");
  let next = 1;
  // Ảnh đang có và ảnh đã loại (rejected) của cây này: không lấy lại
  const prints = (sources[slug] ?? []).flatMap((x) => (x.print ? [x.print] : []));
  for (const f of existing) prints.push(await fingerprint(path.join(dir, f)));

  for (const query of [plant, `${plant} công trình`, `${plant} đẹp`]) {
    if (count >= WANTED) break;
    let results = [];
    try {
      results = await search(query);
    } catch (e) {
      console.warn(slug, "lỗi tìm kiếm:", e.message);
    }
    for (const r of results) {
      if (count >= WANTED) break;
      if (!fold(r.title).includes(key) || /vuoncayhanoi/i.test(r.url + r.page)) continue;
      try {
        const res = await get(r.url);
        if (!res.ok) continue;
        const input = Buffer.from(await res.arrayBuffer());
        const hash = createHash("sha1").update(input).digest("hex");
        if (seen.has(hash)) continue;
        const meta = await sharp(input).metadata();
        if (!["jpeg", "png", "webp"].includes(meta.format) || Math.min(meta.width, meta.height) < 350) continue;
        const print = await fingerprint(input);
        const flipped = await fingerprint(input, true);
        if (prints.some((x) => near(x, print) || near(x, flipped))) continue;
        while (existing.includes(`${next}.jpg`)) next++;
        const file = `${next}.jpg`;
        await sharp(input).rotate().resize(900, 900, { fit: "inside", withoutEnlargement: true }).flatten({ background: "#fff" }).jpeg({ quality: 80 }).toFile(path.join(dir, file));
        existing.push(file);
        seen.add(hash);
        prints.push(print);
        (sources[slug] ??= []).push({ file, hash, print, url: r.url, page: r.page });
        count++;
      } catch {
        // ảnh hỏng hoặc web chặn tải: thử ảnh khác
      }
    }
  }
  await writeFile(SOURCES, JSON.stringify(sources, null, 1));
  if (count < WANTED) short.push(`${slug} (${count})`);
  console.log(slug, count);
  await new Promise((r) => setTimeout(r, 1000));
}
console.log(short.length ? `Chưa đủ ${WANTED} ảnh: ${short.join(", ")}` : "Đủ ảnh.");
