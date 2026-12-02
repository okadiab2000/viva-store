import { useState, useRef, useEffect } from "react";
import { FaBars, FaChevronDown, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { supabase } from "@/services/supabase"; // تأكد من استيراد الـ supabase client

export default function CategoriesDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // جلب كل الأقسام الفريدة مرة واحدة عند تحميل المكون لكي لا تتغير أبداً عند الفلترة
  useEffect(() => {
    async function fetchAllCategories() {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("sub_category_1");

        if (!error && data) {
          const uniqueCategories = Array.from(
            new Set(
              data
                .map((item: any) => item.sub_category_1)
                .filter((cat): cat is string => Boolean(cat)),
            ),
          );
          setCategories(uniqueCategories);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    }

    fetchAllCategories();
  }, []);

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* زر "All Categories" */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 rounded-full bg-[#0b3d2e] px-6 py-3.5 text-white shadow-md transition hover:bg-[#0f523d]"
      >
        <FaBars className="text-sm" />
        <span className="font-bold text-sm">All Categories</span>
        <FaChevronDown
          className={`text-xs transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* القائمة المنسدلة (Dropdown List) */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-gray-100 shadow-2xl z-50 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0b3d2e] px-4 py-3 text-white">
            <span className="font-bold text-sm">Categories</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition"
            >
              <FaTimes />
            </button>
          </div>

          {/* Categories List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-gray-50 p-2">
            {categories.length === 0 ? (
              <div className="py-6 text-center text-xs text-gray-400">
                Loading categories...
              </div>
            ) : (
              categories.map((category, index) => (
                <Link
                  key={index}
                  to={`/shop?category=${encodeURIComponent(category)}`}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-[#0b3d2e]/10 hover:text-[#0b3d2e] rounded-xl transition"
                >
                  {category}
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
