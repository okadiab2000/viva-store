import { useState, useEffect } from "react";
import {
  FaStore,
  FaPlus,
  FaBox,
  FaTrash,
  FaEdit,
  FaEye,
  FaSignOutAlt,
  FaCloudUploadAlt,
  FaPercent,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import { supabase } from "@/services/supabase";
import { useNavigate } from "react-router-dom";

export default function SupplierDashboard({ profile }: { profile: any }) {
  const navigate = useNavigate();

  const [products, setProducts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("0");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  // إدارة الصور القديمة والجديدة
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchSupplierProducts();
  }, [profile.id]);

  const fetchSupplierProducts = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("supplier_id", profile.id);

    if (!error && data) {
      setProducts(data);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/account");
  };

  // دوال إعادة ترتيب وحذف الصور القديمة أثناء التعديل
  const moveExistingImage = (index: number, direction: "up" | "down") => {
    const newImages = [...existingImages];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newImages.length) return;
    const [movedItem] = newImages.splice(index, 1);
    newImages.splice(targetIndex, 0, movedItem);
    setExistingImages(newImages);
  };

  const removeExistingImage = (index: number) => {
    setExistingImages(existingImages.filter((_, i) => i !== index));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      let uploadedImageUrls: string[] = [];

      // 1. رفع الصور الجديدة إن وجدت
      if (imageFiles.length > 0) {
        for (const file of imageFiles) {
          const fileExt = file.name.split(".").pop();
          const fileName = `${Math.random()}.${fileExt}`;
          const filePath = `${profile.id}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from("products")
            .upload(filePath, file);

          if (uploadError) throw uploadError;

          const { data: publicURLData } = supabase.storage
            .from("products")
            .getPublicUrl(filePath);

          uploadedImageUrls.push(publicURLData.publicUrl);
        }
      }

      const originalPrice = parseFloat(price) || 0;
      const discountPercent = parseFloat(discount) || 0;
      const finalPrice =
        originalPrice - (originalPrice * discountPercent) / 100;

      // 2. دمج الصور القديمة المتبقية مع الصور الجديدة المرفوعة حديثاً
      const finalImagesList = [...existingImages, ...uploadedImageUrls];

      if (editingProductId) {
        const updateData: any = {
          title,
          price: finalPrice,
          discount: discountPercent,
          description,
          sub_category_1: category,
          images: finalImagesList,
        };

        const { error: updateError } = await supabase
          .from("products")
          .update(updateData)
          .eq("id", editingProductId);

        if (updateError) throw updateError;

        setSuccessMsg("Product updated successfully!");
        setEditingProductId(null);
      } else {
        const { error: insertError } = await supabase.from("products").insert([
          {
            title,
            price: finalPrice,
            discount: discountPercent,
            description,
            sub_category_1: category,
            images: finalImagesList,
            supplier_id: profile.id,
          },
        ]);

        if (insertError) throw insertError;
        setSuccessMsg("Product added successfully!");
      }

      // إعادة تعيين الحقول
      setTitle("");
      setPrice("");
      setDiscount("0");
      setDescription("");
      setCategory("");
      setImageFiles([]);
      setExistingImages([]);

      fetchSupplierProducts();
    } catch (err: any) {
      setErrorMsg(err.message || "Error saving product");
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (prod: any) => {
    setEditingProductId(prod.id);
    setTitle(prod.title || "");
    setPrice(
      prod.price
        ? (prod.price / (1 - (prod.discount || 0) / 100)).toFixed(2)
        : "",
    );
    setDiscount(prod.discount ? prod.discount.toString() : "0");
    setDescription(prod.description || "");
    setCategory(prod.sub_category_1 || "");

    // تحميل الصور الحالية للمنتج لتتمكن من معاينتها وترتيبها أو حذفها
    let imgs = prod.images || [];
    if (typeof imgs === "string") {
      imgs = imgs.split("~").map((i: string) => i.trim());
    }
    setExistingImages(imgs);
    setImageFiles([]);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productId);

    if (error) {
      alert("Error deleting product");
    } else {
      fetchSupplierProducts();
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0b3d2e] text-white text-2xl font-bold shadow-md">
            <FaStore />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
              Supplier Dashboard
            </span>
            <h1 className="text-2xl font-black text-gray-900 mt-1">
              Welcome, {profile?.full_name || "Supplier"}!
            </h1>
            <p className="text-gray-400 text-xs">{profile?.email}</p>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-600 font-bold text-xs transition hover:bg-red-100"
        >
          <FaSignOutAlt />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 text-lg">
            <FaBox />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold">My Products</p>
            <h3 className="text-xl font-black text-gray-800">
              {products.length}
            </h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <FaPlus className="text-[#0b3d2e]" />
            <h2 className="text-lg font-bold text-gray-900">
              {editingProductId
                ? "Edit Product & Manage Images"
                : "Add New Product (Multiple Images)"}
            </h2>
          </div>
          {editingProductId && (
            <button
              onClick={() => {
                setEditingProductId(null);
                setTitle("");
                setPrice("");
                setDiscount("0");
                setDescription("");
                setCategory("");
                setExistingImages([]);
                setImageFiles([]);
              }}
              className="text-xs font-bold text-red-500 hover:underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {successMsg && (
          <div className="mb-6 p-3 rounded-xl bg-green-50 text-green-700 text-xs font-bold text-center">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={handleSaveProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Product Title
            </label>
            <input
              minLength={20}
              type="text"
              placeholder="e.g. Organic Coffee"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              placeholder="49.99"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Discount (%)
            </label>
            <div className="relative flex items-center">
              <FaPercent className="absolute left-4 text-gray-400 text-xs" />
              <input
                type="number"
                placeholder="0"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="w-full rounded-xl border border-gray-200 p-3.5 pl-11 text-sm outline-none focus:border-[#0b3d2e]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Category
            </label>
            <input
              minLength={5}
              type="text"
              placeholder="e.g. Grocery"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Description
            </label>
            <textarea
              required
              minLength={100}
              placeholder="Write product description here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
            />
          </div>

          {/* قسم عرض وترتيب الصور الحالية أثناء التعديل */}
          {editingProductId && existingImages.length > 0 && (
            <div className="md:col-span-2 flex flex-col gap-2 bg-gray-50 p-4 rounded-xl border border-gray-200">
              <label className="text-xs font-bold text-gray-700 uppercase">
                Existing Images (Reorder or Remove): First image is the main
                cover.
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {existingImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="relative bg-white p-2 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center gap-2"
                  >
                    <img
                      src={imgUrl}
                      alt="Product"
                      className="h-24 w-full object-cover rounded-lg"
                    />
                    <span className="text-[10px] font-bold text-gray-500">
                      #{idx + 1} {idx === 0 ? "(Main)" : ""}
                    </span>
                    <div className="flex items-center gap-1 w-full justify-between">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveExistingImage(idx, "up")}
                          className="p-1 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-30 text-xs"
                          title="Move Left"
                        >
                          <FaArrowUp className="rotate-[-90deg]" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === existingImages.length - 1}
                          onClick={() => moveExistingImage(idx, "down")}
                          className="p-1 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-30 text-xs"
                          title="Move Right"
                        >
                          <FaArrowDown className="rotate-[-90deg]" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeExistingImage(idx)}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded text-xs"
                        title="Remove Image"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              {editingProductId ? "Add More Images" : "Upload Multiple Images"}
            </label>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-[#0b3d2e] transition bg-gray-50">
              <FaCloudUploadAlt className="text-3xl text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-600">
                {imageFiles.length > 0
                  ? `${imageFiles.length} new files selected`
                  : "Click to select multiple product images"}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) =>
                  e.target.files && setImageFiles(Array.from(e.target.files))
                }
                className="hidden"
              />
            </label>
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0b3d2e] py-4 text-center font-bold text-white shadow-lg transition hover:bg-[#0f523d] disabled:opacity-50"
            >
              {loading
                ? "Saving..."
                : editingProductId
                  ? "Update Product"
                  : "Publish Product"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-6">
          Manage My Products
        </h2>
        {products.length === 0 ? (
          <p className="text-gray-400 text-xs text-center py-6">
            No products added yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="border border-gray-100 rounded-2xl p-4 flex flex-col justify-between bg-gray-50/50"
              >
                <div>
                  <img
                    src={prod.images?.[0] || "https://via.placeholder.com/150"}
                    alt={prod.title}
                    className="w-full h-36 object-cover rounded-xl mb-3"
                  />
                  <h3 className="font-bold text-gray-800 text-sm">
                    {prod.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    ${Number(prod.price).toFixed(2)}{" "}
                    {prod.discount > 0 && (
                      <span className="text-red-500 font-bold ml-1">
                        (-{prod.discount}%)
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 mt-4">
                  <button
                    onClick={() => navigate(`/shop/${prod.id}`)}
                    className="flex-1 flex items-center justify-center gap-1 bg-blue-50 text-blue-600 font-bold text-[11px] py-2.5 rounded-xl transition hover:bg-blue-100"
                    title="Go to Product"
                  >
                    <FaEye />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleStartEdit(prod)}
                    className="flex-1 flex items-center justify-center gap-1 bg-amber-50 text-amber-600 font-bold text-[11px] py-2.5 rounded-xl transition hover:bg-amber-100"
                  >
                    <FaEdit />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(prod.id)}
                    className="flex-1 flex items-center justify-center gap-1 bg-red-50 text-red-600 font-bold text-[11px] py-2.5 rounded-xl transition hover:bg-red-100"
                  >
                    <FaTrash />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
