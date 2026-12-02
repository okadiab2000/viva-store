import { useState } from "react";
import {
  LuMail,
  LuShieldCheck,
  LuTruck,
  LuRefreshCcw,
  LuLock,
  LuHeadphones,
} from "react-icons/lu";
import { supabase } from "@/services/supabase"; // تأكد من مسار الـ supabase client لديك

const perks = [
  { icon: LuTruck, title: "Free Shipping", text: "On orders over $49" },
  { icon: LuRefreshCcw, title: "Easy Returns", text: "30 days return policy" },
  { icon: LuLock, title: "Secure Payments", text: "100% secure checkout" },
  { icon: LuHeadphones, title: "24/7 Support", text: "We're here to help" },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "exists" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");

    try {
      const { error } = await supabase
        .from("subscribers")
        .insert([{ email: email.trim() }]);

      if (error) {
        if (error.code === "23505") {
          setStatus("exists"); // البريد مسجل مسبقاً
        } else {
          throw error;
        }
      } else {
        setStatus("success");
        setEmail("");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 bg-[#f7f6f3] rounded-3xl mt-5">
      <div className="mx-auto max-w-7xl space-y-5">
        {/* Newsletter */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0b3d2e] px-6 py-8 text-white md:px-16">
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[auto_1fr_1.2fr]">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-5xl text-[#0b3d2e]">
              <LuMail />
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold">
                Stay in the Loop
              </h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/90">
                Get exclusive deals, new arrivals and style inspiration straight
                to your inbox.
              </p>
            </div>

            <div>
              <form
                onSubmit={handleSubmit}
                className="flex overflow-hidden rounded-2xl bg-white"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Enter your email address"
                  className="h-14 min-w-0 flex-1 bg-transparent px-6 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="m-1 rounded-xl bg-[#d9e0b8] px-8 text-sm font-bold text-[#0b3d2e] transition hover:bg-[#cdd6a4] disabled:opacity-50 cursor-pointer"
                >
                  {status === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
              <p className="mt-3 flex items-center gap-2 text-xs text-white/90">
                <LuShieldCheck className="text-base text-yellow-300" />
                {status === "success" && "Thanks for subscribing!"}
                {status === "exists" && "This email is already subscribed!"}
                {status === "error" && "Something went wrong. Try again."}
                {status === "idle" &&
                  "We respect your privacy. Unsubscribe anytime."}
                {status === "loading" && "Subscribing..."}
              </p>
            </div>
          </div>
        </div>

        {/* Perks */}
        <ul className="grid grid-cols-1 gap-6 rounded-3xl bg-white px-8 py-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 text-[#0b3d2e]">
              <Icon className="shrink-0 text-4xl" />
              <div>
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="text-sm text-gray-700">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
