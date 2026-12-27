import { ProductListing } from "@/components/product/product-listing";
import { Sidebar } from "@/components/sidebar/sidebar";
import { listProducts, orderedCategories } from "@/lib/data";

export function CategoryView({ slug, page }: { slug: string; page: number }) {
  const category = orderedCategories.find((c) => c.slug === slug)!;
  return (
    <>
      <ProductListing
        title={category.name}
        basePath={`/danh-muc/${slug}/`}
        page={page}
        products={listProducts(slug)}
        description={category.description}
      />
      <Sidebar />
    </>
  );
}
