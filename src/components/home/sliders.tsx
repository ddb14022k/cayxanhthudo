"use client";

import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import AutoHeight from "embla-carousel-auto-height";
import Fade from "embla-carousel-fade";
import { useEffect, useState } from "react";
import { StarIcon } from "lucide-react";
import { CarouselArrows } from "@/components/carousel-arrows";
import { ProductCard } from "@/components/product/product-card";
import type { ProductItem } from "@/components/product/types";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { images } from "@/config/images";
import { cn } from "@/lib/utils";

const autoplay = (delay: number) => Autoplay({ delay, stopOnInteraction: false });

function useSelected() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);
  return { api, setApi, selected };
}

function Dots({ count, selected, onSelect, dark }: { count: number; selected: number; onSelect: (i: number) => void; dark?: boolean }) {
  return (
    <div className="absolute inset-x-0 flex justify-center gap-2.5">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Slide ${i + 1}`}
          onClick={() => onSelect(i)}
          className={cn(
            "size-3 rounded-full border-[3px]",
            dark ? "border-[#111]" : "border-white",
            i === selected ? (dark ? "bg-[#111]" : "bg-white") : dark && "opacity-40",
          )}
        />
      ))}
    </div>
  );
}

export function Banner({ count }: { count: number }) {
  const { api, setApi, selected } = useSelected();
  const [plugins] = useState(() => [Fade(), autoplay(6000)]);
  return (
    <div className="relative px-[15px]">
      <Carousel opts={{ loop: true }} plugins={plugins} setApi={setApi}>
        <CarouselContent className="ml-0">
          {Array.from({ length: count }, (_, i) => (
            <CarouselItem key={i} className="pl-0">
              <img src={images.photo} alt="" className="aspect-[870/400] w-full object-cover" />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="relative -top-[30px] h-0">
        <Dots count={count} selected={selected} onSelect={(i) => api?.scrollTo(i)} />
      </div>
    </div>
  );
}

export function ProductSlider({ products }: { products: ProductItem[] }) {
  return (
    <Carousel opts={{ loop: true, align: "start" }}>
      <CarouselContent className="ml-0">
        {products.map((p) => (
          <CarouselItem key={p.slug} className="basis-1/2 pl-0">
            <ProductCard {...p} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselArrows className="[--arrow-top:127px]" />
    </Carousel>
  );
}

export function ProjectSlider({ projects }: { projects: { slug: string; title: string }[] }) {
  return (
    <Carousel opts={{ loop: true, align: "start" }} className="mx-[15px]">
      <CarouselContent className="ml-0">
        {projects.map((p) => (
          <CarouselItem key={p.slug} className="basis-1/2 px-[15px] pb-[30px]">
            <Link href={`/${p.slug}/`} className="block overflow-hidden bg-white text-center shadow-[0_1px_3px_-2px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]">
              <img src={images.photo} alt={p.title} className="aspect-[152/102] w-full object-cover" />
              <div className="h-[70px] px-2.5 pt-[9.52px]">
                <p className="h-[42px] overflow-hidden text-[13.6px] leading-[17.68px]">{p.title}</p>
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselArrows className="left-[7px] [--arrow-top:80px] last-of-type:right-[7px] last-of-type:left-auto" />
    </Carousel>
  );
}

export function ReviewSlider({ reviews }: { reviews: { name: string; place: string; text: string; trailingBlank?: boolean }[] }) {
  const { api, setApi, selected } = useSelected();
  const [plugins] = useState(() => [AutoHeight(), autoplay(6000)]);
  const pages = [reviews.slice(0, 3), reviews.slice(3)];
  return (
    <div className="relative">
      <Carousel opts={{ loop: true }} plugins={plugins} setApi={setApi}>
        <CarouselContent className="ml-0 items-start transition-[height]">
          {pages.map((page, i) => (
            <CarouselItem key={i} className="pl-0">
              {page.map((r) => (
                <figure key={r.name} className="px-[15px] pb-[30px] text-center">
                  <img src={images.photo} alt="" className="mx-auto mb-4 h-[83px] w-20 rounded-full object-cover pt-[3px]" />
                  <div className="mb-2 flex h-4 items-center justify-center text-brand">
                    {Array.from({ length: 5 }, (_, s) => (
                      <StarIcon key={s} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="leading-[22.4px] italic">
                    {r.text}
                    {r.trailingBlank && <span className="mt-[20.8px] block h-[22.4px]" />}
                  </blockquote>
                  <figcaption className="pt-[15px]">
                    <strong>{r.name}</strong>{r.place && <> / {r.place}</>}
                  </figcaption>
                </figure>
              ))}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="relative -top-[29px] h-0">
        <Dots dark count={pages.length} selected={selected} onSelect={(i) => api?.scrollTo(i)} />
      </div>
    </div>
  );
}

export function PartnerSlider({ count }: { count: number }) {
  const [plugins] = useState(() => [autoplay(2000)]);
  return (
    <Carousel opts={{ loop: true, align: "start" }} plugins={plugins}>
      <CarouselContent className="ml-0">
        {Array.from({ length: count }, (_, i) => (
          <CarouselItem key={i} className="basis-1/2 px-[15px]">
            <img src={images.photo} alt="Đối tác" className="h-[70px] w-full object-cover" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselArrows className="[--arrow-top:24px]" />
    </Carousel>
  );
}
