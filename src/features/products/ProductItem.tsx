import { useEffect, useState } from "react";
import { useCart } from "@/hooks/useContext";
import type { Product } from "@/services/productService";
import { getProductPricing } from "@/utils/dealPricing";
import { FaRegHeart, FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

function ProductItem({ product }: { product: Product }) {
  const { cart, wishlist, setWishlist, addToCart } = useCart();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isInWishlist = wishlist?.some((item: any) => item.id === product.id);
  const isInCart = cart?.some((item: any) => item.id === product.id);

  const pricing = getProductPricing(product);
  const isDealLive =
    pricing.isDealActive &&
    (!pricing.expiresAt || new Date(pricing.expiresAt).getTime() > now);

  const displayPrice = isDealLive ? pricing.finalPrice : pricing.originalPrice;
  const legacyDiscountBadge =
    !isDealLive && product.price && product.discount ? product.discount : null;

  return (
    <div
      key={product.id}
      className={`${
        !product.price && "grayscale"
      } group relative flex flex-col justify-between rounded-2xl bg-[#f9f9f9] p-4 transition hover:shadow-md border border-gray-100`}
    >
      <button
        onClick={() => {
          setWishlist((prev: any[]) => {
            if (isInWishlist) {
              return prev.filter((item) => item.id !== product.id);
            }
            return [...prev, product];
          });
        }}
        aria-label="Add to Wishlist"
        className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-600 shadow-md transition hover:bg-[#0b3d2e] hover:text-white cursor-pointer"
      >
        {isInWishlist ? (
          <FaHeart className="text-sm text-rose-600" />
        ) : (
          <FaRegHeart className="text-sm" />
        )}
      </button>

      {product.price && isDealLive ? (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600">
          -{pricing.discountPercent}% OFF
        </span>
      ) : (
        product.price &&
        legacyDiscountBadge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600">
            {legacyDiscountBadge}
          </span>
        )
      )}

      <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
        <img
          src={product.main_image}
          alt={product.title}
          className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-1">
        <Link
          to={`/shop/${product.id}`}
          className="line-clamp-2 text-xs font-medium min-h-8 text-gray-800"
        >
          {product.title}
        </Link>

        <div className="flex items-center gap-1 text-xs text-gray-500 my-1">
          <div className="flex text-amber-400 text-[10px]">
            {[...Array(5)].map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <span>
            {product.avg_rating ? product.avg_rating : " "} (
            {product.reviews_count ?? 0} reviews)
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex flex-col">
            {product.price ? (
              <span className="text-sm font-bold text-[#01821b]">
                ${Number(displayPrice).toFixed(2)}
              </span>
            ) : (
              <span className="text-sm font-bold text-red-800">Sold out</span>
            )}
            {product.price && isDealLive && (
              <span className="text-xs text-red-500 line-through">
                ${Number(pricing.originalPrice).toFixed(2)}
              </span>
            )}
          </div>

          {product.price && (
            <>
              {isInCart ? (
                <span className="text-xs font-bold text-green-600 px-2 py-1">
                  Added
                </span>
              ) : (
                <button
                  onClick={() => {
                    addToCart({
                      ...(product as any),
                      price: displayPrice,
                    });
                  }}
                  aria-label="Add to cart"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0d3d0b] text-white shadow-sm transition hover:bg-opacity-90 cursor-pointer"
                >
                  <FaShoppingCart size={12} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
