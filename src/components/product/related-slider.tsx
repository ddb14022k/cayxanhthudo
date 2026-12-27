"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ProductGridCard } from "./product-grid-card";
import type { ProductItem } from "./types";

const arrow = "top-[84px] z-10 my-0 size-5 border-0 bg-transparent text-[#111] shadow-none [&_svg]:size-4";

export function RelatedSlider({ products }: { products: ProductItem[] }) {
  return (
    <Carousel opts={{ loop: true, align: "start" }} className="-mx-2.5">
      <CarouselContent className="ml-0">
        {products.map((p) => (
          <CarouselItem key={p.slug} className="basis-1/2 pl-0">
            <ProductGridCard {...p} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className={`${arrow} left-0`} />
      <CarouselNext className={`${arrow} right-0`} />
    </Carousel>
  );
}
