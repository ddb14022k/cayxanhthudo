import { ProductListing } from "@/components/product/product-listing";
import { Sidebar } from "@/components/sidebar/sidebar";
import { listProducts } from "@/lib/data";

export function ShopView({ page }: { page: number }) {
  return (
    <>
      <ProductListing title="Sản phẩm" basePath="/san-pham/" page={page} products={listProducts()} />
      <Sidebar />
    </>
  );
}
