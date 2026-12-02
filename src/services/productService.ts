import { supabase } from "@/services/supabase";

export type Product = {
  id?: string;
  title: string;
  brand?: string;
  description: string;
  main_image?: string;
  images?: string[] | string;
  primary_category?: string;
  avg_rating?: number;
  price: number;
  discount?: number;
  reviews_count?: number;
};

export type ProductsResponse = {
  products: Product[];
  pages: number;
};

const isValidUUID = (uuid: string) => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
};

export async function productService(
  page = 1,
  limit = 30,
  search = "",
  id = "",
  category = "",
) {
  try {
    let query = supabase.from("products").select("*", { count: "exact" });

    if (id) {
      if (isValidUUID(id)) {
        query = query.eq("id", id);
      } else {
        query = query.ilike("title", `%${id.trim()}%`);
      }
    }

    if (category && category.trim() !== "") {
      query = query.eq("sub_category_1", category.trim());
    }

    if (search && search.trim() !== "") {
      query = query.ilike("title", `%${search.trim()}%`);
    }

    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw new Error(error.message);

    const rawProducts = data || [];

    const productsWithNormalizedData = rawProducts.map((product: any) => {
      let mainImg = "https://via.placeholder.com/150";

      if (Array.isArray(product.images) && product.images.length > 0) {
        mainImg = product.images[0];
      } else if (product.main_image) {
        mainImg = product.main_image;
      } else if (
        typeof product.images === "string" &&
        product.images.trim() !== ""
      ) {
        mainImg = product.images.split("~")[0];
      }

      return {
        ...product,
        main_image: mainImg,
        quantity: product.quantity || 1,
      };
    });

    const totalItems = count || rawProducts.length;

    return {
      products: productsWithNormalizedData,
      pages: Math.ceil(totalItems / limit) || 1,
    };
  } catch (error: any) {
    console.error("Error in productService:", error.message);
    throw error;
  }
}
