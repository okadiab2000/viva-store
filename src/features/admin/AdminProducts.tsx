import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  Plus,
  Trash2,
  Edit3,
  X,
  Image as ImageIcon,
  Upload,
  Bold,
  Heading2,
  List,
  ListOrdered,
  ArrowUp,
  ArrowDown,
  Search,
  SlidersHorizontal,
} from "lucide-react";

const fetchAllProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // حقول البحث والترتيب
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<
    "name-asc" | "name-desc" | "price-asc" | "price-desc"
  >("name-asc");

  // حقول الفورم
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: fetchAllProducts,
  });

  // تصفية وترتيب المنتجات بناءً على البحث والـ Sort المحدد
  const filteredAndSortedProducts = products
    .filter((product: any) =>
      product.title?.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .sort((a: any, b: any) => {
      if (sortBy === "name-asc") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "name-desc") {
        return b.title.localeCompare(a.title);
      }
      if (sortBy === "price-asc") {
        const priceA = a.discount_price ?? a.price ?? 0;
        const priceB = b.discount_price ?? b.price ?? 0;
        return priceA - priceB;
      }
      if (sortBy === "price-desc") {
        const priceA = a.discount_price ?? a.price ?? 0;
        const priceB = b.discount_price ?? b.price ?? 0;
        return priceB - priceA;
      }
      return 0;
    });

  const handleOpenModal = (product: any = null) => {
    if (product) {
      setEditingProduct(product);
      setTitle(product.title || "");
      setPrice(product.price || "");

      if (product.discount_price && product.price) {
        const percent = Math.round(
          ((product.price - product.discount_price) / product.price) * 100,
        );
        setDiscountPercent(percent.toString());
      } else {
        setDiscountPercent("");
      }

      setDescription(product.description || "");
      const prodImages =
        product.images && product.images.length > 0
          ? product.images
          : product.main_image
            ? [product.main_image]
            : [];
      setImages(prodImages);
      setCategory(product.primary_category || "");
    } else {
      setEditingProduct(null);
      setTitle("");
      setPrice("");
      setDiscountPercent("");
      setDescription("");
      setImages([]);
      setCategory("");
    }
    setNewImageUrl("");
    setIsModalOpen(true);
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    setImages([...images, newImageUrl.trim()]);
    setNewImageUrl("");
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages(images.filter((_, idx) => idx !== indexToRemove));
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[index - 1];
    newImages[index - 1] = temp;
    setImages(newImages);
  };

  const handleMoveDown = (index: number) => {
    if (index === images.length - 1) return;
    const newImages = [...images];
    const temp = newImages[index];
    newImages[index] = newImages[index + 1];
    newImages[index + 1] = temp;
    setImages(newImages);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("products")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("products").getPublicUrl(filePath);
      setImages([...images, data.publicUrl]);
    } catch (error: any) {
      alert("Error uploading image: " + error.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const insertFormatting = (tagType: "bold" | "h2" | "ul" | "ol") => {
    let formattedText = description;
    if (tagType === "bold") {
      formattedText += `<strong>أدخل النص هنا</strong>`;
    } else if (tagType === "h2") {
      formattedText += `\n<h2>عنوان فرعي مناسب</h2>\n`;
    } else if (tagType === "ul") {
      formattedText += `\n<ul>\n  <li>العنصر الأول</li>\n  <li>العنصر الثاني</li>\n</ul>`;
    } else if (tagType === "ol") {
      formattedText += `\n<ol>\n  <li>العنصر الأول</li>\n  <li>العنصر الثاني</li>\n</ol>`;
    }
    setDescription(formattedText);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const basePrice = Number(price);
    let finalDiscountPrice = null;

    if (discountPercent && basePrice > 0) {
      const discountVal = Number(discountPercent);
      if (discountVal > 0 && discountVal < 100) {
        finalDiscountPrice = Number(
          (basePrice - (basePrice * discountVal) / 100).toFixed(2),
        );
      }
    }

    const productData = {
      title,
      price: basePrice,
      discount_price: finalDiscountPrice,
      description,
      images: images,
      primary_category: category,
    };

    if (editingProduct) {
      const { error } = await supabase
        .from("products")
        .update(productData)
        .eq("id", editingProduct.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase.from("products").insert([productData]);
      if (error) alert(error.message);
    }

    setLoading(false);
    setIsModalOpen(false);
    queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    queryClient.invalidateQueries({ queryKey: ["products"] });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const { error } = await supabase.from("products").delete().eq("id", id);
    if (!error) {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    } else {
      alert(error.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-[#0b3d2e]">
            Products Management
          </h2>
          <p className="text-xs text-gray-500">
            Add, edit, or delete store inventory seamlessly.
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-[#0b3d2e] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#0f523d] transition cursor-pointer"
        >
          <Plus className="text-xs" /> Add Product
        </button>
      </div>

      {/* شريط البحث والترتيب */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* خانة البحث بالاسم */}
        <div className="relative w-full sm:w-80 flex items-center">
          <Search className="absolute left-3 text-gray-400 w-4 h-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-200 py-2.5 pr-4 pl-10 text-xs outline-none focus:border-[#0b3d2e]"
          />
        </div>

        {/* قائمة الترتيب (Sort by Name / Price) */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-bold text-gray-500">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-bold text-gray-700 outline-none focus:border-[#0b3d2e] bg-white cursor-pointer"
          >
            <option value="name-asc">Name (A to Z)</option>
            <option value="name-desc">Name (Z to A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <p className="text-xs text-gray-500">Loading inventory...</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[11px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                <th className="p-4">Product & Images</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {filteredAndSortedProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400">
                    No products found matching your search.
                  </td>
                </tr>
              ) : (
                filteredAndSortedProducts.map((product: any) => {
                  const prodImages =
                    product.images && product.images.length > 0
                      ? product.images
                      : [product.main_image];
                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-gray-50/50 transition"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={prodImages[0] || "https://placehold.co/100"}
                              alt={product.title}
                              className="w-12 h-12 object-cover rounded-xl bg-gray-100 border border-gray-200 shrink-0"
                            />
                            {prodImages.length > 1 && (
                              <span className="absolute -bottom-1 -right-1 bg-[#0b3d2e] text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                                +{prodImages.length - 1}
                              </span>
                            )}
                          </div>
                          <span className="font-bold text-gray-800 line-clamp-1 max-w-xs">
                            {product.title}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 font-medium">
                        {product.primary_category || "General"}
                      </td>
                      <td className="p-4 font-black text-[#0b3d2e]">
                        {product.discount_price ? (
                          <div className="flex items-center gap-2">
                            <span className="text-red-500 line-through text-[11px]">
                              ${product.price}
                            </span>
                            <span>${product.discount_price}</span>
                          </div>
                        ) : (
                          `$${product.price}`
                        )}
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenModal(product)}
                          className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition cursor-pointer inline-flex"
                        >
                          <Edit3 className="text-xs" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer inline-flex"
                        >
                          <Trash2 className="text-xs" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* نافذة الإضافة والتعديل (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto py-10">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative border border-gray-100 my-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 h-8 w-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition cursor-pointer"
            >
              <X className="text-sm" />
            </button>

            <h3 className="text-lg font-black text-[#0b3d2e] mb-6">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Product Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Premium Cotton Shirt"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              {/* الأسعار بنسبة الخصم والفئة */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="299.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Discount (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="99"
                    placeholder="e.g. 15"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(e.target.value)}
                    className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Category
                  </label>
                  <input
                    type="text"
                    placeholder="Electronics"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                  />
                </div>
              </div>

              {/* قسم إدارة الصور المتعددة */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Product Images (Add, Reorder, Delete)
                </label>

                <div className="flex gap-2">
                  <div className="relative flex-1 flex items-center">
                    <ImageIcon className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                    <input
                      type="url"
                      placeholder="Paste image URL..."
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-2 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0"
                  >
                    Add URL
                  </button>
                  <label className="bg-gray-50 hover:bg-gray-100 border border-dashed border-gray-300 text-gray-700 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1 shrink-0">
                    <Upload className="w-3 h-3 text-[#0b3d2e]" />
                    <span>{uploadingImage ? "..." : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-1 gap-2 max-h-44 overflow-y-auto p-2 bg-gray-50 rounded-xl border border-gray-200">
                    {images.map((imgUrl, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-white p-2 rounded-lg border border-gray-100 shadow-xs"
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <img
                            src={imgUrl}
                            alt={`Slide ${idx}`}
                            className="w-10 h-10 object-cover rounded-md border shrink-0"
                          />
                          <span className="text-[11px] font-mono text-gray-500 truncate max-w-xs">
                            {imgUrl}
                          </span>
                          {idx === 0 && (
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0">
                              Main
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveUp(idx)}
                            disabled={idx === 0}
                            className="p-1 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30 cursor-pointer"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveDown(idx)}
                            disabled={idx === images.length - 1}
                            className="p-1 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30 cursor-pointer"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            className="p-1 hover:bg-red-50 rounded text-red-600 cursor-pointer"
                            title="Delete Image"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* قسم الوصف (Description) */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Description (HTML Supported)
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => insertFormatting("h2")}
                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Heading2 className="w-3 h-3" /> Heading
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("bold")}
                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Bold className="w-3 h-3" /> Bold
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("ul")}
                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <List className="w-3 h-3" /> Bullet
                    </button>
                    <button
                      type="button"
                      onClick={() => insertFormatting("ol")}
                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <ListOrdered className="w-3 h-3" /> Numbered
                    </button>
                  </div>
                </div>

                <textarea
                  rows={5}
                  placeholder="Enter product details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="rounded-xl border border-gray-200 p-3 text-xs outline-none focus:border-[#0b3d2e] font-mono resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={loading || uploadingImage}
                className="w-full mt-4 bg-[#0b3d2e] text-white py-3 rounded-xl font-bold text-xs hover:bg-[#0f523d] transition shadow-md disabled:opacity-50 cursor-pointer"
              >
                {loading
                  ? "Saving..."
                  : editingProduct
                    ? "Update Product"
                    : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
