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
  const CurrentPath = useLocation();

  return (
    <nav className="w-full bg-[#f7f6f3]">
      <div className="mx-auto flex max-w-7xl items-center gap-10 px-4 py-4">
        <CategoriesDropdown />
        {/* <AdminLinkButton /> */}

        <ul className="flex items-center gap-8 overflow-x-auto whitespace-nowrap">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `inline-block border-b-2 pb-1 text-sm font-semibold text-[#0b3d2e] transition ${
                    isActive && CurrentPath.pathname === to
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
      </div>
    </nav>
  );
}
