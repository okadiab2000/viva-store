import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { Trash2, Eye, EyeOff, Star } from "lucide-react";

export default function AdminReviews() {
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("store_reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data || [];
    },
  });

  const toggleApproval = async (id: string, currentApproved: boolean) => {
    const { error } = await supabase
      .from("store_reviews")
      .update({ is_approved: !currentApproved })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    queryClient.invalidateQueries({ queryKey: ["store-reviews-public"] });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review permanently?")) return;
    const { error } = await supabase
      .from("store_reviews")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    queryClient.invalidateQueries({ queryKey: ["store-reviews-public"] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-[#0b3d2e]">
          Reviews Moderation
        </h2>
        <p className="text-xs text-gray-500">
          Approve, hide, or remove verified buyer reviews.
        </p>
      </div>

      {isLoading ? (
        <p className="text-xs text-gray-500">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <div className="rounded-3xl border border-gray-100 bg-white p-8 text-xs text-gray-500">
          No reviews found.
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((rev: any) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-gray-800">
                    {rev.reviewer_name}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-600">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {rev.rating}/5
                  </span>
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase ${
                      rev.is_approved
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {rev.is_approved ? "Published" : "Hidden"}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    Order #{String(rev.order_id).slice(0, 8)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-gray-600">
                  {rev.comment}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleApproval(rev.id, rev.is_approved)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gray-100 px-3 py-2 text-xs font-bold text-gray-700 transition hover:bg-gray-200"
                >
                  {rev.is_approved ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(rev.id)}
                  className="cursor-pointer rounded-xl bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                  title="Delete Review"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
