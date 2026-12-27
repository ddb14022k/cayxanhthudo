// Chỉ dùng phía server (đọc ổ đĩa lúc build / dev)
import { readdirSync } from "node:fs";
import path from "node:path";
import { images } from "@/config/images";

/**
 * Ảnh của một cây = mọi file trong public/images/cay/<slug>/, xếp theo tên (1, 2, … 10).
 * Thêm ảnh: bỏ file vào thư mục rồi build lại. Thư mục trống thì trả mảng rỗng.
 */
export function plantImages(slug: string): string[] {
  let files: string[];
  try {
    files = readdirSync(path.join(process.cwd(), "public", images.plantDir, slug));
  } catch {
    return [];
  }
  return files
    .filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `${images.plantDir}/${slug}/${encodeURIComponent(f)}`);
}

/** Ảnh đại diện (ảnh đầu tiên), chưa có thì dùng ảnh thay thế */
export const plantCover = (slug: string) => plantImages(slug)[0] ?? images.photo;
