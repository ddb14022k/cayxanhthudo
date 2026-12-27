"use client";

import { useEffect, useState } from "react";
import { ChevronUpIcon, PhoneIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const circle =
  "relative block size-[45px] animate-tada overflow-hidden rounded-full border-2 border-white shadow-[0_0_5px_#888]";

export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY >= 660);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] mx-auto max-w-[430px]">
      <div className="pointer-events-auto absolute bottom-2.5 left-[15px] flex gap-2.5">
        <a href={site.phoneHref} aria-label="Gọi điện" className={circle}>
          <img src={images.icon} alt="" className="size-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-brand/70 text-white">
            <PhoneIcon className="size-5" />
          </span>
        </a>
        <a href={site.zaloHref} target="_blank" rel="nofollow noopener" aria-label="Nhắn tin qua Zalo" className={circle}>
          <img src={images.icon} alt="" className="size-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-[#0068FF]/80 text-[13px] font-bold text-white">
            Zalo
          </span>
        </a>
      </div>
      <Button
        aria-label="Lên đầu trang"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "absolute right-[27px] bottom-2.5 size-9 rounded-full border-2 border-white bg-brand p-0 text-white transition-opacity hover:bg-brand",
          showTop ? "pointer-events-auto opacity-100" : "opacity-0",
        )}
      >
        <ChevronUpIcon />
      </Button>
    </div>
  );
}
