import { categorySeo } from "@/config/seo";
import { listProducts, orderedCategories, pageCount } from "@/lib/data";
import { paged, pageMetadata } from "@/lib/metadata";
import { CategoryView } from "../../category-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return orderedCategories.flatMap((c) =>
    Array.from({ length: pageCount(listProducts(c.slug).length) - 1 }, (_, i) => ({ slug: c.slug, n: String(i + 2) })),
  );
}

export async function generateMetadata({ params }: PageProps<"/danh-muc/[slug]/page/[n]">) {
  const { slug, n } = await params;
  const category = orderedCategories.find((c) => c.slug === slug)!;
  return pageMetadata(paged(categorySeo(category.name), Number(n)), `/danh-muc/${slug}/page/${n}/`);
}

export default async function Page({ params }: PageProps<"/danh-muc/[slug]/page/[n]">) {
  const { slug, n } = await params;
  return <CategoryView slug={slug} page={Number(n)} />;
}
