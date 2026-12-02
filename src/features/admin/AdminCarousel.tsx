import { useState, useEffect } from "react";
import { supabase } from "@/services/supabase";
import {
  Plus,
  Trash2,
  Edit3,
  X,
  Image as ImageIcon,
  Upload,
} from "lucide-react";

export default function AdminCarousel() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<any>(null);

  // الحقول المحدثة بالكامل مع ألوان الزر والنصوص
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [badge, setBadge] = useState("FEATURED COLLECTION");
  const [buttonText, setButtonText] = useState("Shop Now");
  const [buttonLink, setButtonLink] = useState("/shop");
  const [imageUrl, setImageUrl] = useState("");
  const [bgColor, setBgColor] = useState("#0b3d2e");
  const [buttonBgColor, setButtonBgColor] = useState("#ffffff"); // ⬅️ لون الزر الجديد
  const [textColor, setTextColor] = useState("#ffffff"); // ⬅️ لون النصوص الجديد

  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("carousel_slides")
      .select("*")
      .order("display_order", { ascending: true });

    if (!error && data) setSlides(data);
    setLoading(false);
  };

  const handleOpenModal = (slide: any = null) => {
    if (slide) {
      setEditingSlide(slide);
      setTitle(slide.title || "");
      setSubtitle(slide.subtitle || "");
      setBadge(slide.badge || "FEATURED COLLECTION");
      setButtonText(slide.button_text || "Shop Now");
      setButtonLink(slide.button_link || "/shop");
      setImageUrl(slide.image_url || "");
      setBgColor(slide.bg_color || "#0b3d2e");
      setButtonBgColor(slide.button_bg_color || "#ffffff");
      setTextColor(slide.text_color || "#ffffff");
    } else {
      setEditingSlide(null);
      setTitle("");
      setSubtitle("");
      setBadge("FEATURED COLLECTION");
      setButtonText("Shop Now");
      setButtonLink("/shop");
      setImageUrl("");
      setBgColor("#0b3d2e");
      setButtonBgColor("#ffffff");
      setTextColor("#ffffff");
    }
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `carousel/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("products")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("products").getPublicUrl(filePath);
      setImageUrl(data.publicUrl);
    } catch (error: any) {
      alert("Error uploading image: " + error.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const slideData = {
      title,
      subtitle,
      badge,
      button_text: buttonText,
      button_link: buttonLink,
      image_url: imageUrl,
      bg_color: bgColor,
      button_bg_color: buttonBgColor,
      text_color: textColor,
      display_order: slides.length + 1,
    };

    if (editingSlide) {
      const { error } = await supabase
        .from("carousel_slides")
        .update(slideData)
        .eq("id", editingSlide.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase
        .from("carousel_slides")
        .insert([slideData]);
      if (error) alert(error.message);
    }

    setSubmitting(false);
    setIsModalOpen(false);
    fetchSlides();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this slide?")) return;
    const { error } = await supabase
      .from("carousel_slides")
      .delete()
      .eq("id", id);
    if (!error) {
      fetchSlides();
    } else {
      alert(error.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-[#0b3d2e]">
            Carousel Management
          </h2>
          <p className="text-xs text-gray-500">
            Customize your homepage slides, colors, and content.
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-[#0b3d2e] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#0f523d] transition cursor-pointer"
        >
          <Plus className="text-xs" /> Add New Slide
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-gray-500">Loading slides...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={slide.image_url}
                  alt={slide.title}
                  className="w-20 h-14 object-cover rounded-xl bg-gray-100"
                />
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                    {slide.badge}
                  </span>
                  <h4 className="font-bold text-gray-800 text-sm mt-1">
                    {slide.title}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-1">
                    {slide.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenModal(slide)}
                  className="p-2 rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 transition cursor-pointer"
                >
                  <Edit3 className="text-xs" />
                </button>
                <button
                  onClick={() => handleDelete(slide.id)}
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
                >
                  <Trash2 className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal النموذج */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto py-10">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative border border-gray-100 my-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 h-8 w-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition cursor-pointer"
            >
              <X className="text-sm" />
            </button>

            <h3 className="text-lg font-black text-[#0b3d2e] mb-6">
              {editingSlide ? "Edit Carousel Slide" : "Add New Slide"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Top Badge (e.g. FEATURED COLLECTION)
                </label>
                <input
                  type="text"
                  required
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Slide Main Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="Exclusive Season Deals & Offers"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Subtitle / Description
                </label>
                <input
                  type="text"
                  placeholder="Save big on top-rated products..."
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Button Text
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Explore Deals"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Button Link (Route)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="/deals"
                    value={buttonLink}
                    onChange={(e) => setButtonLink(e.target.value)}
                    className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">
                  Slide Image (URL or Upload)
                </label>
                <div className="space-y-2">
                  <div className="relative flex items-center">
                    <ImageIcon className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                    <input
                      type="url"
                      required
                      placeholder="https://images.unsplash.com/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e]"
                    />
                  </div>

                  <label className="flex items-center justify-center gap-2 border border-dashed border-gray-300 hover:border-[#0b3d2e] rounded-xl p-2 text-xs text-gray-600 cursor-pointer bg-gray-50 transition">
                    <Upload className="text-xs text-[#0b3d2e]" />
                    <span>
                      {uploadingImage ? "Uploading..." : "Upload Image File"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  {imageUrl && (
                    <div className="relative h-auto w-full rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center mt-2 shadow-sm">
                      <img
                        src={imageUrl}
                        alt="Slide Preview"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* قسم التحكم في الألوان الثلاثة (الخلفية، الزر، النصوص) */}
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Background
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-9 w-9 rounded-xl border border-gray-200 cursor-pointer p-0.5 bg-white shrink-0"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2 text-[11px] font-mono outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Button Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={buttonBgColor}
                      onChange={(e) => setButtonBgColor(e.target.value)}
                      className="h-9 w-9 rounded-xl border border-gray-200 cursor-pointer p-0.5 bg-white shrink-0"
                    />
                    <input
                      type="text"
                      value={buttonBgColor}
                      onChange={(e) => setButtonBgColor(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2 text-[11px] font-mono outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Text Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="h-9 w-9 rounded-xl border border-gray-200 cursor-pointer p-0.5 bg-white shrink-0"
                    />
                    <input
                      type="text"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2 text-[11px] font-mono outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || uploadingImage}
                className="w-full mt-4 bg-[#0b3d2e] text-white py-3 rounded-xl font-bold text-xs hover:bg-[#0f523d] transition shadow-md disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? "Saving..."
                  : editingSlide
                    ? "Update Slide"
                    : "Save Slide"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
