import { Link } from "react-router-dom";
import {
  FaTrash,
  FaShoppingBag,
  FaArrowRight,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import { useCart } from "@/hooks/useContext"; // مسار الـ Hook الخاص بك
import { type Product } from "@/hooks/useProducts";
import { getProductPricing } from "@/utils/dealPricing";
import CheckoutModal from "@/features/cart/CheckoutModal";
import { useState } from "react";

// تحديد نوع المنتج داخل السلة ليتضمن الكمية (Quantity)
type CartItem = Product & {
  quantity: number;
};

export default function CartPage() {
  const { cart, setCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Increase Product Quantity
  const increaseQuantity = (id: string) => {
    setCart((prev) =>
      (prev as CartItem[]).map((item) =>
        item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item,
      ),
    );
  };

  // Decrease Product
  const decreaseQuantity = (id: string) => {
    setCart((prev) =>
      (prev as CartItem[]).map((item) =>
        item.id === id && (item.quantity || 1) > 1
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item,
      ),
    );
  };

  // Delete one product
  const removeItem = (id: string) => {
    setCart((prev) => (prev as CartItem[]).filter((item) => item.id !== id));
  };

  // Calculate all prices using active deal pricing if still valid
  const subtotal = (cart as CartItem[]).reduce(
    (sum: number, item: CartItem) => {
      const pricing = getProductPricing(item);
      return sum + pricing.finalPrice * (item.quantity || 1);
    },
    0,
  );
  const shipping = subtotal > 0 ? 15.0 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-24 text-center">
        <div className="flex justify-center mb-6 text-gray-300">
          <FaShoppingBag className="text-6xl" />
        </div>
        <h1 className="text-3xl font-black text-[#0b3d2e] mb-3">
          Your Cart is Empty
        </h1>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto text-sm">
          Looks like you haven't added anything to your cart yet. Explore our
          products and find something you love.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0b3d2e] px-8 py-4 font-bold text-white transition hover:bg-[#0f523d] shadow-lg"
        >
          <span>Start Shopping</span>
          <FaArrowRight className="text-xs" />
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e] mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Products List */}
        <div className="lg:col-span-2 space-y-4">
          {(cart as CartItem[]).map((item) => {
            const pricing = getProductPricing(item);
            const qty = item.quantity || 1;

            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.main_image}
                    alt={item.title}
                    className="h-20 w-20 rounded-xl object-contain bg-gray-50 p-2"
                  />
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-800 text-sm md:text-base line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-black text-[#0b3d2e]">
                        ${(pricing.finalPrice * qty).toFixed(2)}
                      </span>
                      {pricing.isDealActive && (
                        <>
                          <span className="text-xs text-gray-400 line-through">
                            ${(pricing.originalPrice * qty).toFixed(2)}
                          </span>
                          <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                            -{pricing.discountPercent}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity & Delete */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5">
                    <button
                      onClick={() => {
                        if (item.id !== undefined) decreaseQuantity(item.id);
                      }}
                      className="text-gray-500 hover:text-[#0b3d2e] p-1 cursor-pointer"
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="px-4 font-bold text-sm text-[#0b3d2e]">
                      {qty}
                    </span>
                    <button
                      onClick={() => {
                        if (item.id !== undefined) increaseQuantity(item.id);
                      }}
                      className="text-gray-500 hover:text-[#0b3d2e] p-1 cursor-pointer"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      if (item.id !== undefined) removeItem(item.id);
                    }}
                    aria-label="Remove item"
                    className="text-gray-400 hover:text-red-600 transition p-2 cursor-pointer"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-6 md:p-8 h-fit">
          <h2 className="text-xl font-extrabold text-[#0b3d2e] mb-6 pb-4 border-b border-gray-100">
            Order Summary
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-bold text-gray-800">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping Fee</span>
              <span className="font-bold text-gray-800">
                ${shipping.toFixed(2)}
              </span>
            </div>
            <div className="pt-4 border-t border-gray-100 flex justify-between text-base font-black text-[#0b3d2e]">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(true)}
            className="w-full mt-8 rounded-xl bg-[#0b3d2e] py-4 text-center font-bold text-white shadow-lg transition hover:bg-[#0f523d] cursor-pointer"
          >
            Proceed to Checkout
          </button>
        </div>

        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          totalAmount={total}
          onSuccess={() => {
            setCart([]);
            console.log("Order placed successfully & cart cleared!");
          }}
        />
      </div>
    </main>
  );
}
