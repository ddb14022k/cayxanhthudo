import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList } from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

export function Breadcrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <Breadcrumb className={cn("mb-5 bg-[rgb(245,245,245)] py-2.5", className)}>
      <BreadcrumbList className="min-h-[37px] gap-0 px-[15px] py-[5px] text-sm leading-[16.8px] text-black sm:gap-0">
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />} className="text-black">
            Trang chủ
          </BreadcrumbLink>
        </BreadcrumbItem>
        {items.map((item) => (
          <BreadcrumbItem key={item.label}>
            <ChevronRightIcon className="mx-[9px] size-4" />
            {item.href ? (
              <BreadcrumbLink render={<Link href={item.href} />} className="text-black">
                {item.label}
              </BreadcrumbLink>
            ) : (
              <span>{item.label}</span>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
