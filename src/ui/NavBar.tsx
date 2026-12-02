import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import CategoriesDropdown from "@/features/categories/CategoriesDropdown";
// import AdminLinkButton from "@/features/admin/AdminLinkButton";

const links = [
  { to: "/home", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/deals", label: "Deals" },
  { to: "/new-arrivals", label: "New Arrivals" },
  // { to: "/brands", label: "Brands" },
  // { to: "/inspiration", label: "Inspiration" },
  // { to: "/track-order", label: "Track Order" },
];

export default function NavBar({}: { onCategoriesClick?: () => void }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // إغلاق قائمة الموبايل تلقائياً عند التنقل لأي صفحة
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // إغلاق القائمة عند الضغط خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeLink = links.find(({ to }) => pathname === to);

  return (
    <nav className="w-full bg-[#f7f6f3]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:justify-start md:gap-10 md:py-4">
        <CategoriesDropdown />
        {/* <AdminLinkButton /> */}

        {/* قائمة الروابط في الديسكتوب */}
        <ul className="hidden items-center gap-8 whitespace-nowrap md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `inline-block border-b-2 pb-1 text-sm font-semibold text-[#0b3d2e] transition ${
                    isActive && pathname === to
                      ? "border-[#0b3d2e]"
                      : "border-transparent hover:border-[#0b3d2e]/40"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Dropmenu الروابط في الموبايل */}
        <div ref={menuRef} className="relative md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex items-center gap-2 rounded-lg border border-[#0b3d2e]/20 bg-white px-3.5 py-2 text-sm font-semibold text-[#0b3d2e] shadow-2xs transition hover:border-[#0b3d2e]/40"
          >
            <span>{activeLink ? activeLink.label : "Menu"}</span>
            <span
              className={`text-xs transition-transform duration-200 ${
                menuOpen ? "rotate-180" : ""
              }`}
            >
              ▾
            </span>
          </button>

          {menuOpen && (
            <div className="ring-opacity-5 absolute right-0 z-50 mt-2 w-48 rounded-xl border border-[#0b3d2e]/15 bg-white py-1.5 shadow-lg">
              <ul className="flex flex-col">
                {links.map(({ to, label }) => {
                  const isCurrent = pathname === to;
                  return (
                    <li key={to}>
                      <NavLink
                        to={to}
                        end={to === "/"}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2.5 text-sm font-semibold transition ${
                          isCurrent
                            ? "bg-[#0b3d2e]/10 text-[#0b3d2e]"
                            : "text-[#0b3d2e]/85 hover:bg-[#f7f6f3] hover:text-[#0b3d2e]"
                        }`}
                      >
                        <span>{label}</span>
                        {isCurrent && <span className="text-xs">•</span>}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
