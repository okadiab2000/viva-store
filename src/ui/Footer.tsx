import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  LuShoppingBag,
  LuLeaf,
  LuFacebook,
  LuInstagram,
  LuTwitter,
  LuYoutube,
  LuChevronDown,
  LuX,
  LuSparkles,
} from "react-icons/lu";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/shop" },
      { label: "New Arrivals", to: "/new-arrivals" },
      { label: "Deals", to: "/deals" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Shipping Info", to: "/shipping" },
      { label: "FAQ", to: "/faq" },
      { label: "Contact Us", to: "/contact" },
      { label: "Rate Us", to: "/rate-us" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Blog", to: "/blog" },
      { label: "Sustainability", to: "/sustainability" },
    ],
  },
];

const legal = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Cookie Policy", to: "/cookies" },
];

export default function Footer() {
  const [comingSoonModal, setComingSoonModal] = useState<string | null>(null);

  const { data: settings } = useQuery({
    queryKey: ["site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", "default")
        .single();

      if (error) return null;
      return data;
    },
  });

  const socials = [
    {
      icon: LuFacebook,
      label: "Facebook",
      href: settings?.facebook_url || "",
    },
    {
      icon: LuInstagram,
      label: "Instagram",
      href: settings?.instagram_url || "",
    },
    {
      icon: LuTwitter,
      label: "Twitter",
      href: settings?.twitter_url || "",
    },
    {
      icon: LuYoutube,
      label: "YouTube",
      href: settings?.youtube_url || "",
    },
  ];

  const appStoreUrl = settings?.app_store_url || "";
  const googlePlayUrl = settings?.google_play_url || "";

  const handleExternalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string,
  ) => {
    if (!url || url === "#") {
      e.preventDefault();
      setComingSoonModal(label);
    }
  };

  return (
    <>
      <footer className="w-full bg-[#0b3d2e] text-white mt-5">
        <div className="mx-auto max-w-7xl px-6 pt-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
            {/* Brand */}
            <div>
              <Link to="/" className="flex items-center gap-3">
                <span className="relative flex h-14 w-12 items-center justify-center rounded-lg border-2 border-green-200/80 text-green-200">
                  <LuShoppingBag className="absolute -top-3 text-2xl" />
                  <LuLeaf className="mt-2 text-2xl" />
                </span>
                <span className="leading-none">
                  <span className="block text-4xl font-light tracking-[0.15em]">
                    ViVA
                  </span>
                  <span className="mt-1 block text-[10px] tracking-[0.35em] text-white/70">
                    LIVE BETTER
                  </span>
                </span>
              </Link>
              <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-white/90">
                Your one-stop shop for quality products across every category.
                Live better with Viva.
              </p>
              <ul className="mt-5 flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a
                      href={href || "#"}
                      target={href ? "_blank" : undefined}
                      rel={href ? "noopener noreferrer" : undefined}
                      onClick={(e) =>
                        handleExternalClick(e, href, `ViVA on ${label}`)
                      }
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-lg transition hover:bg-white hover:text-[#0b3d2e]"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-sm font-bold">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li
                      key={l.label}
                      onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      }
                    >
                      <Link
                        to={l.to}
                        className="text-sm text-white/90 transition hover:text-white hover:underline"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* App */}
            <div>
              <h3 className="mb-2 text-sm font-bold">Download Our App</h3>
              <p className="mb-4 max-w-[10rem] text-sm text-white/90">
                Shop on the go with our mobile app.
              </p>
              <div className="flex flex-col items-start gap-3">
                <a
                  href={appStoreUrl || "#"}
                  target={appStoreUrl ? "_blank" : undefined}
                  rel={appStoreUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) =>
                    handleExternalClick(
                      e,
                      appStoreUrl,
                      "ViVA iOS App (App Store)",
                    )
                  }
                  className="flex w-36 items-center gap-2 rounded-lg border border-white/40 bg-black px-3 py-1.5 transition hover:border-white"
                >
                  <FaApple className="text-2xl" />
                  <span className="leading-tight">
                    <span className="block text-[9px]">Download on the</span>
                    <span className="block text-sm font-semibold">
                      App Store
                    </span>
                  </span>
                </a>
                <a
                  href={googlePlayUrl || "#"}
                  target={googlePlayUrl ? "_blank" : undefined}
                  rel={googlePlayUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) =>
                    handleExternalClick(
                      e,
                      googlePlayUrl,
                      "ViVA Android App (Google Play)",
                    )
                  }
                  className="flex w-36 items-center gap-2 rounded-lg border border-white/40 bg-black px-3 py-1.5 transition hover:border-white"
                >
                  <FaGooglePlay className="text-xl" />
                  <span className="leading-tight">
                    <span className="block text-[9px]">GET IT ON</span>
                    <span className="block text-sm font-semibold">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 py-5 text-xs text-white/90 md:flex-row">
            <p>© {new Date().getFullYear()} Viva. All rights reserved.</p>

            <ul className="flex flex-wrap items-center gap-8">
              {legal.map((l) => (
                <li
                  key={l.label}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <Link to={l.to} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="relative">
              <select
                aria-label="Country"
                defaultValue="US"
                className="h-10 w-48 cursor-pointer appearance-none rounded-lg border border-white/20 bg-transparent pl-4 pr-9 text-sm outline-none"
              >
                <option className="text-black" value="US">
                  🇺🇸 United States
                </option>
                <option className="text-black" value="EG">
                  🇪🇬 Egypt
                </option>
                <option className="text-black" value="GB">
                  🇬🇧 United Kingdom
                </option>
                <option className="text-black" value="SA">
                  🇸🇦 Saudi Arabia
                </option>
              </select>
              <LuChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </footer>

      {/* Coming Soon Modal */}
      {comingSoonModal && (
        <div
          onClick={() => setComingSoonModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl border border-gray-100"
          >
            <button
              onClick={() => setComingSoonModal(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition cursor-pointer"
            >
              <LuX className="text-sm" />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b3d2e]/10 text-[#0b3d2e] text-2xl">
              <LuSparkles />
            </div>

            <span className="inline-block rounded-lg bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0b3d2e]">
              Coming Soon
            </span>

            <h3 className="mt-2 text-lg font-black text-[#0b3d2e]">
              {comingSoonModal}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              We are currently preparing our official presence here. Stay tuned
              for updates and new releases from ViVA!
            </p>

            <button
              onClick={() => setComingSoonModal(null)}
              className="mt-5 w-full rounded-xl bg-[#0b3d2e] py-2.5 text-xs font-bold text-white hover:bg-[#0f523d] transition cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
