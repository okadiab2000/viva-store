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
} from "lucide-react";
import { supabase } from "@/services/supabase";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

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

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f7f6f3] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0b3d2e] text-white p-6 flex flex-col justify-between shrink-0 h-full sticky top-0">
        <div>
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-serif text-2xl font-bold tracking-wider">
              ViVA Admin
            </h1>
          </div>

          <nav className="space-y-2">
            <Link
              to="/admin"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </Link>
            <Link
              to="/admin/carousel"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/carousel"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Images className="w-4 h-4" />
              <span>Carousel Manager</span>
            </Link>
            <Link
              to="/admin/products"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/products"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Products (CRUD)</span>
            </Link>
            <Link
              to="/admin/deals"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/deals"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Tag className="w-4 h-4" />
              <span>Deals Manager</span>
            </Link>
            <Link
              to="/admin/users"
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/users"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <span className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Users & Roles</span>
              </span>
              {pendingRequestsCount > 0 && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-[#0b3d2e]">
                  {pendingRequestsCount}
                </span>
              )}
            </Link>
            <Link
              to="/admin/reviews"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/reviews"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Star className="w-4 h-4" />
              <span>Reviews</span>
            </Link>
            <Link
              to="/admin/policies"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/policies"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Policies</span>
            </Link>
            <Link
              to="/admin/social-apps"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition ${
                location.pathname === "/admin/social-apps"
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              <Share2 className="w-4 h-4" />
              <span>Social & Apps</span>
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-300 hover:bg-red-500/20 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto h-full">
        <Outlet />
      </main>
    </div>
  );
}
