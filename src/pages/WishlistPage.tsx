import { Link } from "react-router-dom";
import { FaHeart, FaTrash, FaShoppingCart, FaArrowRight } from "react-icons/fa";
import { useCart } from "@/hooks/useContext";
import { type Product } from "@/hooks/useProducts";
import { getProductPricing } from "@/utils/dealPricing";

export default function WishlistPage() {
  const { setCart, wishlist, setWishlist } = useCart();

  const removeWishlist = (id: string) => {
    if (setWishlist) {
      setWishlist((prev) =>
        (prev as Product[]).filter((item) => item.id !== id),
      );
    }
  };

  const moveToCart = (product: Product) => {
    const pricing = getProductPricing(product);
    const effectivePrice = pricing.isDealActive
      ? pricing.finalPrice
      : pricing.originalPrice;

    setCart((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev;
      return [
        ...prev,
        {
          ...(product as any),
          price: effectivePrice,
          quantity: 1,
        },
      ];
    });
    removeWishlist(product.id);
  };

  const currentWishlist: Product[] = wishlist || [];

  if (currentWishlist.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-24 text-center">
        <div className="flex justify-center mb-6 text-rose-300">
          <FaHeart className="text-6xl" />
        </div>
        <h1 className="text-3xl font-black text-[#0b3d2e] mb-3">
          Your Wishlist is Empty
        </h1>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto text-sm">
          Save your favorite items here so you can easily find and buy them
          later.
        </p>
        <Link
          to="/home"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0b3d2e] px-8 py-4 font-bold text-white transition hover:bg-[#0f523d] shadow-lg"
        >
          <span>Explore Products</span>
          <FaArrowRight className="text-xs" />
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e] mb-8">
        My Wishlist ({currentWishlist.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {currentWishlist.map((product: Product) => {
          const pricing = getProductPricing(product);
          const displayPrice = pricing.isDealActive
            ? pricing.finalPrice
            : pricing.originalPrice;

          return (
            <div
              key={product.id}
              className={`${product.price ? "" : "grayscale "} group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden bg-gray-50 p-4 flex items-center justify-center">
                <button
                  onClick={() => removeWishlist(product.id)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-600 shadow-md transition hover:bg-red-600 hover:text-white cursor-pointer"
                >
                  <FaTrash className="text-xs" />
                </button>

                {product.price && pricing.isDealActive && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-600">
                    -{pricing.discountPercent}% OFF
                  </span>
                )}

                <Link
                  to={`/shop/${product.id}`}
                  className="h-full w-full flex items-center justify-center"
                >
                  <img
                    src={product.main_image}
                    alt={product.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <Link to={`/shop/${product.id}`}>
                    <h3 className="font-bold text-[#0b3d2e] line-clamp-1 group-hover:text-[#0f523d] transition">
                      {product.title}
                    </h3>
                  </Link>
                  {product.price ? (
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-lg font-black text-[#01821b]">
                        ${Number(displayPrice).toFixed(2)}
                      </span>
                      {pricing.isDealActive && (
                        <span className="text-xs text-red-500 line-through">
                          ${Number(pricing.originalPrice).toFixed(2)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-lg font-black text-[#01821b] mt-2 block">
                      Sold Out
                    </span>
                  )}
                </div>

                <button
                  disabled={!product.price}
                  onClick={() => moveToCart(product)}
                  className={`mt-4 flex items-center justify-center gap-2 rounded-xl ${product.price ? "bg-[#0b3d2e] cursor-pointer" : "grayscale cursor-not-allowed"} py-3 text-xs font-bold text-white transition hover:bg-[#0f523d] shadow-md`}
                >
                  <FaShoppingCart />
                  <span>Move to Cart</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
