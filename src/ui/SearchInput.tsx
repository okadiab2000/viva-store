import useProducts from "@/hooks/useProducts";
import { LuSearch } from "react-icons/lu";
import { FaDeleteLeft } from "react-icons/fa6";
import { Link } from "react-router-dom"; // 1. استيراد useSearchParams

function SearchInput({
  search,
  searchValue,
  setSearch,
}: {
  search: string;
  searchValue: string;
  setSearch: any;
}) {
  const { data, isLoading } = useProducts(searchValue);
  // const navigate = useNavigate();
  // const [searchParams, setSearchParams] = useSearchParams(); // 2. تعريف الـ searchParams

  return (
    <div className="hidden max-w-2xl flex-1 items-center rounded-2xl bg-white shadow-sm md:flex relative">
      <input
        type="text"
        value={search}
        placeholder="Search products, brands and more..."
        className="h-14 flex-1 bg-transparent px-6 text-sm text-gray-700 outline-none placeholder:text-gray-400"
        onChange={(e) => setSearch(e.target.value)}
      />
      <span
        className="absolute top-5 cursor-pointer right-23 text-gray-400 hover:text-gray-600"
        onClick={() => search !== "" && setSearch("")}
      >
        <FaDeleteLeft />
      </span>
      <button
        aria-label="Search"
        className="flex cursor-pointer h-14 w-20 items-center justify-center rounded-2xl bg-[#0b3d2e] text-2xl text-white transition hover:bg-[#0f523d]"
      >
        <LuSearch />
      </button>

      {/* Dropdown Menu */}
      {search && (
        <div className="absolute left-0 right-0 top-[110%] max-h-[350px] overflow-y-auto rounded-2xl bg-white p-3 shadow-xl border border-gray-100 z-50 divide-y divide-gray-50">
          {isLoading ? (
            <p className="py-6 text-center text-xs text-gray-400">
              Searching...
            </p>
          ) : data?.products && data.products.length > 0 ? (
            data.products.map((product: any) => {
              // 🔍 استخراج الصورة بأمان تام بجميع الطرق المحتملة
              const productImage =
                Array.isArray(product.images) && product.images.length > 0
                  ? product.images[0]
                  : product.main_image ||
                    product.image ||
                    "https://via.placeholder.com/150";

              const productId = product.id;

              return (
                <Link
                  key={productId}
                  className={`${!product.price && "grayscale"} flex items-center gap-3 p-2.5 rounded-xl transition hover:bg-gray-50 cursor-pointer`}
                  onClick={() => {
                    setSearch("");
                  }}
                  to={`/shop/${productId}`}
                >
                  {/* Product Image */}
                  <img
                    src={productImage}
                    alt={product.title}
                    className="h-12 w-12 rounded-lg object-cover bg-gray-50 p-1 flex-shrink-0 border border-gray-100"
                  />

                  {/* Product Details */}
                  <div className="flex flex-col flex-1">
                    <p className="text-xs font-medium text-gray-800 line-clamp-1">
                      {product.title}
                    </p>
                    {product.price ? (
                      <span className="text-xs font-bold text-[#0b3d2e] mt-0.5">
                        ${product.price}
                        {product.discount > 0 && (
                          <span className="text-red-500 font-normal ml-1">
                            (-{product.discount}%)
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-red-800 mt-0.5">
                        Sold Out
                      </span>
                    )}
                  </div>
                </Link>
              );
            })
          ) : (
            <p className="py-6 text-center text-xs text-gray-400">
              No products match your search.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchInput;
