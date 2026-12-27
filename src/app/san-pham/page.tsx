import { shopSeo } from "@/config/seo";
import { pageMetadata } from "@/lib/metadata";
import { ShopView } from "./shop-view";

export const metadata = pageMetadata(shopSeo, "/san-pham/");

export default function Page() {
  return <ShopView page={1} />;
}
