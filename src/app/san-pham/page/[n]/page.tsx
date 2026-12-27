import { shopSeo } from "@/config/seo";
import { listProducts, pageCount } from "@/lib/data";
import { paged, pageMetadata } from "@/lib/metadata";
import { ShopView } from "../../shop-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount(listProducts().length) - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: PageProps<"/san-pham/page/[n]">) {
  const { n } = await params;
  return pageMetadata(paged(shopSeo, Number(n)), `/san-pham/page/${n}/`);
}

export default async function Page({ params }: PageProps<"/san-pham/page/[n]">) {
  const { n } = await params;
  return <ShopView page={Number(n)} />;
}
