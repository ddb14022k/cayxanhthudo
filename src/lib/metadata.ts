import type { Metadata } from "next";
import type { Seo } from "@/config/seo";
import { images } from "@/config/images";
import { site } from "@/config/site";

/** Trang 1 giữ nguyên; trang sau thêm "Trang n" để không trùng title */
export const paged = ({ title, description }: Seo, n: number): Seo => ({
  title: `Trang ${n} – ${title}`,
  description: `Trang ${n}. ${description}`,
});

export function pageMetadata({ title, description }: Seo, path: string, image: string = images.icon): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "vi_VN", type: "website", images: [image] },
  };
}
