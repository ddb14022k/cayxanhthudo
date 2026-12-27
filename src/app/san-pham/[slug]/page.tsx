import type { Metadata } from "next";
import { PhoneIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGallery } from "@/components/product/product-gallery";
import { RelatedSlider } from "@/components/product/related-slider";
import { ShortDescription } from "@/components/product/short-description";
import { ShareRow } from "@/components/share-row";
import { Sidebar } from "@/components/sidebar/sidebar";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { images } from "@/config/images";
import { seoForProduct } from "@/config/seo";
import { site } from "@/config/site";
import { products } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { plantCover, plantImages } from "@/lib/plant-images";
import { orderedCategories, relatedProducts } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/san-pham/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug)!;
  return pageMetadata(seoForProduct(slug, product.name), `/san-pham/${slug}/`, plantCover(slug));
}

export default async function Page({ params }: PageProps<"/san-pham/[slug]">) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug)!;
  const category = orderedCategories.find((c) => c.slug === product.categories[0]);
  const related = relatedProducts(slug);
  const photos = plantImages(slug);
  // Cây chưa có ảnh: giữ số ô như web gốc bằng ảnh thay thế
  const gallery = photos.length ? photos : Array<string>(Math.max(1, product.imageCount)).fill(images.photo);
  // Ảnh trong bài mô tả lần lượt lấy từ thư mục ảnh của cây
  let used = 0;
  const description = product.description.replaceAll(images.photo, () => gallery[used++ % gallery.length])
    .replaceAll("<img ", '<img loading="lazy" ');

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Sản phẩm", path: "/san-pham/" },
          ...(category ? [{ name: category.name, path: `/danh-muc/${category.slug}/` }] : []),
          { name: product.name, path: `/san-pham/${slug}/` },
        ]}
      />
      <Breadcrumbs
        className="mb-0 min-h-[59px]"
        items={[
          { label: "Sản phẩm", href: "/san-pham/" },
          ...(category ? [{ label: category.name, href: `/danh-muc/${category.slug}/` }] : []),
        ]}
      />
      <ProductGallery name={product.name} photos={gallery} />

      <h1 className="mb-3 text-xl leading-[26px] font-bold">{product.name}</h1>
      <p className="mb-3 text-2xl leading-6 font-bold text-price">Liên Hệ {site.phone}</p>
      <ShortDescription html={product.shortDescription} />

      <a
        href={site.phoneHref}
        className="mb-[15.5px] flex h-[39px] w-fit items-center gap-2 rounded-full bg-brand px-[18.6px] text-[15.5px] font-bold tracking-[0.47px] text-white uppercase"
      >
        <PhoneIcon className="size-4 fill-current" />
        Gọi ngay: {site.phone}
      </a>
      <ShareRow path={`/san-pham/${slug}/`} />

      <div className="px-[15px]">
        <h2 className="h-[42px] border-b-2 border-dashed border-[#ccc] text-[25px] leading-10 font-bold tracking-[0.5px] text-[rgb(226,32,40)] uppercase">
          Chi tiết sản phẩm
        </h2>
        <div className="rich pt-[15px]" dangerouslySetInnerHTML={{ __html: description }} />

        {related.length > 0 && (
          <>
            <h3 className="mb-5 border-b-2 border-dashed border-[#ccc] pb-2.5 text-[25px] leading-[30px] font-bold tracking-[1.25px] uppercase">
              Sản phẩm tương tự
            </h3>
            <RelatedSlider products={related} />
          </>
        )}
      </div>
      <div className="h-5" />
      <Sidebar />
    </>
  );
}
