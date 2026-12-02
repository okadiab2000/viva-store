import { useState, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { getProductPricing } from "@/utils/dealPricing";
import {
  Tag,
  Clock,
  Search,
  CheckSquare,
  Square,
  Sparkles,
} from "lucide-react";
import { ClipLoader } from "react-spinners";

const DURATION_OPTIONS = [
  { label: "6 Hours", hours: 6 },
  { label: "12 Hours", hours: 12 },
  { label: "24 Hours (1 Day)", hours: 24 },
  { label: "48 Hours (2 Days)", hours: 48 },
  { label: "72 Hours (3 Days)", hours: 72 },
  { label: "7 Days (1 Week)", hours: 24 * 7 },
  { label: "14 Days (2 Weeks)", hours: 24 * 14 },
  { label: "30 Days (1 Month)", hours: 24 * 30 },
];

export default function AdminDeals() {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [initialized, setInitialized] = useState(false);

  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [durationHours, setDurationHours] = useState<number>(24);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["admin-deals-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);

      const list = data || [];
      if (!initialized) {
        const activeIds = list
          .filter((p: any) => getProductPricing(p).isDealActive)
          .map((p: any) => String(p.id));
        setSelectedIds(activeIds);
        setInitialized(true);
      }
      return list;
    },
  });

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p: any) =>
        String(p.name || p.title || "")
          .toLowerCase()
          .includes(q) ||
        String(p.category || "")
          .toLowerCase()
          .includes(q),
    );
  }, [products, search]);

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAllFiltered = () => {
    const filteredIds = filteredProducts.map((p: any) => String(p.id));
    const allSelected =
      filteredIds.length > 0 &&
      filteredIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !filteredIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...filteredIds])));
    }
  };

  const handleApplyDeals = async () => {
    setSaving(true);
    setFeedback(null);

    try {
      const cleanDiscount = Math.max(
        1,
        Math.min(95, Number(discountPercent) || 0),
      );
      const expiresAt = new Date(
        Date.now() + Number(durationHours) * 60 * 60 * 1000,
      ).toISOString();

      // 1. تفعيل العرض بالخصم والمدة الجديدة على المنتجات المختارة فقط
      if (selectedIds.length > 0) {
        const { error: enableError } = await supabase
          .from("products")
          .update({
            is_deal: true,
            deal_discount: cleanDiscount,
            deal_expires_at: expiresAt,
          })
          .in("id", selectedIds);

        if (enableError) throw new Error(enableError.message);
      }

      // 2. إيقاف العرض عن أي منتج غير محدد في الـ Checkbox
      const unselectedIds = products
        .map((p: any) => String(p.id))
        .filter((id) => !selectedIds.includes(id));

      if (unselectedIds.length > 0) {
        const { error: disableError } = await supabase
          .from("products")
          .update({
            is_deal: false,
            deal_discount: 0,
            deal_expires_at: null,
          })
          .in("id", unselectedIds);

        if (disableError) throw new Error(disableError.message);
      }

      setFeedback(
        selectedIds.length > 0
          ? `Updated ${selectedIds.length} product(s) with ${cleanDiscount}% OFF for ${durationHours}h.`
          : "All deals cleared. Products restored to original prices.",
      );

      queryClient.invalidateQueries({ queryKey: ["admin-deals-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["deals-products"] });
    } catch (err: any) {
      alert(err.message || "Failed to update deals");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <ClipLoader color="#0b3d2e" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-[#0b3d2e]">Deals Manager</h2>
        <p className="text-xs text-gray-500">
          Select products to feature on the Deals page, set discount percentage,
          and choose deal expiration duration.
        </p>
      </div>

      {/* شريط التحكم في الخصم والمدة */}
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* نسبة الخصم */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-gray-500">
              <Tag className="h-3.5 w-3.5 text-[#0b3d2e]" />
              <span>Discount Percentage (%)</span>
            </label>
            <input
              type="number"
              min={1}
              max={95}
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
              className="rounded-xl border border-gray-200 p-3 text-xs font-bold text-gray-800 outline-none focus:border-[#0b3d2e]"
              placeholder="e.g. 25"
            />
          </div>

          {/* قائمة اختيار مدة العرض */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-gray-500">
              <Clock className="h-3.5 w-3.5 text-[#0b3d2e]" />
              <span>Valid Until (Duration)</span>
            </label>
            <select
              value={durationHours}
              onChange={(e) => setDurationHours(Number(e.target.value))}
              className="rounded-xl border border-gray-200 bg-white p-3 text-xs font-bold text-gray-800 outline-none focus:border-[#0b3d2e]"
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt.hours} value={opt.hours}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* زر الحفظ والتطبيق */}
          <div className="flex flex-col justify-end">
            <button
              type="button"
              disabled={saving}
              onClick={handleApplyDeals}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] py-3 px-5 text-xs font-bold text-white shadow-md transition hover:bg-[#0f523d] disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {saving
                  ? "Saving Deals..."
                  : `Save Deals (${selectedIds.length} Selected)`}
              </span>
            </button>
          </div>
        </div>

        {feedback && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
            {feedback}
          </div>
        )}
      </div>

      {/* قائمة المنتجات مع Checkbox */}
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by name or category..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#0b3d2e]"
            />
          </div>

          <button
            type="button"
            onClick={toggleSelectAllFiltered}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-3.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50"
          >
            <CheckSquare className="h-4 w-4 text-[#0b3d2e]" />
            <span>Toggle All Visible ({filteredProducts.length})</span>
          </button>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredProducts.map((product: any) => {
            const id = String(product.id);
            const checked = selectedIds.includes(id);
            const pricing = getProductPricing(product);
            const previewPrice = (
              Number(product.price || 0) *
              (1 - Math.max(0, Math.min(95, discountPercent)) / 100)
            ).toFixed(2);

            return (
              <label
                key={id}
                onClick={() => toggleProduct(id)}
                className={`flex cursor-pointer items-center justify-between gap-4 py-3.5 px-3 rounded-2xl transition ${
                  checked ? "bg-[#0b3d2e]/5" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {checked ? (
                    <CheckSquare className="h-5 w-5 shrink-0 text-[#0b3d2e]" />
                  ) : (
                    <Square className="h-5 w-5 shrink-0 text-gray-300" />
                  )}

                  <img
                    src={product.image || product.images?.[0] || ""}
                    alt={product.name || product.title}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover border border-gray-100 bg-gray-50"
                  />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-800">
                      {product.name || product.title}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Base Price: ${Number(product.price || 0).toFixed(2)}
                      {checked && (
                        <span className="ml-2 font-bold text-emerald-700">
                          → Deal Price: ${previewPrice} ({discountPercent}% OFF)
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  {pricing.isDealActive ? (
                    <div>
                      <span className="inline-block rounded-lg bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                        Active ({pricing.discountPercent}% OFF)
                      </span>
                      {pricing.expiresAt && (
                        <p className="mt-1 text-[10px] text-gray-400">
                          Ends:{" "}
                          {new Date(pricing.expiresAt).toLocaleString([], {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  ) : (
                    <span className="text-[11px] font-semibold text-gray-400">
                      Regular Price
                    </span>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
