import { useState, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  FaStar,
  FaCheckCircle,
  FaShieldAlt,
  FaShoppingBag,
} from "react-icons/fa";
import { ClipLoader } from "react-spinners";

type ReviewItem = {
  id: string;
  user_id: string;
  order_id: string;
  reviewer_name: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  created_at: string;
};

const BLOCKED_WORDS = [
  "احا",
  "كس",
  "كسم",
  "عرص",
  "خول",
  "شرموط",
  "متناك",
  "منيك",
  "قحبة",
  "كلب",
  "حيوان",
  "غبي",
  "تافه",
  "زبالة",
  "fuck",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "dick",
  "idiot",
  "moron",
  "stupid",
  "dumb",
  "whore",
  "slut",
];

function containsProfanity(text: string): boolean {
  const normalized = text.toLowerCase();
  return BLOCKED_WORDS.some((word) => normalized.includes(word));
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

export default function RateUs() {
  const queryClient = useQueryClient();

  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // 1. جلب المستخدم الحالي ودوره من profiles
  const { data: sessionInfo } = useQuery({
    queryKey: ["rate-us-user"],
    queryFn: async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return null;

      const { data: profile } = await supabase
        .from("profiles")
        .select("id, role, full_name")
        .eq("id", user.id)
        .single();

      return {
        id: user.id,
        email: user.email || "",
        role: profile?.role || "customer",
        fullName:
          profile?.full_name || user.email?.split("@")[0] || "Verified Buyer",
      };
    },
  });

  // 2. جلب التقييمات المعتمدة للعرض العام
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["store-reviews-public"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("store_reviews")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return (data || []) as ReviewItem[];
    },
  });

  // 3. إذا كان المستخدم buyer، نجلب طلباته لتحديد الطلبات غير المقيمة
  const isBuyer = sessionInfo?.role === "buyer";

  const { data: eligibleOrders = [] } = useQuery({
    queryKey: ["buyer-eligible-orders", sessionInfo?.id],
    enabled: Boolean(sessionInfo?.id && isBuyer),
    queryFn: async () => {
      const { data: orders, error: ordersError } = await supabase
        .from("orders")
        .select("id, created_at, total_amount")
        .eq("user_id", sessionInfo!.id)
        .order("created_at", { ascending: false });

      if (ordersError) throw new Error(ordersError.message);

      const { data: existingReviews, error: revError } = await supabase
        .from("store_reviews")
        .select("order_id")
        .eq("user_id", sessionInfo!.id);

      if (revError) throw new Error(revError.message);

      const reviewedOrderIds = new Set(
        (existingReviews || []).map((r: any) => r.order_id),
      );

      return (orders || []).filter((o: any) => !reviewedOrderIds.has(o.id));
    },
  });

  const activeOrderId = selectedOrderId || eligibleOrders[0]?.id || "";
  const activeReviewerName = reviewerName || sessionInfo?.fullName || "";

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "5.0";
    const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!sessionInfo?.id || !isBuyer) {
      setFormError("Only buyer accounts can submit a review.");
      return;
    }

    if (!activeOrderId) {
      setFormError(
        "You have already reviewed all your purchases or have no eligible orders.",
      );
      return;
    }

    const trimmedComment = comment.trim();
    const trimmedName = activeReviewerName.trim();

    if (trimmedComment.length < 5) {
      setFormError("Please write at least 5 characters in your review.");
      return;
    }

    if (containsProfanity(trimmedComment) || containsProfanity(trimmedName)) {
      setFormError(
        "Your review was rejected because it contains inappropriate language.",
      );
      return;
    }

    setSubmitting(true);

    const { error } = await supabase.from("store_reviews").insert([
      {
        user_id: sessionInfo.id,
        order_id: activeOrderId,
        reviewer_name: trimmedName || "Verified Buyer",
        rating,
        comment: trimmedComment,
        is_approved: true,
      },
    ]);

    setSubmitting(false);

    if (error) {
      setFormError(error.message);
      return;
    }

    setComment("");
    setRating(5);
    setSelectedOrderId("");
    setFormSuccess("Thank you! Your verified buyer review has been published.");
    queryClient.invalidateQueries({ queryKey: ["store-reviews-public"] });
    queryClient.invalidateQueries({
      queryKey: ["buyer-eligible-orders", sessionInfo.id],
    });
    queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 space-y-12">
      {/* Header & Average Rating */}
      <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#0b3d2e]">
              Verified Buyer Feedback
            </span>
            <h1 className="mt-3 text-3xl font-black text-[#0b3d2e] md:text-4xl">
              Rate Us & Customer Reviews
            </h1>
            <p className="mt-2 max-w-xl text-sm text-gray-500">
              Every review on ViVA comes from a verified purchase—one review per
              order.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-[#f7f6f3] px-5 py-4">
            <span className="text-xl font-black text-[#0b3d2e]">
              {averageRating}/5
            </span>
            <span className="text-xs font-semibold text-gray-500">
              Average Rating
            </span>
            <div className="flex text-amber-400 text-base">{"★".repeat(5)}</div>
          </div>
        </div>
      </div>

      {/* Buyer Review Form */}
      <section className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-10">
        <div className="mb-6 flex items-center gap-2 text-[#0b3d2e]">
          <FaShoppingBag className="text-lg" />
          <h2 className="text-xl font-black">Write a Verified Review</h2>
        </div>

        {!sessionInfo ? (
          <div className="rounded-2xl bg-[#f7f6f3] p-5 text-xs font-semibold text-gray-600">
            Please sign in with a{" "}
            <strong className="text-[#0b3d2e]">Buyer</strong> account that has
            completed a purchase to leave a review.
          </div>
        ) : !isBuyer ? (
          <div className="rounded-2xl bg-[#f7f6f3] p-5 text-xs font-semibold text-gray-600">
            Submitting reviews is restricted to{" "}
            <strong className="text-[#0b3d2e]">Buyer</strong> accounts only.
          </div>
        ) : eligibleOrders.length === 0 ? (
          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-5 text-xs font-semibold text-[#0b3d2e]">
            You either haven&apos;t completed a purchase yet, or you have
            already submitted the single review allowed per purchase.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-500">
                  Select Purchase Order (1 Review Per Order)
                </label>
                <select
                  value={activeOrderId}
                  onChange={(e) => setSelectedOrderId(e.target.value)}
                  className="rounded-xl border border-gray-200 bg-white p-3 text-xs font-semibold text-gray-800 outline-none focus:border-[#0b3d2e]"
                >
                  {eligibleOrders.map((ord: any, idx: number) => (
                    <option key={ord.id} value={ord.id}>
                      Order #{String(ord.id).slice(0, 8)} —{" "}
                      {ord.created_at
                        ? new Date(ord.created_at).toLocaleDateString()
                        : `Purchase ${idx + 1}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-500">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={activeReviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-gray-200 p-3 text-xs font-semibold text-gray-800 outline-none focus:border-[#0b3d2e]"
                />
              </div>
            </div>

            {/* Star Rating Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-500">
                Your Rating
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer transition transform hover:scale-110"
                    >
                      <FaStar
                        className={`text-2xl ${
                          active ? "text-amber-400" : "text-gray-200"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold text-[#0b3d2e]">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-500">
                Your Experience
              </label>
              <textarea
                rows={4}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share honest feedback about product quality, packaging, and delivery..."
                className="rounded-2xl border border-gray-200 p-3.5 text-xs leading-relaxed text-gray-800 outline-none focus:border-[#0b3d2e]"
              />
            </div>

            {formError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                {formError}
              </div>
            )}

            {formSuccess && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                {formSuccess}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-400">
                <FaShieldAlt className="text-[#0b3d2e]" />
                <span>Automated language filter active</span>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer rounded-xl bg-[#0b3d2e] px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#0f523d] disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Reviews Grid */}
      <section>
        {isLoading ? (
          <div className="flex justify-center py-12">
            <ClipLoader color="#0b3d2e" size={38} />
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-500">
            No verified reviews yet. Be the first buyer to share your
            experience!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b3d2e]/10 text-xs font-black text-[#0b3d2e]">
                      {getInitials(rev.reviewer_name)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-bold text-gray-800">
                          {rev.reviewer_name}
                        </h3>
                        <FaCheckCircle
                          className="text-xs text-emerald-600"
                          title="Verified Buyer"
                        />
                      </div>
                      <div className="flex text-xs text-amber-400">
                        {"★".repeat(Math.max(1, Math.min(5, rev.rating)))}
                        {"☆".repeat(5 - Math.max(1, Math.min(5, rev.rating)))}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-600">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <p className="mt-4 text-[11px] text-gray-400">
                  {new Date(rev.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
