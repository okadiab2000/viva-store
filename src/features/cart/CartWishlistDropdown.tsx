import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaTrash, FaTimes } from "react-icons/fa";
import { type Product } from "@/hooks/useProducts";

type DropdownProps = {
  type: "cart" | "wishlist";
  items: Product[];
  onRemove: (id: string) => void;
};

export default function CartWishlistDropdown({
  type,
  items,
  onRemove,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isCart = type === "cart";
  const title = isCart ? "Shopping Cart" : "Wishlist";
  const linkPath = isCart ? "/cart" : "/wishlist";
  const Icon = isCart ? FaShoppingCart : FaHeart;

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
    <div className="relative" ref={dropdownRef}>
      {/* زر الأيقونة الذي يتم النقر عليه */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={title}
        className="relative flex flex-col items-center gap-1 text-gray-700 hover:text-[#0b3d2e] transition"
      >
        <div className="relative">
          <Icon className="text-xl" />
          {items.length > 0 && (
            <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#0b3d2e] text-[10px] font-bold text-white">
              {items.length}
            </span>
          )}
        </div>
        <span className="text-xs font-semibold">{title}</span>
      </button>

      {/* القائمة المندلة (Dropdown List) */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-white border border-gray-100 shadow-2xl z-50 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0b3d2e] px-4 py-3 text-white">
            <span className="font-bold text-sm">
              {title} ({items.length})
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition"
            >
              <FaTimes />
            </button>
          </div>

          {/* Items List */}
          <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 p-2">
            {items.length === 0 ? (
              <div className="py-8 text-center text-sm text-gray-400">
                Your {title.toLowerCase()} is empty.
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 py-3 px-2 hover:bg-gray-50 rounded-xl transition"
                >
                  <img
                    src={item.main_image}
                    alt={item.title}
                    className="h-12 w-12 rounded-lg object-contain bg-gray-100 p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                      {item.title}
                    </h4>
                    <span className="text-xs font-black text-[#0b3d2e]">
                      ${item.price}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="text-gray-400 hover:text-red-600 p-2 transition"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && (
            <div className="border-t border-gray-100 p-3 bg-gray-50">
              <Link
                to={linkPath}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-[#0b3d2e] py-2.5 text-xs font-bold text-white transition hover:bg-[#0f523d] shadow-sm"
              >
                View Full {title}
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
