import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  FaCookieBite,
  FaShieldAlt,
  FaSlidersH,
  FaInfoCircle,
} from "react-icons/fa";

type PolicySection = {
  heading: string;
  description: string;
  items?: string[];
};

const FALLBACK_SECTIONS: PolicySection[] = [
  {
    heading: "1. What Are Cookies?",
    description:
      "Cookies are small text files stored on your device (computer, tablet, or smartphone) when you visit a website. They are widely used to make websites work efficiently, as well as to provide reporting information and improve user experience.",
    items: [],
  },
  {
    heading: "2. Types of Cookies We Use",
    description: "",
    items: [
      "Strictly Necessary Cookies: Essential for navigating the site and using features like your shopping cart and secure supplier dashboard.",
      "Performance & Analytics Cookies: Help us understand how visitors interact with ViVA by collecting anonymous usage data to optimize performance.",
      "Functionality Cookies: Allow the platform to remember choices you make (such as your preferred category filter or search history).",
    ],
  },
  {
    heading: "3. Managing and Disabling Cookies",
    description:
      "You have the right to accept or reject cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer. Please note that disabling essential cookies may prevent parts of the ViVA platform—such as cart persistence and supplier management—from functioning correctly.",
    items: [],
  },
  {
    heading: "4. Updates to This Policy",
    description:
      "We may update this Cookie Policy from time to time to reflect operational, legal, or regulatory changes. Please revisit this page periodically to stay informed about our use of cookies.",
    items: [],
  },
];

function renderBulletItem(item: string) {
  const colonIndex = item.indexOf(":");
  if (colonIndex > 0) {
    const label = item.slice(0, colonIndex + 1);
    const rest = item.slice(colonIndex + 1);
    return (
      <>
        <strong className="text-gray-800">{label}</strong>
        {rest}
      </>
    );
  }
  return item;
}

export default function CookiePolicy() {
  const { data: policy } = useQuery({
    queryKey: ["policy", "cookie-policy"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_policies")
        .select("*")
        .eq("slug", "cookie-policy")
        .single();

      if (error) throw new Error(error.message);
      return data;
    },
  });

  const badge = policy?.badge || "Transparency & Tracking";
  const title = policy?.title || "Cookie Policy";
  const subtitle =
    policy?.subtitle ||
    "This Cookie Policy explains how ViVA uses cookies and similar technologies to recognize you when you visit our platform and ensure a seamless shopping experience.";
  const bannerTitle = policy?.banner_title || "How We Use Cookies";
  const bannerDescription =
    policy?.banner_description ||
    "Cookies help us keep items in your shopping cart, remember your wishlist preferences, analyze platform traffic, and secure your session data while you browse ViVA.";

  const sections: PolicySection[] =
    Array.isArray(policy?.sections) && policy.sections.length > 0
      ? policy.sections
      : FALLBACK_SECTIONS;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          {badge}
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          {title}
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Hero Banner */}
      <div className="bg-[#0b3d2e] rounded-3xl p-8 md:p-12 text-white shadow-lg mb-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-emerald-300 text-4xl">
          <FaCookieBite />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-black">{bannerTitle}</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            {bannerDescription}
          </p>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaShieldAlt />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Essential Cookies
          </h3>
          <p className="text-xs text-gray-500">
            Required for core website functionality, secure login, and checkout
            processing.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaSlidersH />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Preference Tracking
          </h3>
          <p className="text-xs text-gray-500">
            Remembers your settings, cart items, wishlist items, and search
            filters for future visits.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaInfoCircle />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">Full Control</h3>
          <p className="text-xs text-gray-500">
            You can easily control, manage, or disable cookies directly through
            your browser settings.
          </p>
        </div>
      </div>

      {/* Detailed Content Box */}
      <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm space-y-8 text-gray-600 text-sm leading-relaxed">
        {sections.map((sec, index) => (
          <div key={index} className="space-y-8">
            {index > 0 && <hr className="border-gray-100" />}
            <section>
              <h2 className="text-lg font-bold text-[#0b3d2e] mb-3">
                {sec.heading}
              </h2>
              {sec.description && <p className="mb-2">{sec.description}</p>}
              {Array.isArray(sec.items) && sec.items.length > 0 && (
                <ul className="list-disc list-inside space-y-2 pl-2 text-gray-600">
                  {sec.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{renderBulletItem(item)}</li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        ))}
      </div>
    </main>
  );
}
