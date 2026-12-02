import { useParams } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import useProducts from "@/hooks/useProducts";
import { ClipLoader } from "react-spinners";
import { useCart } from "@/hooks/useContext";
import { getProductPricing } from "@/utils/dealPricing";
import { Clock } from "lucide-react";

function formatDealCountdown(
  expiresAt: string | null,
  now: number,
): string | null {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt).getTime() - now;
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `Ends in ${days}d ${String(hours).padStart(2, "0")}:${String(
      minutes,
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  return `Ends in ${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0",
  )}:${String(seconds).padStart(2, "0")}`;
}

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, isError } = useProducts(id);

  // Product quantity & live countdown timestamp
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const productData = Array.isArray(data)
    ? data[0]
    : data?.products?.[0] || data;
  const { cart, setCart } = useCart();

  // التحقق مما إذا كان المنتج الحالي موجوداً في العربة أم لا
  const productId = productData?.id || id;
  const isItemInCart = cart.some((item: any) => item.id === productId);

  const {
    title = "",
    main_image = "",
    description = "",
    uniq_id = "",
    images = [],
    reviews_count = 0,
    price = 0,
    discount_price = null,
  } = productData || {};

  // 🔍 معالجة الصور بذكاء
  const allImages = useMemo(() => {
    let list: string[] = [];

    if (Array.isArray(images) && images.length > 0) {
      list = images;
    } else if (typeof images === "string" && images.trim() !== "") {
      list = images.split("~");
    }

    if (main_image && !list.includes(main_image)) {
      list = [main_image, ...list];
    }

    return list.length > 0 ? list : ["https://via.placeholder.com/150"];
  }, [images, main_image]);

  function decodeHtml(html: string) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }

  const cleanDescription = decodeHtml(description || "");

  // تحميل الصورة الافتراضية عند جاهزية البيانات
  useEffect(() => {
    if (allImages.length > 0) {
      setSelectedImage(allImages[0]);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="py-20 text-center text-lg font-semibold text-[#0b3d2e]">
        <ClipLoader color="#36d7b7" size={46} />
      </div>
    );
  }

  if (isError || !productData) {
    return (
      <div className="py-20 text-center text-lg font-semibold text-red-500">
        Sorry, this product could not be found, or an error occurred while
        loading.
      </div>
    );
  }

  // حساب السعر الفعّال مع مراعاة انتهاء صلاحية العرض لحظياً
  const dealPricing = getProductPricing(productData);
  const isDealStillLive =
    dealPricing.isDealActive &&
    (!dealPricing.expiresAt || new Date(dealPricing.expiresAt).getTime() > now);

  const dealCountdown = isDealStillLive
    ? formatDealCountdown(dealPricing.expiresAt, now)
    : null;

  const numericPrice = Number(price) || 0;
  const legacyDiscount =
    discount_price !== null &&
    discount_price !== undefined &&
    Number(discount_price) > 0
      ? Number(discount_price)
      : null;

  const hasActiveOffer =
    isDealStillLive ||
    (legacyDiscount !== null && legacyDiscount < numericPrice);

  const effectivePrice = isDealStillLive
    ? dealPricing.finalPrice
    : legacyDiscount !== null && legacyDiscount < numericPrice
      ? legacyDiscount
      : numericPrice;

  const handleCartAction = () => {
    setCart((prevCart: any[]) => {
      if (isItemInCart) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return [
          ...prevCart,
          { ...productData, id: productId, quantity, price: effectivePrice },
        ];
      }
    });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Images Section */}
        <div className="flex flex-col gap-4">
          <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-gray-50 border border-gray-200 shadow-sm h-125 p-4">
            {dealCountdown && (
              <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-xl bg-[#0b3d2e]/90 px-3 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-xs">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                <span>{dealCountdown}</span>
              </div>
            )}

            <img
              src={selectedImage || allImages[0]}
              alt={title}
              className="max-h-full max-w-full object-contain transition-all duration-300"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {allImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  selectedImage === img
                    ? "border-[#0b3d2e]"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${index}`}
                  className="h-20 w-20 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details and Purchase Information Section */}
        <div className="flex flex-col justify-start gap-6">
          <div>
            <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e]">
              Product ID: {uniq_id || productId}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#0b3d2e]">
              {title}
            </h1>
          </div>

          {/* rate */}
          <div className="flex items-center gap-2">
            <div className="flex text-amber-400 text-lg">{"★".repeat(5)}</div>
            <span className="text-sm font-medium text-gray-500">
              ({reviews_count ?? 0})
            </span>
          </div>

          {/* Prices */}
          {numericPrice > 0 && (
            <div className="flex items-baseline gap-4">
              {hasActiveOffer ? (
                <>
                  <span className="text-3xl font-black text-[#01821b]">
                    ${effectivePrice.toFixed(2)}
                  </span>
                  <span className="text-lg line-through text-red-500">
                    ${numericPrice.toFixed(2)}
                  </span>
                  {isDealStillLive && (
                    <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600">
                      -{dealPricing.discountPercent}% OFF
                    </span>
                  )}
                </>
              ) : (
                <span className="text-3xl font-black text-[#01821b]">
                  ${numericPrice.toFixed(2)}
                </span>
              )}
            </div>
          )}

          {/* Description with full HTML styling support */}
          <div
            className="space-y-3 text-gray-600 text-sm md:text-base leading-relaxed 
                [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#0b3d2e] [&_h2]:mt-4 [&_h2]:mb-2
                [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0b3d2e] [&_h3]:mt-3 [&_h3]:mb-1
                [&_strong]:font-bold [&_strong]:text-[#0b3d2e]
                [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-1 [&_ul]:my-2
                [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-1 [&_ol]:my-2
                [&_li]:text-gray-600
                [&_p]:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: cleanDescription }}
          />

          <hr className="border-gray-200" />

          {/*Quantity and Cart buttons*/}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {numericPrice > 0 && (
              <div className="flex items-center rounded-xl border border-gray-300 bg-white px-3 py-2">
                <button
                  onClick={() => {
                    setQuantity((q) => Math.max(1, q - 1));
                  }}
                  className="px-3 text-xl font-bold text-gray-600 hover:text-[#0b3d2e]"
                >
                  -
                </button>
                <span className="px-4 font-bold text-[#0b3d2e]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 text-xl font-bold text-gray-600 hover:text-[#0b3d2e]"
                >
                  +
                </button>
              </div>
            )}

            <button
              onClick={handleCartAction}
              disabled={!numericPrice}
              className={`${
                !numericPrice
                  ? "bg-gray-700 cursor-not-allowed"
                  : isItemInCart
                    ? "bg-red-600 hover:bg-red-700 cursor-pointer"
                    : "bg-[#0b3d2e] hover:bg-[#0f523d] cursor-pointer"
              } flex-1 min-w-50 rounded-xl py-3.5 text-center font-semibold text-white shadow-lg transition`}
            >
              {!numericPrice
                ? "Sold out"
                : isItemInCart
                  ? "Remove from the cart"
                  : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
