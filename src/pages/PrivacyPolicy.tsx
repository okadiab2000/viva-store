import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  FaShieldAlt,
  FaLock,
  FaUserSecret,
  FaRegCheckCircle,
} from "react-icons/fa";

type PolicySection = {
  heading: string;
  description: string;
  items?: string[];
};

const FALLBACK_SECTIONS: PolicySection[] = [
  {
    heading: "1. Information We Collect",
    description:
      "We collect information you provide directly to us when creating an account, placing an order, contacting support, or registering as a supplier. This may include:",
    items: [
      "Name, email address, phone number, and delivery address.",
      "Account credentials and supplier verification details.",
      "Shopping preferences, cart items, and order history.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    description:
      "The data we collect is used strictly to provide and improve our services, including:",
    items: [
      "Processing orders, managing payments, and coordinating shipping.",
      "Providing customer support and order tracking notifications.",
      "Improving platform performance, UI navigation, and security.",
    ],
  },
  {
    heading: "3. Cookies and Tracking",
    description:
      "We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and remember your cart and wishlist preferences. You can disable cookies through your browser settings, though some features of the site may not function properly.",
    items: [],
  },
  {
    heading: "4. Policy Updates",
    description:
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any updates will be posted directly on this page with an updated revision date.",
    items: [],
  },
];

export default function PrivacyPolicy() {
  const { data: policy } = useQuery({
    queryKey: ["policy", "privacy-policy"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_policies")
        .select("*")
        .eq("slug", "privacy-policy")
        .single();

      if (error) throw new Error(error.message);
      return data;
    },
  });

  const badge = policy?.badge || "Your Data & Security";
  const title = policy?.title || "Privacy Policy";
  const subtitle =
    policy?.subtitle ||
    "At ViVA, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information when you use our platform.";
  const bannerTitle =
    policy?.banner_title || "Committed to Protecting Your Privacy";
  const bannerDescription =
    policy?.banner_description ||
    "We are transparent about how we handle your data. When you shop or interact with ViVA, your information is encrypted, safely stored, and used solely to enhance your shopping and delivery experience.";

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

      {/* Hero Banner / Protection Overview */}
      <div className="bg-[#0b3d2e] rounded-3xl p-8 md:p-12 text-white shadow-lg mb-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-emerald-300 text-4xl">
          <FaShieldAlt />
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
            <FaLock />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Encrypted Data
          </h3>
          <p className="text-xs text-gray-500">
            All transactions and personal details are secured using
            industry-standard encryption protocols.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaUserSecret />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            No Data Selling
          </h3>
          <p className="text-xs text-gray-500">
            We never sell, rent, or trade your personal information to
            third-party marketers or advertisers.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaRegCheckCircle />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Full Transparency
          </h3>
          <p className="text-xs text-gray-500">
            You retain full control over your account details, preferences, and
            communication subscriptions.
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
                <ul className="list-disc list-inside space-y-1 pl-2 text-gray-600">
                  {sec.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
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
