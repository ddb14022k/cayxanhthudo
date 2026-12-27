"use client";

import { CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const arrow =
  "top-(--arrow-top) bottom-auto z-10 my-0 h-10 w-5 min-w-0 rounded-none border-0 bg-brand-bright p-0 text-white shadow-[1px_2px_4px_rgba(0,0,0,0.4)] hover:bg-brand-bright hover:text-white disabled:opacity-100 [&_svg]:size-5";

export function CarouselArrows({ className }: { className?: string }) {
  return (
    <>
      <CarouselPrevious className={cn(arrow, "left-2", className)} />
      <CarouselNext className={cn(arrow, "right-2", className)} />
    </>
  );
}
