import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { Banner, PartnerSlider, ProductSlider, ProjectSlider, ReviewSlider } from "@/components/home/sliders";
import { SectionTitle } from "@/components/section-title";
import { buttonVariants } from "@/components/ui/button";
import { StoreJsonLd } from "@/components/json-ld";
import { homeSeo } from "@/config/seo";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { home, products } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { plantCover } from "@/lib/plant-images";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata(homeSeo, "/");

const nameOf = new Map(products.map((p) => [p.slug, p.name]));
// Ảnh ô danh mục: cây đầu tiên có ảnh trong danh mục mà ô trước chưa dùng
const categoryCover = new Map<string, string>();
for (const c of home.categories) {
  const covers = products.filter((p) => p.categories.includes(c.slug)).map((p) => plantCover(p.slug));
  const used = [...categoryCover.values()];
  categoryCover.set(c.slug, covers.find((x) => x !== images.photo && !used.includes(x)) ?? images.photo);
}

const greenButton = cn(
  buttonVariants(),
  "gap-1.5 border-0 bg-brand font-bold tracking-[0.38px] text-white hover:bg-brand",
);

export default function Home() {
  return (
    <>
      <StoreJsonLd />
      <Banner count={3} />

      <section className="bg-gray-bg pt-[30px] pb-[15px]">
        <SectionTitle>Danh mục sản phẩm</SectionTitle>
        <ul className="grid grid-cols-2">
          {home.categories.map((c) => (
            <li key={c.slug} className="px-[9.8px] pb-[19.6px]">
              <Link href={`/danh-muc/${c.slug}/`} className="relative block aspect-square overflow-hidden text-center">
                <img src={categoryCover.get(c.slug)} alt={c.name} loading="lazy" className="size-full object-cover" />
                <span className="absolute inset-0 bg-linear-to-t from-[rgb(50,50,50)] to-[rgba(50,50,50,0)] to-33%" />
                <span className="absolute inset-x-0 bottom-0 px-5 pt-[9.5px] pb-[19px] text-white">
                  <span className="block text-sm leading-[18.2px] font-bold tracking-[0.7px] uppercase">{c.name}</span>
                  <span className="block text-[9.52px] leading-[13px] tracking-[0.48px] text-[rgb(241,241,241)] uppercase">
                    {c.count} Sản phẩm
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {home.sliders.map((s, i) => (
        <section key={s.more} className={cn("pt-[30px]", i % 2 === 1 && "bg-gray-bg")}>
          <SectionTitle>{s.title}</SectionTitle>
          <ProductSlider products={s.products.map((slug) => ({ slug, name: nameOf.get(slug) ?? slug, image: plantCover(slug) }))} />
          <div className="pb-[12.8px] text-center">
            <Link href={`/danh-muc/${s.more}/`} className={cn(greenButton, "h-[33px] rounded-none px-[15.4px] text-[12.8px]")}>
              Xem thêm <ChevronRightIcon className="size-3" strokeWidth={3} />
            </Link>
          </div>
        </section>
      ))}

      <section className="bg-[rgba(11,162,69,0.8)] pt-[50px] pb-[30px] text-white">
        <div className="px-[15px] pb-[15px]">
          <h2 className="mb-[10px] text-[22px] leading-[28.6px] font-bold uppercase">{home.intro.title}</h2>
          {home.intro.html.map((html, i) => (
            <p key={i} className="mb-[20.8px] text-justify" dangerouslySetInnerHTML={{ __html: html }} />
          ))}
          <div className="pt-[41px] text-center">
            <Link href="/gioi-thieu/" className={cn(greenButton, "h-[39px] rounded-[5px] px-[18.6px] text-[15.5px]")}>
              Xem chi tiết <ChevronRightIcon className="size-4" strokeWidth={3} />
            </Link>
          </div>
        </div>
        <div className="px-[15px] pb-[15px]">
          <img src={images.photo} alt={home.intro.title} className="aspect-[363/245] w-full rounded-[10px] border-5 border-white object-cover" />
        </div>
      </section>

      <section className="bg-gray-bg pt-[50px] pb-5">
        <div className="px-[15px]">
          <SectionTitle className="mb-[10px]">{home.commit.title}</SectionTitle>
          <p className="mb-[31px] text-center">{home.commit.sub}</p>
          <ul>
            {home.commit.items.map((item, i) => (
              <li key={item.title} className="mb-2.5 flex h-[75px] items-start">
                <img src={images.icon} alt="" className="size-[60px] rounded-full object-cover" />
                <div className="pt-[9px] pl-[15px] text-[15px] leading-6">
                  <h5 className="leading-[18px] font-bold tracking-[0.75px]">
                    {i === 2 ? `Hotline: ${site.phone}` : item.title}
                  </h5>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pt-[30px] pb-5">
        <SectionTitle>{home.projects.title}</SectionTitle>
        <ProjectSlider projects={home.projects.items} />
      </section>

      <section className="bg-gray-bg pt-[50px] pb-5">
        <SectionTitle>{home.reviews.title}</SectionTitle>
        <ReviewSlider reviews={home.reviews.items} />
      </section>

      <section className="py-10">
        <SectionTitle className="mb-[10px]">{home.partners.title}</SectionTitle>
        <p className="mb-[30px] text-center">{home.partners.sub}</p>
        <PartnerSlider count={home.partners.count} />
      </section>

      <h1 className="mb-[11.2px] text-center text-xl leading-[29.1px] font-bold text-[rgb(0,128,0)]">{site.name} – Mua bán cây xanh, cây công trình, cây bóng mát</h1>
    </>
  );
}
