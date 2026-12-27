import { listProducts, pageCount } from "@/lib/data";
import { ShopView } from "../../shop-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount(listProducts().length) - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export default async function Page({ params }: PageProps<"/san-pham/page/[n]">) {
  const { n } = await params;
  return <ShopView page={Number(n)} />;
}
