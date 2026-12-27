import Link from "next/link";
import { site } from "@/config/site";
import type { ProductItem } from "./types";

/** Thẻ sản phẩm kiểu slider (trang chủ) */
export function ProductCard({ slug, name, image }: ProductItem) {
  return (
    <div className="h-full px-[9.8px] pb-[19.6px]">
      <Link href={`/san-pham/${slug}/`} className="block h-full bg-white text-center shadow-[0_1px_3px_-2px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]">
        <img loading="lazy" src={image} alt={name} className="aspect-square w-full object-cover" />
        <div className="px-2.5 pt-[9.52px] pb-[19.04px] text-[13.6px] leading-[21.76px]">
          <p className="my-[1.36px] pb-[1.4px] text-base leading-[20.8px]">{name}</p>
          <p className="text-[17px] leading-[27.2px] font-bold text-price">Liên Hệ {site.phone}</p>
        </div>
      </Link>
    </div>
  );
}
