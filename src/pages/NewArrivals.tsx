import { Link } from "react-router-dom";
import useProducts from "@/hooks/useProducts";
import { ClipLoader } from "react-spinners";
import { FaRegHeart, FaStar, FaShoppingCart } from "react-icons/fa";
import { useCart } from "@/hooks/useContext";

export default function NewArrivals() {
  const { data, isLoading, isError } = useProducts();

  // Get the latest products (e.g., first 8 products)
  const products = data?.products?.slice(0, 8) || [];

  const { setWishlist } = useCart();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-32">
        <ClipLoader color="#0b3d2e" size={50} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-20 text-center text-red-500 font-semibold">
        An error occurred while loading new arrivals.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      {/* Section Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <span className="rounded-full bg-[#0b3d2e]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b3d2e] mb-3">
          New Arrivals
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Discover Our Latest Featured Products
        </h2>
        <p className="text-gray-500 mt-2 max-w-md text-sm md:text-base">
          A carefully curated selection to meet all your needs with the best
          quality and latest trends.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => {
          const originalPrice = Math.floor(
            (Number(product.price) / 100) * 20 + Number(product.price),
          );

          return (
            <div
              key={product.id}
              className={` group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${!product.price && "grayscale"}`}
            >
              {/* Product Image & Wishlist Button */}
              <div className="relative h-64 w-full overflow-hidden bg-gray-50 p-4 flex items-center justify-center">
                <button
                  onClick={() =>
                    setWishlist((prevProduct) => {
                      const newList = [...prevProduct, product];
                      return newList;
                    })
                  }
                  aria-label="Add to Wishlist"
                  className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-md text-gray-600 shadow-md transition hover:bg-[#0b3d2e] hover:text-white"
                >
                  <FaRegHeart className="text-sm" />
                </button>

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

              {/* Product Info */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                    <FaStar />
                    <span className="font-semibold text-gray-700">
                      {product.avg_rating ?? "4.8"}
                    </span>
                    <span className="text-gray-400">
                      ({product.reviews_count ?? 12})
                    </span>
                  </div>

                  <Link to={`/shop/${product.id}`}>
                    <h3 className="font-bold text-[#0b3d2e] line-clamp-1 group-hover:text-[#0f523d] transition">
                      {product.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                    {product.brand || "Viva Collection"}
                  </p>
                </div>

                {/* Price and Details Button */}
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
                  {product.price ? (
                    <div className="flex flex-col">
                      <span className="text-lg font-black text-[#01821b]">
                        ${product.price}
                      </span>
                      <span className="text-xs text-[#aa0000] line-through">
                        ${originalPrice}
                      </span>
                    </div>
                  ) : (
                    <p>Sold Out</p>
                  )}

                  {product.price && (
                    <Link
                      to={`/shop/${product.id}`}
                      className={` flex items-center gap-2 rounded-xl bg-[#0b3d2e]/10 px-4 py-2.5 text-xs font-bold text-[#0b3d2e] transition hover:bg-[#0b3d2e] hover:text-white`}
                    >
                      <FaShoppingCart />
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
