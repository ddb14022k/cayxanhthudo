import type { Metadata } from "next";
import { ShopView } from "./shop-view";

export const metadata: Metadata = { title: "Sản phẩm - Vườn Cây Thủ Đô" };

export default function Page() {
  return <ShopView page={1} />;
}
