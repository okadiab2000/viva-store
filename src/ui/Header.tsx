import type { IconType } from "react-icons";
import {
  LuShoppingBag,
  LuLeaf,
  LuUser,
  LuHeart,
  LuShoppingCart,
} from "react-icons/lu";
import { Link, useSearchParams } from "react-router-dom";
import SearchInput from "./SearchInput";
import { useState, useRef, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { useCart } from "@/hooks/useContext";
import { FaTrash, FaTimes } from "react-icons/fa";
import { type Product } from "@/hooks/useProducts";
import { getProductPricing } from "@/utils/dealPricing";

type NavProps = {
  icon: IconType;
  label: string;
  count?: number;
  onClick?: () => void;
};

function NavAction({ icon: Icon, label, count, onClick }: NavProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex flex-col items-center gap-0.5 text-[#0b3d2e] transition hover:opacity-70"
    >
      <span className="relative">
        <Icon className="text-2xl sm:text-3xl" />
        {((count && count > 0) || count === 0) && (
          <span className="absolute -right-2 -top-2 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-[#0b3d2e] text-[10px] sm:text-xs font-semibold text-white">
            {count}
          </span>
        )}
      </span>
      <span className="text-[11px] sm:text-xs">{label}</span>
    </button>
  );
}

type DropdownWrapperProps = {
  type: "cart" | "wishlist";
  items: Product[];
  onRemove: (id: string) => void;
  icon: IconType;
  label: string;
  count: number;
};

function NavDropdown({
  type,
  items,
  onRemove,
  icon,
  label,
  count,
}: DropdownWrapperProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isCart = type === "cart";
  const title = isCart ? "Shopping Cart" : "Wishlist";
  const linkPath = isCart ? "/cart" : "/wishlist";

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
      <NavAction
        icon={icon}
        label={label}
        count={count}
        onClick={() => setIsOpen(!isOpen)}
      />

      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 sm:w-80 rounded-2xl bg-white border border-gray-100 shadow-2xl z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0b3d2e] px-4 py-3 text-white">
            <span className="font-bold text-sm">
              {title} ({items.length})
            </span>
            <button
              type="button"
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
              items.map((item) => {
                const pricing = getProductPricing(item);

                return (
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
                      {pricing.originalPrice > 0 ? (
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-xs font-black text-[#0b3d2e]">
                            ${pricing.finalPrice.toFixed(2)}
                          </span>
                          {pricing.isDealActive && (
                            <span className="text-[10px] text-gray-400 line-through">
                              ${pricing.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs font-black text-[#0b3d2e]">
                          Sold Out
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.id !== undefined) onRemove(item.id);
                      }}
                      aria-label="Remove item"
                      className="text-gray-400 hover:text-red-600 p-2 transition"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                );
              })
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

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [searchValue] = useDebounce(search, 500);

  const { cart, setCart, wishlist, setWishlist } = useCart();
  const cartCount = cart.length;
  const wishlistCount = wishlist?.length || 0;

  useEffect(() => {
    const currentSearchInUrl = searchParams.get("search") || "";

    if (searchValue !== currentSearchInUrl) {
      const newParams = new URLSearchParams(searchParams);
      if (searchValue.trim() !== "") {
        newParams.set("search", searchValue);
      } else {
        newParams.delete("search");
      }
      newParams.set("page", "1");

      setSearchParams(newParams);
    }
  }, [searchValue, searchParams, setSearchParams]);

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const removeFromWishlist = (id: string) => {
    if (setWishlist) {
      setWishlist((prev) =>
        (prev as Product[]).filter((item) => item.id !== id),
      );
    }
  };

  return (
    <header className="w-full bg-[#f7f6f3]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 md:flex-row md:items-center md:justify-between md:gap-6 md:py-5">
        {/* Top Row: Logo + Actions */}
        <div className="flex w-full items-center justify-between md:w-auto md:flex-1 md:gap-6">
          {/* Logo */}
          <Link
            to="/home"
            className="flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="relative flex h-11 w-10 sm:h-14 sm:w-12 items-center justify-center rounded-lg border-2 border-green-700 text-green-700">
              <LuShoppingBag className="absolute -top-2.5 sm:-top-3 text-xl sm:text-2xl" />
              <LuLeaf className="mt-1.5 sm:mt-2 text-xl sm:text-2xl" />
            </span>
            <span className="leading-none">
              <span className="block text-2xl sm:text-4xl font-light tracking-[0.15em] text-[#0b3d2e]">
                ViVA
              </span>
              <span className="mt-1 block text-[9px] sm:text-[10px] font-medium tracking-[0.28em] sm:tracking-[0.35em] text-[#0b3d2e]">
                LIVE BETTER
              </span>
            </span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden flex-1 md:block">
            <SearchInput
              search={search}
              searchValue={searchValue}
              setSearch={setSearch}
            />
          </div>

          {/* Actions */}
          <nav className="flex shrink-0 items-center gap-3 sm:gap-8">
            <Link to="/account">
              <NavAction icon={LuUser} label="Account" />
            </Link>

            {/* Wishlist with Dropdown */}
            <NavDropdown
              type="wishlist"
              items={wishlist || []}
              onRemove={removeFromWishlist}
              icon={LuHeart}
              label="Wishlist"
              count={wishlistCount}
            />

            {/* Cart with Dropdown */}
            <NavDropdown
              type="cart"
              items={cart}
              onRemove={removeFromCart}
              icon={LuShoppingCart}
              label="Cart"
              count={cartCount}
            />
          </nav>
        </div>

        {/* Mobile Search Row */}
        <div className="w-full md:hidden">
          <SearchInput
            search={search}
            searchValue={searchValue}
            setSearch={setSearch}
          />
        </div>
      </div>
    </header>
  );
}
