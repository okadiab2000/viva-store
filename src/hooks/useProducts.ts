import { productService } from "@/services/productService";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export type Product = {
  id?: string;
  title: string;
  uniq_id: string;
  brand?: string;
  description: string;
  main_image: string;
  images?: string[] | string;
  primary_category?: string;
  avg_rating?: number;
  price: number;
  discount?: number;
  reviews_count?: number;
};

type UseProductsArg =
  | { searchValue?: string; id?: string; category?: string }
  | string;

function useProducts(arg: UseProductsArg = {}) {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient(); // أضفنا الـ QueryClient هنا

  const currentPage = Number(searchParams.get("page")) || 1;
  const renderProducts = 30;

  // جلب الـ category إما من الـ URL query parameters أو من الـ argument المرر
  const urlCategory = searchParams.get("category") || undefined;

  const searchValue = typeof arg === "object" ? arg.searchValue : undefined;
  const id = typeof arg === "string" ? arg : arg?.id;
  const category =
    typeof arg === "object" ? arg.category || urlCategory : urlCategory;

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "products",
      currentPage,
      renderProducts,
      searchValue,
      id,
      category,
    ],
    queryFn: () =>
      productService(currentPage, renderProducts, searchValue, id, category),
  });

  const totalPages: number = data?.pages || 1;

  // --- التحميل المسبق (Prefetching) للصفحات المجاورة ---
  useEffect(() => {
    // 1. التحميل المسبق للصفحة التالية (إذا لم نكن قد وصلنا للنهاية بعد)
    if (currentPage < totalPages) {
      queryClient.prefetchQuery({
        queryKey: [
          "products",
          currentPage + 1,
          renderProducts,
          searchValue,
          id,
          category,
        ],
        queryFn: () =>
          productService(
            currentPage + 1,
            renderProducts,
            searchValue,
            id,
            category,
          ),
      });
    }

    // 2. التحميل المسبق للصفحة السابقة (إذا كنا في صفحة أكبر من 1)
    if (currentPage > 1) {
      queryClient.prefetchQuery({
        queryKey: [
          "products",
          currentPage - 1,
          renderProducts,
          searchValue,
          id,
          category,
        ],
        queryFn: () =>
          productService(
            currentPage - 1,
            renderProducts,
            searchValue,
            id,
            category,
          ),
      });
    }
  }, [currentPage, totalPages, searchValue, id, category, queryClient]);

  return { data, isLoading, isError, totalPages, currentPage };
}

export default useProducts;
