import type { Metadata } from "next";
import { orderedCategories } from "@/lib/data";
import { CategoryView } from "./category-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return orderedCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/danh-muc/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: orderedCategories.find((c) => c.slug === slug)?.name };
}

export default async function Page({ params }: PageProps<"/danh-muc/[slug]">) {
  const { slug } = await params;
  return <CategoryView slug={slug} page={1} />;
}
