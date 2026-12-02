import { supabase } from "@/services/supabase";
import oldData from "../../backend/products.json";

export default function MigrateButton() {
  const handleUploadOldProducts = async () => {
    try {
      const productsArray = oldData.products || oldData;

      if (!Array.isArray(productsArray) || productsArray.length === 0) {
        alert("لا توجد منتجات للرفع أو صيغة الملف غير صحيحة!");
        return;
      }

      console.log(
        "Starting upload...",
        productsArray.length,
        "products found.",
      );

      const cleanedProducts = productsArray.map((prod: any) => {
        let imagesList = prod.images || [];
        if (typeof prod.images === "string") {
          imagesList = prod.images.split("~").map((img: string) => img.trim());
        } else if (prod.main_image && !imagesList.length) {
          imagesList = [prod.main_image];
        }

        return {
          title: prod.title || "بدون عنوان",
          description: prod.description || "",
          price:
            prod.price !== null && !isNaN(Number(prod.price))
              ? Number(prod.price)
              : 0,
          images: imagesList,
          // التقاط الفئة الفرعية مع احتمال اختلاف اسم المفتاح في الـ JSON
          sub_category_1:
            prod.sub_category_1 ||
            prod.subcategory ||
            prod.subCategory1 ||
            null,
          avg_rating:
            prod.avg_rating !== undefined && prod.avg_rating !== null
              ? Number(prod.avg_rating)
              : 0,
          reviews_count:
            prod.reviews_count !== undefined && prod.reviews_count !== null
              ? Number(prod.reviews_count)
              : 0,
        };
      });

      // رفع المنتجات على دفعات
      const batchSize = 50;
      for (let i = 0; i < cleanedProducts.length; i += batchSize) {
        const batch = cleanedProducts.slice(i, i + batchSize);

        const { error } = await supabase.from("products").insert(batch);

        if (error) throw error;
      }

      alert("تم رفع المنتجات مع الفئة الفرعية sub_category_1 بنجاح!");
    } catch (err: any) {
      console.error("Error:", err.message);
      alert("خطأ أثناء الرفع: " + err.message);
    }
  };

  return (
    <div className="p-6">
      <button
        onClick={handleUploadOldProducts}
        className="bg-green-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-700 transition"
      >
        رفع المنتجات مع sub_category_1
      </button>
    </div>
  );
}
