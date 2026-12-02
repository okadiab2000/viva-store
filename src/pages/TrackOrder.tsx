import { useState } from "react";
import {
  FaTruck,
  FaBoxOpen,
  FaCheckCircle,
  FaSearch,
  FaClock,
} from "react-icons/fa";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState(false);

  // بيانات وهمية لمحاكاة تتبع الطلب عند البحث
  const [orderStatus] = useState({
    status: "Shipping", // Pending, Processing, Shipping, Delivered
    date: "June 8, 2026",
    estimatedDelivery: "June 12, 2026",
    shippingCompany: "FedEx Express",
    trackingNumber: "TRK-987654321",
  });

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setSearched(true);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      {/* Header */}
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="flex items-center gap-2 rounded-full bg-[#0b3d2e]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b3d2e] mb-3">
          <FaTruck className="text-sm" />
          <span>Order Status</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Track Your Order
        </h1>
        <p className="text-gray-500 mt-2 max-w-md text-sm md:text-base">
          Enter your order ID and email address below to check your shipment
          status and delivery updates.
        </p>
      </div>

      {/* Search Form */}
      <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-6 md:p-10 mb-12">
        <form
          onSubmit={handleTrack}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Order ID
            </label>
            <input
              type="text"
              placeholder="e.g. #98765"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
              className="rounded-xl border border-gray-200 px-4 py-3.5 text-gray-800 outline-none focus:border-[#0b3d2e] transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Billing Email
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-xl border border-gray-200 px-4 py-3.5 text-gray-800 outline-none focus:border-[#0b3d2e] transition"
            />
          </div>

          <div className="md:col-span-2 flex justify-center mt-2">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] px-8 py-4 font-bold text-white transition hover:bg-[#0f523d] shadow-lg w-full md:w-auto min-w-[220px]"
            >
              <FaSearch />
              <span>Track Order</span>
            </button>
          </div>
        </form>
      </div>

      {/* Tracking Result (Shows after search) */}
      {searched && (
        <div className="rounded-3xl bg-white border border-gray-100 shadow-xl p-6 md:p-10 animate-fade-in">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-gray-100 gap-4">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase">
                Order Reference
              </span>
              <h2 className="text-xl font-extrabold text-[#0b3d2e]">
                #{orderId}
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-[#0b3d2e]">
              <FaClock />
              <span>Estimated Delivery: {orderStatus.estimatedDelivery}</span>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-8 py-6 bg-gray-50 rounded-2xl px-6 text-sm">
            <div>
              <span className="text-gray-400 block text-xs">
                Courier Service
              </span>
              <span className="font-bold text-[#0b3d2e]">
                {orderStatus.shippingCompany}
              </span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">
                Tracking Number
              </span>
              <span className="font-bold text-[#0b3d2e]">
                {orderStatus.trackingNumber}
              </span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Order Date</span>
              <span className="font-bold text-[#0b3d2e]">
                {orderStatus.date}
              </span>
            </div>
          </div>

          {/* Stepper / Timeline */}
          <div className="mt-8">
            <h3 className="font-bold text-lg text-[#0b3d2e] mb-6">
              Shipment Progress
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b3d2e] text-white shadow-md z-10">
                  <FaBoxOpen />
                </div>
                <h4 className="font-bold text-sm text-[#0b3d2e] mt-3">
                  Order Placed
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  We have received your order.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b3d2e] text-white shadow-md z-10">
                  <FaClock />
                </div>
                <h4 className="font-bold text-sm text-[#0b3d2e] mt-3">
                  Processing
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Packing your items securely.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0b3d2e] text-white shadow-md z-10 animate-pulse">
                  <FaTruck />
                </div>
                <h4 className="font-bold text-sm text-[#0b3d2e] mt-3">
                  Shipping
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  On the way to your address.
                </p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center opacity-50">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-600 shadow-md z-10">
                  <FaCheckCircle />
                </div>
                <h4 className="font-bold text-sm text-gray-600 mt-3">
                  Delivered
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Package successfully delivered.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
