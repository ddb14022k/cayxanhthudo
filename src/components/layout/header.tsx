"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBagIcon } from "lucide-react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { SearchForm } from "./search-form";

const STICKY_AT = 103;

export function Header() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY >= STICKY_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="h-[126px]">
      <div
        className={cn(
          "bg-white",
          stuck &&
            "fixed inset-x-0 top-0 z-30 mx-auto max-w-[430px] animate-stuck shadow-[0_0_5px_2px_#ccc]",
        )}
      >
        <div className="flex h-[70px] items-center px-[15px]">
          {/* Nút menu vẫn giữ nguyên khi header dính */}
          <div className="flex w-[37px] justify-start pl-0.5">
            <MobileMenu />
          </div>
          <Link href="/" className="mx-[15px] flex min-w-0 flex-1 justify-center">
            <img src={images.logo} alt={site.name} className="aspect-[254/70] w-[254px] max-w-full object-contain" />
          </Link>
          <div className="flex w-[37px] justify-end pr-0.5">
            <Link
              href="/gio-hang/"
              aria-label="Giỏ hàng"
              className="flex size-[33px] items-center justify-center rounded-[5px] bg-brand text-white"
            >
              <ShoppingBagIcon className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
      {!stuck && (
        <div className="h-14 bg-brand-bright px-[15px] py-[5px]">
          <SearchForm variant="header" />
        </div>
      )}
    </header>
  );
}
