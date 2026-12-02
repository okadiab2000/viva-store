import { useState, useEffect } from "react";
import {
  FaGoogle,
  FaEnvelope,
  FaLock,
  FaUser,
  FaArrowRight,
  FaStore,
  FaShoppingBag,
  FaSignOutAlt,
  FaClock,
} from "react-icons/fa";
import { supabase } from "@/services/supabase";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

import SupplierDashboard from "../features/dashboard/SupplierDashboard";
import AdminLinkButton from "@/features/admin/AdminLinkButton";

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"customer" | "supplier">("customer");

  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  const navigate = useNavigate();

  // دالة لجلب أو إنشاء الـ Profile بأمان
  const fetchProfile = async (currentUser: any) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", currentUser.id);

      if (error) {
        console.error("Error fetching profile:", error.message);
        return;
      }

      if (!data || data.length === 0) {
        const wantsSupplier =
          currentUser.user_metadata?.supplier_request === "pending" ||
          currentUser.user_metadata?.role === "supplier";

        const { data: newProfile, error: insertError } = await supabase
          .from("profiles")
          .insert([
            {
              id: currentUser.id,
              email: currentUser.email,
              full_name: currentUser.user_metadata?.full_name || "User",
              role: "customer", // يبدأ دائماً كـ customer
              supplier_request: wantsSupplier ? "pending" : "none",
            },
          ])
          .select();

        if (insertError) {
          console.error("Error creating profile:", insertError.message);
        } else if (newProfile && newProfile.length > 0) {
          setProfile(newProfile[0]);
        }
      } else {
        setProfile(data[0]);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    }
  };

  useEffect(() => {
    async function checkUser() {
      setLoading(true);
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      }
      setLoading(false);
    }

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user);
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        if (data.user) {
          setUser(data.user);
          await fetchProfile(data.user);
        }
      } else {
        const isRequestingSupplier = role === "supplier";

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              role: "customer", // يبدأ دائماً كـ customer
              supplier_request: isRequestingSupplier ? "pending" : "none",
            },
          },
        });
        if (error) throw error;

        if (data.user) {
          await supabase.from("profiles").upsert({
            id: data.user.id,
            email: data.user.email,
            full_name: name || "User",
            role: "customer",
            supplier_request: isRequestingSupplier ? "pending" : "none",
          });
        }

        if (isRequestingSupplier) {
          setInfoMsg(
            "Account created as Customer! Your Supplier upgrade request has been sent to the store Owner for review.",
          );
        } else {
          setInfoMsg("Account created successfully!");
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setActionLoading(false);
    }
  };

  const handleRequestSupplier = async () => {
    if (!user) return;
    setActionLoading(true);
    const { data, error } = await supabase
      .from("profiles")
      .update({ supplier_request: "pending" })
      .eq("id", user.id)
      .select()
      .single();

    setActionLoading(false);
    if (!error && data) {
      setProfile(data);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    navigate("/account");
  };

  if (loading) {
    return (
      <div className="flex justify-center my-32">
        <ClipLoader color="#0b3d2e" size={40} />
      </div>
    );
  }

  // التوجيه الفوري لو تمت الموافقة عليه كـ Supplier
  if (user) {
    if (profile?.role === "supplier") {
      return <SupplierDashboard profile={profile} />;
    }

    // شاشة العميل العادي (Customer)
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl bg-white border border-gray-100 shadow-2xl p-8 md:p-10 text-center">
          <div className="flex justify-center mb-4 text-[#0b3d2e]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0b3d2e]/10 text-3xl font-bold">
              {profile?.full_name ? (
                profile.full_name.charAt(0).toUpperCase()
              ) : (
                <FaUser />
              )}
            </div>
          </div>

          <h1 className="text-2xl font-black text-[#0b3d2e] mb-1">
            {profile?.full_name || "Welcome User"}
          </h1>
          <p className="text-gray-400 text-xs mb-6">{user.email}</p>

          {/* تنبيه حالة طلب الـ Supplier */}
          {profile?.supplier_request === "pending" && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left text-xs text-amber-800">
              <FaClock className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold">Supplier Request Pending</p>
                <p className="mt-0.5 text-[11px] leading-relaxed">
                  You currently have full Customer access. The store Owner is
                  reviewing your Supplier upgrade request.
                </p>
              </div>
            </div>
          )}

          {profile?.supplier_request === "rejected" && (
            <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 p-3.5 text-left text-xs text-red-700">
              Your supplier request was declined. Your account remains active as
              a Customer.
            </div>
          )}

          <div className="bg-gray-50 rounded-2xl p-4 mb-6 text-left border border-gray-100 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500 font-semibold">Account Type:</span>
              <span className="font-bold uppercase bg-[#0b3d2e]/10 text-[#0b3d2e] px-2.5 py-1 rounded-lg">
                {profile?.role || "Customer"}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-500 font-semibold">User ID:</span>
              <span className="font-mono text-gray-400 text-[10px] truncate max-w-45">
                {user.id}
              </span>
            </div>
          </div>

          {/* زر تقديم طلب ترقية لـ Supplier لو حسابه Customer عادي */}
          {profile?.role === "customer" &&
            (!profile?.supplier_request ||
              profile?.supplier_request === "none") && (
              <button
                type="button"
                onClick={handleRequestSupplier}
                disabled={actionLoading}
                className="mb-3 w-full flex items-center justify-center gap-2 rounded-xl border border-[#0b3d2e]/30 bg-[#0b3d2e]/5 py-3 text-xs font-bold text-[#0b3d2e] transition hover:bg-[#0b3d2e]/10 cursor-pointer"
              >
                <FaStore />
                <span>Apply to Become a Supplier</span>
              </button>
            )}

          <AdminLinkButton />

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-50 py-3.5 text-center font-bold text-red-600 shadow-sm transition hover:bg-red-100 cursor-pointer"
          >
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </main>
    );
  }

  // نموذج تسجيل الدخول / التسجيل
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl bg-white border border-gray-100 shadow-2xl p-8 md:p-10">
        <div className="flex rounded-2xl bg-gray-50 p-1.5 mb-8 border border-gray-100">
          <button
            onClick={() => {
              setIsLogin(true);
              setErrorMsg("");
              setInfoMsg("");
            }}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition ${
              isLogin
                ? "bg-[#0b3d2e] text-white shadow-md"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setErrorMsg("");
              setInfoMsg("");
            }}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition ${
              !isLogin
                ? "bg-[#0b3d2e] text-white shadow-md"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-[#0b3d2e]">
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h1>
          <p className="text-gray-400 text-xs md:text-sm mt-2">
            {isLogin
              ? "Enter your details to access your account & orders."
              : "Fill in the details below to start shopping or selling with us."}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-bold text-center">
            {errorMsg}
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold text-center">
            {infoMsg}
          </div>
        )}

        <div className="space-y-3 mb-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 rounded-xl border border-gray-200 py-3.5 px-4 text-sm font-bold text-gray-700 transition hover:bg-gray-50 shadow-sm"
          >
            <FaGoogle className="text-red-500 text-base" />
            <span>Continue with Google</span>
          </button>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-4 text-xs font-semibold text-gray-400 uppercase">
            Or with email
          </span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="flex flex-col gap-1.5 mb-2">
              <label className="text-xs font-bold text-gray-600 uppercase">
                I want to register as a:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold transition ${
                    role === "customer"
                      ? "border-[#0b3d2e] bg-[#0b3d2e]/10 text-[#0b3d2e]"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  <FaShoppingBag />
                  <span>Customer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("supplier")}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold transition ${
                    role === "supplier"
                      ? "border-[#0b3d2e] bg-[#0b3d2e]/10 text-[#0b3d2e]"
                      : "border-gray-200 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  <FaStore />
                  <span>Supplier</span>
                </button>
              </div>
              {role === "supplier" && (
                <p className="text-[11px] text-amber-700 bg-amber-50 rounded-lg px-3 py-2 mt-1">
                  Note: Your account starts with Customer access until the store
                  Owner approves your Supplier request.
                </p>
              )}
            </div>
          )}

          {!isLogin && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase">
                Full Name
              </label>
              <div className="relative flex items-center">
                <FaUser className="absolute left-4 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none focus:border-[#0b3d2e] transition"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Email Address
            </label>
            <div className="relative flex items-center">
              <FaEnvelope className="absolute left-4 text-gray-400 text-sm" />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none focus:border-[#0b3d2e] transition"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase">
              Password
            </label>
            <div className="relative flex items-center">
              <FaLock className="absolute left-4 text-gray-400 text-sm" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none focus:border-[#0b3d2e] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={actionLoading}
            className="w-full mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] py-4 text-center font-bold text-white shadow-lg transition hover:bg-[#0f523d] disabled:opacity-50"
          >
            <span>
              {actionLoading
                ? "Processing..."
                : isLogin
                  ? "Sign In"
                  : `Sign Up as ${role === "customer" ? "Customer" : "Supplier"}`}
            </span>
            <FaArrowRight className="text-xs" />
          </button>
        </form>

        <div className="mt-8 text-center text-xs text-gray-500">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg("");
              setInfoMsg("");
            }}
            className="font-bold text-[#0b3d2e] hover:underline ml-1"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </main>
  );
}
