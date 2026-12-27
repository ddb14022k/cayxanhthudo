"use client";

import { useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, XIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Theo dõi slide đang chọn của một Embla */
function useSlide() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setIndex(api.selectedScrollSnap());
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);
  return { api, setApi, index };
}

function Lightbox({ name, photos, start, onClose }: { name: string; photos: string[]; start: number; onClose: () => void }) {
  const { api, setApi, index } = useSlide();
  const [zoomed, setZoomed] = useState(false);
  const current = api ? index : start;
  const button = "absolute flex size-11 items-center justify-center text-white";

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/80 supports-backdrop-filter:backdrop-blur-none"
        className="top-0 left-0 block h-dvh w-full max-w-none translate-x-0 translate-y-0 rounded-none bg-transparent p-0 text-white ring-0 sm:max-w-none"
      >
        <DialogTitle className="sr-only">{name}</DialogTitle>
        <span className="absolute top-3 left-2.5 text-sm">
          {current + 1} / {photos.length}
        </span>
        <button type="button" aria-label="Phóng to" onClick={() => setZoomed(!zoomed)} className={cn(button, "top-0 right-11")}>
          {zoomed ? <ZoomOutIcon className="size-5" /> : <ZoomInIcon className="size-5" />}
        </button>
        <button type="button" aria-label="Đóng ảnh" onClick={onClose} className={cn(button, "top-0 right-0")}>
          <XIcon className="size-6" />
        </button>
        <div className="flex h-full items-center">
          <Carousel className="w-full" opts={{ loop: true, startIndex: start }} setApi={setApi}>
            <CarouselContent className="ml-0">
              {photos.map((src, i) => (
                <CarouselItem key={i} className="overflow-hidden pl-0">
                  <img src={src} alt={name} className={cn("aspect-square w-full object-cover transition-transform", zoomed && "scale-200")} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
        <button type="button" aria-label="Ảnh trước" onClick={() => api?.scrollPrev()} className={cn(button, "top-1/2 left-0 -translate-y-1/2")}>
          <ArrowLeftIcon className="size-5" />
        </button>
        <button type="button" aria-label="Ảnh sau" onClick={() => api?.scrollNext()} className={cn(button, "top-1/2 right-0 -translate-y-1/2")}>
          <ArrowRightIcon className="size-5" />
        </button>
        <p className="absolute inset-x-0 bottom-0 bg-black/40 px-10 py-3 text-center text-sm">{name}</p>
      </DialogContent>
    </Dialog>
  );
}

export function ProductGallery({ name, photos }: { name: string; photos: string[] }) {
  const main = useSlide();
  const thumbs = useSlide();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = photos.length;

  useEffect(() => {
    thumbs.api?.scrollTo(main.index);
  }, [thumbs.api, main.index]);

  return (
    <div className="px-[15px] pt-[15px] pb-[30px]">
      <Carousel opts={{ loop: true }} setApi={main.setApi} className="mb-[15px]">
        <CarouselContent className="ml-0">
          {photos.map((src, i) => (
            <CarouselItem key={i} className="pl-0">
              <button type="button" className="block w-full" onClick={() => setLightbox(i)}>
                <img src={src} alt={name} fetchPriority={i ? "auto" : "high"} loading={i ? "lazy" : "eager"} className="aspect-square w-full object-cover" />
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      {count > 1 && (
        <Carousel opts={{ align: "start", containScroll: "trimSnaps" }} setApi={thumbs.setApi} className="-mx-2.5 h-[71px]">
          <CarouselContent className="ml-0">
            {photos.map((src, i) => (
              <CarouselItem key={i} className="basis-1/4 px-[9.8px]">
                <button
                  type="button"
                  aria-label={`Ảnh ${i + 1}`}
                  onClick={() => main.api?.scrollTo(i)}
                  className={cn("block h-[71px] w-full overflow-hidden border", i === main.index ? "border-black/20" : "border-transparent")}
                >
                  <img src={src} alt="" className={cn("aspect-square w-full object-cover", i !== main.index && "opacity-50")} />
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
          {count > 4 && (
            <CarouselNext className="top-[38px] right-[3px] z-10 my-0 size-5 border-0 bg-transparent text-[#111] shadow-none disabled:opacity-30 [&_svg]:size-4" />
          )}
        </Carousel>
      )}
      {lightbox !== null && <Lightbox name={name} photos={photos} start={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  );
}
