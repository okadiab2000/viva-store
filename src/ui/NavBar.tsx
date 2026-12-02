import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import CategoriesDropdown from "@/features/categories/CategoriesDropdown";

const links = [
  { to: "/home", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/deals", label: "Deals" },
  { to: "/new-arrivals", label: "New Arrivals" },
];

export default function NavBar({}: { onCategoriesClick?: () => void }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

        <div ref={menuRef} className="relative md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex items-center gap-2 rounded-full border border-[#0b3d2e]/15 bg-white px-4 py-2 text-xs font-bold text-[#0b3d2e] shadow-xs transition hover:border-[#0b3d2e]/35 active:scale-[0.98]"
          >
            <span>{activeLink ? activeLink.label : "Menu"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#0b3d2e]/80 transition-transform duration-200 ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-[#0b3d2e]/15 bg-white py-1.5 shadow-xl">
              <ul className="flex flex-col">
                {links.map(({ to, label }) => {
                  const isCurrent = pathname === to;
                  return (
                    <li key={to}>
                      <NavLink
                        to={to}
                        end={to === "/"}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2.5 text-xs font-bold transition ${
                          isCurrent
                            ? "bg-[#0b3d2e] text-white"
                            : "text-[#0b3d2e] hover:bg-[#f7f6f3]"
                        }`}
                      >
                        <span>{label}</span>
                        {isCurrent && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        )}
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
