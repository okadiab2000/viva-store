import ProductGrid from "@/features/products/ProductGrid";
import Pagination from "@/ui/Pagination";

export default function Shop() {
  return (
    <>
      <ProductGrid title="All Products" />;
      <Pagination />
    </>
  );
}
