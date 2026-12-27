"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PER_PAGE } from "@/lib/paging";
import { cn } from "@/lib/utils";
import { ProductGridCard } from "./product-grid-card";
import type { ProductItem } from "./types";

const sortOptions = [
  ["popularity", "Thứ tự theo mức độ phổ biến"],
  ["date", "Mới nhất"],
  ["price", "Thứ tự theo giá: thấp đến cao"],
  ["price-desc", "Thứ tự theo giá: cao xuống thấp"],
];

// Tìm không phân biệt dấu, giống web gốc: "cay" ra "Cây"
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

type Props = {
  title: string;
  basePath: string;
  page: number;
  products: ProductItem[];
  description?: string;
};

function Listing({ title, basePath, page: routePage, products, description, params }: Props & { params: URLSearchParams }) {
  const router = useRouter();
  const orderby = params.get("orderby") ?? "date";
  const term = params.get("s")?.trim() ?? "";

  const found = term ? products.filter((p) => fold(p.name).includes(fold(term))) : products;
  // Mọi sản phẩm đều "Liên Hệ": chỉ "giá thấp đến cao" là đảo thứ tự
  const sorted = orderby === "price" ? [...found].reverse() : found;
  const pages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  // Khi tìm kiếm, số trang nằm ở ?trang= vì kết quả không dựng sẵn được
  const page = term ? Math.min(Number(params.get("trang")) || 1, pages) : routePage;

  const href = (n: number) => {
    const query = new URLSearchParams(params);
    if (term && n > 1) query.set("trang", String(n));
    else query.delete("trang");
    const path = !term && n > 1 ? `${basePath}page/${n}/` : basePath;
    return query.size ? `${path}?${query}` : path;
  };

  const circle = "flex size-[34px] items-center justify-center rounded-full border-2 text-[15px] font-bold";

  return (
    <>
      <Breadcrumbs items={[{ label: term ? `Bạn đã tìm ${term}` : title }]} />

      <div className="relative mx-[15px] h-[151px]">
        <h1 className="pt-[5px] text-center text-[28.8px] leading-[37.4px] font-bold uppercase">
          {term ? `Kết quả tìm kiếm: “${term}”` : title}
        </h1>
        <div className="absolute inset-x-0 top-[52px] border-t-2 border-dashed border-[#ddd]" />
        <div className="absolute inset-x-0 top-[85px]">
          {/* select gốc của trình duyệt, giống web gốc (mở bánh xe chọn trên iPhone) */}
          <select
            aria-label="Sắp xếp"
            value={orderby}
            onChange={(e) => {
              const query = new URLSearchParams(params);
              query.set("orderby", e.target.value);
              query.delete("trang");
              router.push(`${basePath}?${query}`, { scroll: false });
            }}
            className="h-[39px] w-full appearance-none border border-[#ddd] bg-white pr-[22px] pl-[11.6px] text-[15.52px] text-[#333]"
          >
            {sortOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-3 right-2.5 size-4" />
        </div>
      </div>

      <div className="px-[15px]">
        <ul className="grid grid-cols-2">
          {sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => (
            <li key={p.slug}>
              <ProductGridCard {...p} />
            </li>
          ))}
        </ul>
        {pages > 1 && (
          <nav aria-label="Phân trang" className="my-[5px] flex flex-wrap justify-center gap-[5.4px]">
            {page > 1 && (
              <Link href={href(page - 1)} aria-label="Trang trước" className={cn(circle, "border-black")}>
                <ChevronLeftIcon className="size-4" />
              </Link>
            )}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={href(n)}
                aria-current={n === page ? "page" : undefined}
                className={cn(circle, n === page ? "border-brand bg-brand text-white" : "border-black")}
              >
                {n}
              </Link>
            ))}
            {page < pages && (
              <Link href={href(page + 1)} aria-label="Trang sau" className={cn(circle, "border-black")}>
                <ChevronRightIcon className="size-4" />
              </Link>
            )}
          </nav>
        )}
        {description && page === 1 && !term && (
          <div className="rich my-[30px]" dangerouslySetInnerHTML={{ __html: description }} />
        )}
      </div>
      <div className="h-5" />
    </>
  );
}

function WithParams(props: Props) {
  return <Listing {...props} params={new URLSearchParams(useSearchParams())} />;
}

export function ProductListing(props: Props) {
  // useSearchParams cần Suspense khi xuất tĩnh; bản dựng sẵn là danh sách mặc định
  return (
    <Suspense fallback={<Listing {...props} params={new URLSearchParams()} />}>
      <WithParams {...props} />
    </Suspense>
  );
}
