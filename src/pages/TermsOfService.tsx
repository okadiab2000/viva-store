import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  FaFileContract,
  FaBalanceScale,
  FaShoppingBag,
  FaCheckCircle,
} from "react-icons/fa";

type PolicySection = {
  heading: string;
  description: string;
  items?: string[];
};

const FALLBACK_SECTIONS: PolicySection[] = [
  {
    heading: "1. Acceptance of Terms",
    description:
      "By accessing or using ViVA, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, please do not use the platform.",
    items: [],
  },
  {
    heading: "2. Accounts, Orders & Payments",
    description:
      "When creating an account or placing an order on ViVA, you agree to:",
    items: [
      "Provide accurate, current, and complete account and delivery information.",
      "Keep your login credentials secure and notify us of any unauthorized access.",
      "Complete payments for confirmed orders and respect product availability and pricing.",
    ],
  },
  {
    heading: "3. Prohibited Conduct",
    description:
      "You agree not to misuse the platform, attempt unauthorized access to data or accounts, post false or misleading content, or interfere with normal site operations.",
    items: [],
  },
  {
    heading: "4. Changes to Terms",
    description:
      "We reserve the right to update or modify these Terms of Service at any time. Continued use of ViVA after changes are posted constitutes acceptance of the revised terms.",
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

export default function TermsOfService() {
  const { data: policy } = useQuery({
    queryKey: ["policy", "terms-of-service"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_policies")
        .select("*")
        .eq("slug", "terms-of-service")
        .single();

      if (error) throw new Error(error.message);
      return data;
    },
  });

  const badge = policy?.badge || "Rules & Guidelines";
  const title = policy?.title || "Terms of Service";
  const subtitle =
    policy?.subtitle ||
    "Please read these Terms of Service carefully before using the ViVA platform, browsing products, placing orders, or managing supplier listings.";
  const bannerTitle =
    policy?.banner_title || "Fair & Transparent Platform Terms";
  const bannerDescription =
    policy?.banner_description ||
    "By accessing or using ViVA, you agree to comply with our platform rules, order policies, and account responsibilities designed to keep the marketplace safe for everyone.";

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
          <FaFileContract />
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
            <FaBalanceScale />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Clear Guidelines
          </h3>
          <p className="text-xs text-gray-500">
            Straightforward rules governing accounts, orders, and platform
            usage.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaShoppingBag />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Order Reliability
          </h3>
          <p className="text-xs text-gray-500">
            Clear expectations for order processing, pricing, and customer
            support.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaCheckCircle />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Mutual Protection
          </h3>
          <p className="text-xs text-gray-500">
            Terms designed to protect shoppers, suppliers, and the ViVA
            community.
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
