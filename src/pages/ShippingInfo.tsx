import {
  FaShippingFast,
  FaBoxOpen,
  FaGlobeAmericas,
  FaClock,
} from "react-icons/fa";

export default function ShippingInfo() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Delivery & Transport
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Shipping Information
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          We strive to deliver your orders as quickly and safely as possible.
          Here is everything you need to know about our shipping policies and
          delivery times.
        </p>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-xl mb-4">
            <FaShippingFast />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Fast Delivery
          </h3>
          <p className="text-xs text-gray-500">
            Quick dispatch and reliable courier services.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-xl mb-4">
            <FaBoxOpen />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Secure Packaging
          </h3>
          <p className="text-xs text-gray-500">
            Every item is carefully packed to prevent damage.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-xl mb-4">
            <FaGlobeAmericas />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Wide Coverage
          </h3>
          <p className="text-xs text-gray-500">
            Shipping available across all major regions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-xl mb-4">
            <FaClock />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Real-time Tracking
          </h3>
          <p className="text-xs text-gray-500">
            Track your order status every step of the way.
          </p>
        </div>
      </div>

      {/* Detailed Content Box */}
      <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm space-y-8 text-gray-600 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-3">
            1. Processing Time
          </h2>
          <p>
            All orders are processed within 1-2 business days. Orders are not
            shipped or delivered on weekends or holidays. If we are experiencing
            a high volume of orders, shipments may be delayed by a few days.
            Please allow additional days in transit for delivery.
          </p>
        </section>

        <hr className="border-gray-100" />

        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-3">
            2. Shipping Rates & Delivery Estimates
          </h2>
          <p className="mb-3">
            Shipping charges for your order will be calculated and displayed at
            checkout based on your location and order weight.
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-gray-600 pl-2">
            <li>
              <strong className="text-gray-800">Standard Shipping:</strong> 3-5
              business days.
            </li>
            <li>
              <strong className="text-gray-800">Express Shipping:</strong> 1-2
              business days.
            </li>
          </ul>
        </section>

        <hr className="border-gray-100" />

        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-3">
            3. Shipment Confirmation & Order Tracking
          </h2>
          <p>
            You will receive a shipment confirmation email once your order has
            shipped containing your tracking number(s). The tracking number will
            be active within 24 hours.
          </p>
        </section>

        <hr className="border-gray-100" />

        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-3">
            4. Damages & Issues
          </h2>
          <p>
            ViVA is not liable for any products damaged or lost during shipping.
            If you received your order damaged, please contact the shipment
            carrier to file a claim, or reach out to our support team directly
            to help resolve the issue.
          </p>
        </section>
      </div>
    </main>
  );
}
