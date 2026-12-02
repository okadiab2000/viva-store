import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/services/supabase";
import {
  Package,
  Users,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function AdminOverview() {
  const [selectedMetric, setSelectedMetric] = useState<
    "products" | "users" | "revenue" | "orders"
  >("products");
  const [timeRange, setTimeRange] = useState<string>("1M"); // الخيارات: 1W, 2W, 1M, 3M, 6M, 9M, 12M

  // جلب الإحصائيات العامة
  const { data: stats, isLoading } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [productsRes, usersRes] = await Promise.all([
        supabase
          .from("products")
          .select("id, price, created_at", { count: "exact" }),
        supabase.from("profiles").select("id, created_at", { count: "exact" }),
      ]);

      const totalProducts = productsRes.count || 0;
      const totalUsers = usersRes.count || 0;
      const totalPrice =
        productsRes.data?.reduce(
          (sum, item) => sum + (Number(item.price) || 0),
          0,
        ) || 0;

      return {
        totalProducts,
        totalUsers,
        totalPrice,
        productsList: productsRes.data || [],
        usersList: usersRes.data || [],
      };
    },
  });

  // توليد بيانات وهمية/تحليلية للرسم البياني بناءً على الفترة الزمنية المختارة والمقياس المحدد
  const getChartData = () => {
    // هنا نقدر نخصص عدد النقاط بناءً على الـ timeRange (أسبوعي، شهر، إلخ)
    const pointsCount =
      timeRange === "1W"
        ? 7
        : timeRange === "2W"
          ? 14
          : timeRange === "1M"
            ? 30
            : timeRange === "3M"
              ? 12
              : 6;

    const dummyData = [];
    const baseValue =
      selectedMetric === "products"
        ? stats?.totalProducts || 50
        : selectedMetric === "users"
          ? stats?.totalUsers || 10
          : selectedMetric === "revenue"
            ? stats?.totalPrice || 1000
            : 25;

    for (let i = pointsCount; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i * (timeRange === "1M" ? 1 : 3));

      dummyData.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        value: Math.max(
          10,
          Math.floor(
            baseValue * (0.8 + Math.random() * 0.4 * (1 - i / pointsCount)),
          ),
        ),
      });
    }
    return dummyData;
  };

  if (isLoading)
    return <p className="text-xs text-gray-500">Loading overview...</p>;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-[#0b3d2e]">
          Dashboard Overview
        </h2>
        <p className="text-xs text-gray-500">
          Welcome back, Owner. Click any card to inspect performance analytics.
        </p>
      </div>

      {/* بطاقات الإحصائيات التفاعلية */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* بطاقة المنتجات */}
        <div
          onClick={() => setSelectedMetric("products")}
          className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer shadow-sm flex items-center gap-4 ${
            selectedMetric === "products"
              ? "border-[#0b3d2e] ring-2 ring-[#0b3d2e]/20 bg-emerald-50/20"
              : "border-gray-100 hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center text-xl">
            <Package />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase">
              Total Products
            </p>
            <h3 className="text-xl font-black text-gray-800">
              {stats?.totalProducts}
            </h3>
          </div>
        </div>

        {/* بطاقة المستخدمين */}
        <div
          onClick={() => setSelectedMetric("users")}
          className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer shadow-sm flex items-center gap-4 ${
            selectedMetric === "users"
              ? "border-[#0b3d2e] ring-2 ring-[#0b3d2e]/20 bg-emerald-50/20"
              : "border-gray-100 hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl">
            <Users />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase">
              Total Users
            </p>
            <h3 className="text-xl font-black text-gray-800">
              {stats?.totalUsers}
            </h3>
          </div>
        </div>

        {/* بطاقة قيمة المخزون */}
        <div
          onClick={() => setSelectedMetric("revenue")}
          className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer shadow-sm flex items-center gap-4 ${
            selectedMetric === "revenue"
              ? "border-[#0b3d2e] ring-2 ring-[#0b3d2e]/20 bg-emerald-50/20"
              : "border-gray-100 hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
            <DollarSign />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase">
              Inventory Value
            </p>
            <h3 className="text-xl font-black text-gray-800">
              ${stats?.totalPrice.toFixed(2)}
            </h3>
          </div>
        </div>

        {/* بطاقة الطلبات */}
        <div
          onClick={() => setSelectedMetric("orders")}
          className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer shadow-sm flex items-center gap-4 ${
            selectedMetric === "orders"
              ? "border-[#0b3d2e] ring-2 ring-[#0b3d2e]/20 bg-emerald-50/20"
              : "border-gray-100 hover:border-gray-200"
          }`}
        >
          <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-xl">
            <ShoppingCart />
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase">
              Active Orders
            </p>
            <h3 className="text-xl font-black text-gray-800">12</h3>
          </div>
        </div>
      </div>

      {/* قسم الرسم البياني التفاعلي */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-base font-black text-[#0b3d2e] capitalize flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              {selectedMetric} Analytics & Growth
            </h3>
            <p className="text-xs text-gray-400">
              Detailed performance over the selected timeframe.
            </p>
          </div>

          {/* أزرار الفلترة الزمنية (أسبوعي، شهري، إلخ) */}
          <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200 text-xs font-bold">
            {[
              { label: "1W", val: "1W" },
              { label: "2W", val: "2W" },
              { label: "1M", val: "1M" },
              { label: "3M", val: "3M" },
              { label: "6M", val: "6M" },
              { label: "9M", val: "9M" },
              { label: "1Y", val: "12M" },
            ].map((range) => (
              <button
                key={range.val}
                onClick={() => setTimeRange(range.val)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  timeRange === range.val
                    ? "bg-[#0b3d2e] text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-200/50"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* عرض الرسم البياني بـ Recharts */}
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={getChartData()}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0b3d2e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0b3d2e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0f0f0"
              />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-[#0b3d2e] text-white p-3 rounded-2xl shadow-xl border border-white/10 text-xs space-y-1">
                        <p className="font-bold text-emerald-200">
                          {data.date}
                        </p>
                        <div className="flex items-center justify-between gap-4 pt-1 border-t border-white/10">
                          <span className="text-white/80 capitalize">
                            {selectedMetric}:
                          </span>
                          <span className="font-black text-sm">
                            {selectedMetric === "revenue"
                              ? `$${data.value.toLocaleString()}`
                              : data.value.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#0b3d2e"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorMetric)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
