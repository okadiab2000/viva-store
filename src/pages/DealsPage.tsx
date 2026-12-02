import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { getProductPricing } from "@/utils/dealPricing";
import { ClipLoader } from "react-spinners";
import { Clock, Tag } from "lucide-react";

function formatRemaining(expiresAt: string | null, now: number): string | null {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt).getTime() - now;
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) return `${days}d ${hours}h ${minutes}m left`;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0",
  )}:${String(seconds).padStart(2, "0")} left`;
}

export default function DealsPage() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["deals-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_deal", true)
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data || [];
    },
  });

  // عرض المنتجات التي لا يزال وقت عرضها سارياً فقط
  const activeDeals = products.filter((p: any) => {
    const pricing = getProductPricing(p);
    if (!pricing.isDealActive) return false;
    if (pricing.expiresAt && new Date(pricing.expiresAt).getTime() <= now) {
      return false;
    }
    return true;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 space-y-8">
      <div className="rounded-3xl bg-[#0b3d2e] p-8 text-white md:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
          <Tag className="h-3.5 w-3.5" />
          Limited-Time Offers
        </span>
        <h1 className="mt-3 font-serif text-3xl font-black md:text-4xl">
          Exclusive Store Deals
        </h1>
        <p className="mt-2 max-w-xl text-xs text-white/80 md:text-sm">
          Grab these special discounts before the timer hits zero and prices
          return to normal.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <ClipLoader color="#0b3d2e" size={40} />
        </div>
      ) : activeDeals.length === 0 ? (
        <div className="rounded-3xl border border-gray-100 bg-white p-12 text-center space-y-3">
          <p className="text-sm font-bold text-gray-700">
            No active deals right now.
          </p>
          <Link
            to="/shop"
            className="inline-block rounded-xl bg-[#0b3d2e] px-5 py-2.5 text-xs font-bold text-white"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {activeDeals.map((product: any) => {
            const pricing = getProductPricing(product);
            const countdown = formatRemaining(pricing.expiresAt, now);

            return (
              <Link
                key={product.id}
                to={`/shop/${product.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.image || product.images?.[0] || ""}
                      alt={product.name || product.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-xl bg-rose-600 px-3 py-1 text-xs font-black text-white shadow">
                      -{pricing.discountPercent}%
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="line-clamp-1 text-sm font-bold text-gray-800">
                      {product.name || product.title}
                    </h3>

                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-black text-[#0b3d2e]">
                        ${pricing.finalPrice.toFixed(2)}
                      </span>
                      <span className="text-xs font-semibold text-gray-400 line-through">
                        ${pricing.originalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {countdown && (
                  <div className="border-t border-gray-100 bg-amber-50/70 px-5 py-2.5 flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
                    <Clock className="h-3.5 w-3.5 text-amber-600" />
                    <span>{countdown}</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
