import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import { CheckCircle2, XCircle, Store, UserCheck, Shield } from "lucide-react";
import { ClipLoader } from "react-spinners";

export default function AdminUsers() {
  const queryClient = useQueryClient();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data || [];
    },
  });

  const pendingSuppliers = users.filter(
    (u: any) => u.supplier_request === "pending",
  );

  const refreshUsersQueries = () => {
    queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    queryClient.invalidateQueries({
      queryKey: ["pending-supplier-requests-count"],
    });
  };

  const handleDecision = async (
    userId: string,
    decision: "approve_supplier" | "keep_customer",
  ) => {
    const payload =
      decision === "approve_supplier"
        ? { role: "supplier", supplier_request: "approved" }
        : { role: "customer", supplier_request: "rejected" };

    const { error } = await supabase
      .from("profiles")
      .update(payload)
      .eq("id", userId);

    if (error) {
      alert(error.message);
      return;
    }

    refreshUsersQueries();
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    const { error } = await supabase
      .from("profiles")
      .update({
        role: newRole,
        supplier_request: newRole === "supplier" ? "approved" : "none",
      })
      .eq("id", userId);

    if (error) {
      alert(error.message);
      return;
    }

    refreshUsersQueries();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <ClipLoader color="#0b3d2e" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-[#0b3d2e]">Users & Roles</h2>
        <p className="text-xs text-gray-500">
          Review supplier upgrade requests and manage user permissions.
        </p>
      </div>

      {/* قسم طلبات التحويل لـ Supplier */}
      <section className="rounded-3xl border border-amber-200 bg-amber-50/50 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#0b3d2e]">
            <Store className="h-5 w-5" />
            <h3 className="text-base font-black">
              Pending Supplier Requests ({pendingSuppliers.length})
            </h3>
          </div>
        </div>

        {pendingSuppliers.length === 0 ? (
          <p className="text-xs text-gray-500">
            No pending supplier requests at the moment.
          </p>
        ) : (
          <div className="space-y-3">
            {pendingSuppliers.map((user: any) => (
              <div
                key={user.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {user.full_name || "Unnamed User"}
                  </p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                  <span className="mt-1 inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    Currently: {user.role} • Requested: Supplier
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDecision(user.id, "approve_supplier")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0b3d2e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0f523d]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Approve as Supplier</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDecision(user.id, "keep_customer")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 transition hover:bg-gray-50"
                  >
                    <XCircle className="h-4 w-4 text-red-500" />
                    <span>Keep as Customer</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* جدول جميع المستخدمين */}
      <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm overflow-x-auto">
        <h3 className="mb-4 text-base font-black text-[#0b3d2e]">
          All Accounts ({users.length})
        </h3>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-bold uppercase text-gray-400">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Current Role</th>
              <th className="py-3 px-4">Supplier Status</th>
              <th className="py-3 px-4">Change Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs">
            {users.map((u: any) => (
              <tr key={u.id} className="hover:bg-gray-50/60">
                <td className="py-3.5 px-4">
                  <p className="font-bold text-gray-800">
                    {u.full_name || "User"}
                  </p>
                  <p className="text-gray-400">{u.email}</p>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#0b3d2e]/10 px-2.5 py-1 text-[11px] font-bold uppercase text-[#0b3d2e]">
                    {u.role === "owner" ? (
                      <Shield className="h-3 w-3" />
                    ) : (
                      <UserCheck className="h-3 w-3" />
                    )}
                    {u.role}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="text-[11px] font-semibold capitalize text-gray-500">
                    {u.supplier_request || "none"}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  {u.role === "owner" ? (
                    <span className="text-[11px] font-bold text-gray-400">
                      Protected
                    </span>
                  ) : (
                    <select
                      value={u.role || "customer"}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 outline-none focus:border-[#0b3d2e]"
                    >
                      <option value="customer">Customer</option>
                      <option value="supplier">Supplier</option>
                    </select>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
