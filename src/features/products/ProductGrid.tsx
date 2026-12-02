import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import useProducts, { type Product } from "../../hooks/useProducts";
import { ClipLoader } from "react-spinners";
// import { useCart } from "@/hooks/useContext";
import ProductItem from "./ProductItem";

function ProductGrid({
  limit,
  title = "Top Picks For You ",
}: {
  limit?: number;
  title?: string;
}) {
  // const { cart, setCart, wishlist, setWishlist, addToCart } = useCart();

  const { data, isLoading, isError } = useProducts();

  const products: Product[] = data?.products ?? [];

  const currentPath = useLocation();

  const filtredProducts = useMemo(() => {
    const filtered = products.filter(
      (product: Product) => (product.avg_rating ?? 0) > 4.5,
    );
    return limit ? filtered.slice(0, limit) : products;
  }, [products, limit]);

  if (isLoading)
    return (
      <div className="grid justify-center my-25">
        <ClipLoader color="#36d7b7" size={46} />
      </div>
    );
  if (isError)
    return (
      <p className="py-8 text-center text-sm text-red-600">
        Failed to load products.
      </p>
    );

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 bg-[#f7f6f3] mt-15 rounded-3xl">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        {/* Header: Title & See All Deals */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            {title} <span className="text-amber-400">✨</span>
          </h2>
          {currentPath?.pathname === "/home" && (
            <Link
              to="/shop"
              className="text-sm font-semibold text-gray-900 hover:text-gray-600 transition"
            >
              See All Deals &rarr;
            </Link>
          )}
        </div>

        {/* Products Grid / Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtredProducts.map((product) => (
            <ProductItem product={product} key={product.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
