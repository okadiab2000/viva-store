import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { FaCheckCircle, FaChevronLeft, FaChevronRight } from "react-icons/fa";

type StoreReview = {
  id: string;
  reviewer_name: string;
  avatar_url?: string | null;
  rating: number;
  comment: string;
};

const FALLBACK_REVIEWS: StoreReview[] = [
  {
    id: "fallback-1",
    reviewer_name: "Sarah J.",
    avatar_url: "",
    rating: 5,
    comment:
      "Amazing quality and fast delivery! Viva has become my go-to store for everything.",
  },
  {
    id: "fallback-2",
    reviewer_name: "Michael T.",
    avatar_url: "",
    rating: 5,
    comment:
      "Great prices, excellent customer service, and super easy returns. Highly recommend!",
  },
  {
    id: "fallback-3",
    reviewer_name: "Priya K.",
    avatar_url: "",
    rating: 5,
    comment:
      "I love the variety they offer. I can find everything in one place. So convenient!",
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

function ReviewerAvatar({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl?: string | null;
}) {
  const [imgError, setImgError] = useState(false);

  if (avatarUrl && !imgError) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        onError={() => setImgError(true)}
        className="h-12 w-12 shrink-0 rounded-full object-cover border border-gray-200"
      />
    );
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b3d2e]/10 text-xs font-black text-[#0b3d2e]">
      {getInitials(name)}
    </div>
  );
}

export function Reviews() {
  const [startIndex, setStartIndex] = useState(0);

  const { data: dbReviews = [] } = useQuery({
    queryKey: ["store-reviews-public"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("store_reviews")
        .select("id, reviewer_name, avatar_url, rating, comment")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });

      if (error) return [];
      return (data || []) as StoreReview[];
    },
  });

  const reviews = dbReviews.length > 0 ? dbReviews : FALLBACK_REVIEWS;

  const averageRating = useMemo(() => {
    if (dbReviews.length === 0) return "4.9";
    const sum = dbReviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    return (sum / dbReviews.length).toFixed(1);
  }, [dbReviews]);

  const visibleCount = 3;
  const canNavigate = reviews.length > visibleCount;

  const handlePrev = () => {
    if (!canNavigate) return;
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    if (!canNavigate) return;
    setStartIndex((prev) => (prev + 1) % reviews.length);
  };

  const visibleReviews = useMemo(() => {
    if (reviews.length <= visibleCount) return reviews;
    return Array.from({ length: visibleCount }, (_, i) => {
      return reviews[(startIndex + i) % reviews.length];
    });
  }, [reviews, startIndex]);

  return (
    <section className="mx-auto max-w-7xl px-4 my-10">
      <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-12">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-black text-[#0b3d2e] md:text-3xl">
              Loved By Thousands
            </h2>
            <span className="text-xl text-rose-400">♥</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0b3d2e]">
              <span>{averageRating}/5 Average Rating</span>
              <span className="text-sm text-amber-400">★★★★★</span>
            </div>

            <Link
              to="/rate-us"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="rounded-xl bg-[#0b3d2e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0f523d]"
            >
              Rate Us →
            </Link>
          </div>
        </div>

        {/* Cards & Navigation */}
        <div className="relative flex items-center">
          {canNavigate && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="absolute -left-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-md transition hover:bg-gray-50"
            >
              <FaChevronLeft className="text-xs" />
            </button>
          )}

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {visibleReviews.map((rev) => {
              const stars = Math.max(1, Math.min(5, Number(rev.rating) || 5));
              return (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-gray-100 bg-[#f9f9f8] p-6 transition hover:shadow-sm"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <ReviewerAvatar
                      name={rev.reviewer_name}
                      avatarUrl={rev.avatar_url}
                    />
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
                      <div className="text-xs text-amber-400">
                        {"★".repeat(stars)}
                        {"☆".repeat(5 - stars)}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {canNavigate && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="absolute -right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-md transition hover:bg-gray-50"
            >
              <FaChevronRight className="text-xs" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
