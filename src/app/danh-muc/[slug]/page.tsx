import { categorySeo } from "@/config/seo";
import { orderedCategories } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { CategoryView } from "./category-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return orderedCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/danh-muc/[slug]">) {
  const { slug } = await params;
  const category = orderedCategories.find((c) => c.slug === slug)!;
  return pageMetadata(categorySeo(category.name), `/danh-muc/${slug}/`);
}

export default async function Page({ params }: PageProps<"/danh-muc/[slug]">) {
  const { slug } = await params;
  return <CategoryView slug={slug} page={1} />;
}
