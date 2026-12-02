import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { LuLayoutGrid } from "react-icons/lu";
import { productService } from "@/services/productService";

type Product = {
  uniq_id: string;
  title: string;
  main_image: string;
  sub_category_1: string;
};

const MAX_CATEGORIES = 8;

const bgColors = [
  "bg-blue-100",
  "bg-orange-100",
  "bg-amber-100",
  "bg-rose-100",
  "bg-sky-100",
  "bg-red-100",
  "bg-pink-100",
  "bg-indigo-100",
];

function ProductCategories() {
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => (await productService()).products,
  });

  const categories = useMemo(() => {
    const map = new Map<string, Product>();
    products?.forEach((p) => {
      if (p.sub_category_1 && !map.has(p.sub_category_1)) {
        map.set(p.sub_category_1, p);
      }
    });

    return Array.from(map.values()).slice(0, MAX_CATEGORIES);
  }, [products]);

  if (isError) {
    return (
      <p className="py-6 text-center text-sm text-red-600">
        Failed to load categories.
      </p>
    );
  }

  return (
    <section className="w-full bg-[#f7f6f3] px-4 py-8  ">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white px-6 py-5 shadow-sm ">
        <ul className="flex items-start justify-between gap-6 overflow-x-auto ">
          {isLoading &&
            Array.from({ length: MAX_CATEGORIES + 1 }).map((_, i) => (
              <li key={i} className="flex shrink-0 flex-col items-center gap-2">
                <div className="h-16 w-16 animate-pulse rounded-full bg-gray-200" />
                <div className="h-3 w-14 animate-pulse rounded bg-gray-200" />
              </li>
            ))}

          {!isLoading &&
            categories.map((product, i) => (
              <li key={product.sub_category_1} className="shrink-0">
                <Link
                  to={`/categories?category=${encodeURIComponent(product.sub_category_1)}`}
                  className="group flex w-20 flex-col items-center gap-2 text-center"
                >
                  <span
                    className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-full p-1 shadow-md ring-4 ring-white transition group-hover:scale-105 ${
                      bgColors[i % bgColors.length]
                    }`}
                  >
                    <img
                      src={product.main_image}
                      alt={product.sub_category_1}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </span>
                  <span className="text-xs font-semibold text-[#0b3d2e]">
                    {product.sub_category_1}
                  </span>
                </Link>
              </li>
            ))}

          {!isLoading && (
            <li className="shrink-0">
              <Link
                to="/categories"
                className="group flex w-20 flex-col items-center gap-2 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-gray-600 shadow-md ring-4 ring-white transition group-hover:scale-105">
                  <LuLayoutGrid />
                </span>
                <span className="text-xs font-semibold text-[#0b3d2e]">
                  View All
                </span>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

export default ProductCategories;
