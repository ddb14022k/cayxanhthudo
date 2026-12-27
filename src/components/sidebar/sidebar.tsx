import Link from "next/link";
import { CircleChevronRightIcon } from "lucide-react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { latestPosts, latestProducts, sidebarCategories } from "@/lib/data";

function Widget({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="mb-6">
      <div className="mb-[9px] h-10 border-b-2 border-brand">
        <span className="relative inline-block bg-brand px-[15px] py-[7px] text-[15px] leading-6 font-bold text-white uppercase">
          {title}
          <span className="absolute top-0 left-full h-full w-[25px] bg-brand [clip-path:polygon(0_0,0_100%,100%_100%)]" />
        </span>
      </div>
      {children}
    </aside>
  );
}

export function Sidebar() {
  return (
    <div className="px-[15px]">
      <Widget title="Danh mục sản phẩm">
        <ul className="border border-brand">
          {sidebarCategories.map((c) => (
            <li key={c.slug} className="border-b border-dashed border-[#ccc]">
              <Link href={`/danh-muc/${c.slug}/`} className="flex items-center gap-2 px-[5px] py-[7px] text-sm leading-[22.4px]">
                <CircleChevronRightIcon className="size-3 shrink-0 fill-black text-white" />
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="Hỗ trợ trực tuyến">
        <div className="relative bg-gray-bg pt-[135px]">
          <img loading="lazy" src={images.photo} alt="" className="absolute top-0 left-1/2 h-32 w-[270px] -translate-x-1/2 object-cover" />
          <div className="relative mx-1 h-[26px] text-center">
            <span className="absolute inset-x-0 top-1/2 h-px bg-[#ccc]" />
            <span className="relative bg-white px-2.5 py-0.5 font-bold">HOTLINE</span>
          </div>
          <div className="relative mx-9 -mb-5 flex h-[38px] items-center justify-center rounded-[20px] bg-brand">
            <img loading="lazy" src={images.icon} alt="" className="absolute left-1 size-[30px] rounded-full object-cover ring-2 ring-white" />
            <a href={site.phoneHref} className="font-bold text-white">
              {site.phone}
            </a>
          </div>
          <div className="bg-brand pt-2.5 text-center text-[17px] leading-[50px] text-white">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </Widget>

      <Widget title="Tin mới">
        <ul className="border border-brand px-[5px]">
          {latestPosts.map((p) => (
            <li key={p.slug} className="border-t border-[#ececec] first:border-t-0">
              <Link href={`/${p.slug}/`} className="flex min-h-[65px] items-start py-2.5">
                <img loading="lazy" src={images.photo} alt="" className="mr-[15px] size-[45px] shrink-0 object-cover" />
                <span className="text-sm leading-[22.4px]">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget title="Sản phẩm mới">
        <ul className="rounded-tr-[20px] rounded-bl-[20px] border border-brand px-2.5">
          {latestProducts.map((p) => (
            <li key={p.slug} className="border-t border-[#ececec] first:border-t-0">
              <Link href={`/san-pham/${p.slug}/`} className="relative block min-h-20 pt-2.5 pb-[5px] pl-[75px]">
                <img loading="lazy" src={p.image} alt="" className="absolute top-2.5 left-0 size-[60px] object-cover" />
                <span className="block text-sm leading-[18.6px]">{p.name}</span>
                <span className="block font-bold text-price">Liên Hệ {site.phone}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Widget>
    </div>
  );
}
