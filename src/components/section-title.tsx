import { images } from "@/config/images";
import { cn } from "@/lib/utils";

const line = "h-px w-[105px] bg-brand/25";

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cn("relative mb-[30px] pb-[15px] text-center text-[26px] leading-[33.8px] font-bold uppercase", className)}>
      {children}
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2" aria-hidden>
        <span className={line} />
        <img src={images.icon} alt="" className="size-[15px] opacity-60" />
        <span className={line} />
      </span>
    </h2>
  );
}
