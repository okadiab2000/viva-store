import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/services/supabase";
import { ShieldAlert } from "lucide-react";

export default function AdminLinkButton() {
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkOwnerRole() {
      // 1. جلب الجلسة الحالية للمستخدم
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        setIsOwner(false);
        setLoading(false);
        return;
      }

      // 2. التحقق من دور المستخدم (role) في جدول الـ profiles
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      // 3. إذا كان الدور owner، نجعل المتغير true
      if (profile && profile.role === "owner") {
        setIsOwner(true);
      }

      setLoading(false);
    }

    checkOwnerRole();
  }, []);

  // إذا كان جاري التحميل أو المستخدم ليس Owner، لا يتم عرض الزر نهائياً
  if (loading || !isOwner) return null;

  return (
    <Link
      to="/admin"
      className="flex items-center gap-2 bg-[#0b3d2e] text-white justify-center px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#0f523d] transition shadow-md"
    >
      <ShieldAlert className="text-xs" />
      <span>Admin Dashboard</span>
    </Link>
  );
}
