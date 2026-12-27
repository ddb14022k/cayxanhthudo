import Link from "next/link";
import { site } from "@/config/site";
import type { ProductItem } from "./types";

/** Thẻ sản phẩm kiểu lưới (danh mục, sản phẩm liên quan) */
export function ProductGridCard({ slug, name, image }: ProductItem) {
  return (
    <div className="h-full px-[9.8px] pb-[19.6px]">
      <Link
        href={`/san-pham/${slug}/`}
        className="block h-full bg-white p-2.5 text-center shadow-[0_1px_3px_-2px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]"
      >
        <img loading="lazy" src={image} alt={name} className="aspect-square w-full object-cover" />
        <div className="pt-2.5 text-[13.6px] leading-[17.68px]">
          <p className="min-h-[44.7px] py-[1.36px]">{name}</p>
          <p className="text-[17px] leading-[27.2px] font-bold text-price">Liên Hệ {site.phone}</p>
        </div>
      </Link>
    </div>
  );
}
