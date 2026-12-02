import { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import { LuBadgeCheck } from "react-icons/lu";
import { supabase } from "@/services/supabase"; // تأكد من مسار الـ supabase client لديك

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setMessage({
        text: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from("subscribers")
        .insert([{ email: email.trim() }]);

      if (error) {
        if (error.code === "23505") {
          // خطأ تكرار البريد الإلكتروني
          setMessage({
            text: "This email is already subscribed!",
            type: "error",
          });
        } else {
          throw error;
        }
      } else {
        setMessage({
          text: "Thank you for subscribing to ViVA!",
          type: "success",
        });
        setEmail("");
      }
    } catch (err: any) {
      setMessage({
        text: err.message || "Something went wrong. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 my-8">
      {/* صندوق الـ Newsletter الرئيسي */}
      <div className="bg-[#0b3d2e] rounded-3xl p-8 md:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* الجزء الأيسر: العنوان والوصف */}
        <div className="flex items-center gap-6 text-center lg:text-left flex-col lg:flex-row">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-[#0b3d2e] text-3xl shadow-md">
            <FaEnvelope />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black">
              Stay in the Loop
            </h2>
            <p className="text-white/80 text-xs md:text-sm mt-1 max-w-md">
              Get exclusive deals, new arrivals and style inspiration straight
              to your inbox.
            </p>
          </div>
        </div>

        {/* الجزء الأيمن: نموذج الإدخال (Form) */}
        <div className="w-full lg:w-auto flex flex-col items-center lg:items-start">
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center bg-white rounded-2xl p-2 shadow-lg w-full max-w-md gap-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm text-gray-800 outline-none bg-transparent"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#d4dec2] text-[#0b3d2e] font-bold text-xs hover:bg-[#c2ceaa] transition shadow-sm disabled:opacity-50 shrink-0 cursor-pointer"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>

          {/* ملاحظة الخصوصية */}
          <div className="flex items-center gap-1.5 text-[11px] text-white/70 mt-2.5 ml-1">
            <LuBadgeCheck className="text-emerald-400 text-sm" />
            <span>We respect your privacy. Unsubscribe anytime.</span>
          </div>

          {/* رسائل النجاح أو الخطأ */}
          {message && (
            <div
              className={`mt-3 p-2.5 rounded-xl text-xs font-bold text-center w-full ${
                message.type === "success"
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30"
                  : "bg-red-500/20 text-red-200 border border-red-500/30"
              }`}
            >
              {message.text}
            </div>
          )}
        </div>
      </div>

      {/* شريط المميزات السفلي (Free Shipping, Easy Returns, etc.) */}
      <div className="mt-6 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-800">
        <div className="flex items-center gap-4">
          <div className="text-2xl text-[#0b3d2e]">🚚</div>
          <div>
            <h4 className="font-bold text-sm">Free Shipping</h4>
            <p className="text-xs text-gray-400">On orders over $49</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-2xl text-[#0b3d2e]">🔄</div>
          <div>
            <h4 className="font-bold text-sm">Easy Returns</h4>
            <p className="text-xs text-gray-400">30 days return policy</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-2xl text-[#0b3d2e]">🔒</div>
          <div>
            <h4 className="font-bold text-sm">Secure Payments</h4>
            <p className="text-xs text-gray-400">100% secure checkout</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-2xl text-[#0b3d2e]">🎧</div>
          <div>
            <h4 className="font-bold text-sm">24/7 Support</h4>
            <p className="text-xs text-gray-400">We're here to help</p>
          </div>
        </div>
      </div>
    </section>
  );
}
