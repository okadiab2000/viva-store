import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "@/services/supabase";

export default function AdminRoute() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAdminRole() {
      // 1. جلب المستخدم الحالي
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      // 2. التحقق من جدول الـ profiles لمعرفة الـ role
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (error || !profile || profile.role !== "owner") {
        setIsAdmin(false);
      } else {
        setIsAdmin(true);
      }

      setLoading(false);
    }

    checkAdminRole();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f6f3]">
        <p className="text-xs font-bold text-[#0b3d2e]">
          Verifying admin privileges...
        </p>
      </div>
    );
  }

  // إذا لم يكن owner، قم بتحويله للصفحة الرئيسية أو الـ account
  if (!isAdmin) {
    return <Navigate to="/home" replace />;
  }

  // إذا كان owner، اسمح له بالدخول لعرض لوحة التحكم
  return <Outlet />;
}
