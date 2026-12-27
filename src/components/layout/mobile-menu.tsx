"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categoryMenu, mainMenu, type MenuItem } from "@/config/menu";
import { SearchForm } from "./search-form";

const band = "flex h-[46px] items-center gap-1.5 bg-brand-dark px-5 text-base font-bold";
const row = "border-t border-[rgb(236,236,236)]";

function SubItems({ items, depth, onNavigate }: { items: MenuItem[]; depth: number; onNavigate: () => void }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.label} className={row}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="block py-[5px] text-sm leading-[23px]"
            style={{ paddingLeft: 20 + depth * 10 }}
          >
            - {item.label}
          </Link>
          {item.children && <SubItems items={item.children} depth={depth + 1} onNavigate={onNavigate} />}
        </li>
      ))}
    </ul>
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const main = "block py-[15px] pl-[15px] text-sm leading-[23px] font-bold";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Menu"
        className="flex h-[33px] w-[34px] items-center justify-center rounded-full bg-brand text-white"
      >
        <MenuIcon className="size-[18px]" strokeWidth={3} />
      </SheetTrigger>
      <SheetContent
        side="left"
        showCloseButton={false}
        overlayClassName="bg-[rgb(11,11,11)]/60 duration-[250ms] supports-backdrop-filter:backdrop-blur-none"
        className="gap-0 border-0 bg-brand-bright text-white shadow-[0_0_10px_rgba(0,0,0,0.5)] data-ending-style:opacity-100 data-starting-style:opacity-100 data-[side=left]:w-[260px] data-[side=left]:border-r-0 data-[side=left]:data-ending-style:translate-x-[-270px] data-[side=left]:data-starting-style:translate-x-[-270px] data-[side=left]:sm:max-w-none"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetClose aria-label="Đóng" className="absolute top-0 left-[calc(min(100vw,430px)-45px)] p-1 text-white/80">
          <XIcon className="size-9" strokeWidth={1.5} />
        </SheetClose>
        <div className="h-full overflow-y-auto pt-[30px] pb-[30px]">
          <div className="h-[73px] p-5">
            <SearchForm variant="menu" />
          </div>
          <div className={band}>
            <MenuIcon className="size-4" />
            Danh mục sản phẩm
          </div>
          <ul>
            {categoryMenu.map((item, i) => (
              <li key={item.href} className={i ? row : undefined}>
                <Link href={item.href} onClick={close} className="block p-[15px] text-sm leading-[22.4px]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/san-pham/" onClick={close} className="block py-1.5 pl-5 text-base leading-[27px]">
                Xem thêm ...
              </Link>
            </li>
          </ul>
          <div className={band}>MENU CHÍNH</div>
          <ul>
            {mainMenu.map((item, i) => (
              <li key={item.label} className={i ? row : undefined}>
                {item.children ? (
                  <Collapsible>
                    <div className="relative">
                      <Link href={item.href} onClick={close} className={main}>
                        {item.label}
                      </Link>
                      <CollapsibleTrigger
                        aria-label={`Mở ${item.label}`}
                        className="group absolute top-2 right-0 flex h-[39px] w-[45px] items-center justify-center text-black"
                      >
                        <ChevronDownIcon className="size-5 group-data-panel-open:rotate-180" />
                      </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent>
                      <SubItems items={item.children} depth={0} onNavigate={close} />
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <Link href={item.href} onClick={close} className={main}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </SheetContent>
    </Sheet>
  );
}
