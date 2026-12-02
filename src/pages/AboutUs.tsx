import { FaStore, FaLeaf, FaShieldAlt, FaHandshake } from "react-icons/fa";

export default function AboutUs() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Who We Are
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          About ViVA
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          Welcome to ViVA — your premier destination for quality, convenience,
          and modern living. We bring everything you need right to your
          doorstep.
        </p>
      </div>

      {/* Hero Banner / Vision Box */}
      <div className="bg-[#0b3d2e] rounded-3xl p-8 md:p-12 text-white shadow-lg mb-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-emerald-300 text-4xl">
          <FaStore />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-black">Live Better Every Day</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            Founded with a passion for excellence, ViVA bridges the gap between
            top-tier suppliers and everyday shoppers. We curate exceptional
            products ranging from lifestyle essentials to unique finds, ensuring
            unmatched value and reliability.
          </p>
        </div>
      </div>

      {/* Core Values / Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaLeaf />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Quality Guaranteed
          </h3>
          <p className="text-xs text-gray-500">
            We handpick our products to ensure they meet the highest standards
            of quality and durability.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaShieldAlt />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Secure Shopping
          </h3>
          <p className="text-xs text-gray-500">
            Your privacy and secure transactions are our top priorities from
            checkout to delivery.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaHandshake />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Trusted Partners
          </h3>
          <p className="text-xs text-gray-500">
            Working closely with dedicated suppliers and merchants to bring you
            the best variety on the market.
          </p>
        </div>
      </div>

      {/* Our Story / Mission Section */}
      <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm space-y-6 text-gray-600 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">Our Mission</h2>
          <p>
            At ViVA, our mission is simple: to make online shopping seamless,
            transparent, and enjoyable. Whether you are looking for everyday
            essentials or exploring new categories, we are committed to
            delivering an exceptional experience built on trust and customer
            satisfaction.
          </p>
        </section>

        <hr className="border-gray-100" />

        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">
            Why Choose Us?
          </h2>
          <p>
            We put our customers first. From a lightning-fast responsive
            interface and smart search filters to reliable order tracking and
            dedicated supplier dashboards, every feature we build is designed to
            make your journey with us effortless.
          </p>
        </section>
      </div>
    </main>
  );
}
