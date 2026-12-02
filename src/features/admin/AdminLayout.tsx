import { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Images,
  Package,
  Tag,
  Users,
  LogOut,
  ArrowLeft,
  FileText,
  Share2,
  Star,
  Menu,
  X,
} from "lucide-react";
import { supabase } from "@/services/supabase";

const navItems = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, badge: false },
  {
    to: "/admin/carousel",
    label: "Carousel Manager",
    icon: Images,
    badge: false,
  },
  {
    to: "/admin/products",
    label: "Products (CRUD)",
    icon: Package,
    badge: false,
  },
  { to: "/admin/deals", label: "Deals Manager", icon: Tag, badge: false },
  { to: "/admin/users", label: "Users & Roles", icon: Users, badge: true },
  { to: "/admin/reviews", label: "Reviews", icon: Star, badge: false },
  { to: "/admin/policies", label: "Policies", icon: FileText, badge: false },
  {
    to: "/admin/social-apps",
    label: "Social & Apps",
    icon: Share2,
    badge: false,
  },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: pendingRequestsCount = 0 } = useQuery({
    queryKey: ["pending-supplier-requests-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("supplier_request", "pending");

      if (error) return 0;
      return count || 0;
    },
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-[#f7f6f3] flex flex-col md:flex-row md:h-screen md:overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0b3d2e] text-white p-4 md:p-6 flex flex-col justify-between shrink-0 md:h-full md:sticky md:top-0">
        <div>
          <div className="flex items-center justify-between md:mb-8">
            <h1 className="font-serif text-xl md:text-2xl font-bold tracking-wider">
              ViVA Admin
            </h1>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="md:hidden rounded-lg p-2 text-white/90 hover:bg-white/10 transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          <nav
            className={`${
              mobileMenuOpen ? "mt-4 block" : "hidden"
            } md:block space-y-1.5 md:space-y-2`}
          >
            {navItems.map(({ to, label, icon: Icon, badge }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </span>
                  {badge && pendingRequestsCount > 0 && (
                    <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-[#0b3d2e]">
                      {pendingRequestsCount}
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-4 mt-4 border-t border-white/10 space-y-1.5 md:hidden">
              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Store</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-300 hover:bg-red-500/20 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </nav>
        </div>

        <div className="hidden md:block pt-6 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-300 hover:bg-red-500/20 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 md:overflow-y-auto md:h-full">
        <Outlet />
      </main>
    </div>
  );
}
