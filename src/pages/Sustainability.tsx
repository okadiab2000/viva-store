import { FaLeaf, FaRecycle, FaBox, FaTree } from "react-icons/fa";

export default function Sustainability() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Our Green Commitment
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Sustainability at ViVA
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          We believe that modern living should go hand in hand with
          environmental responsibility. Discover how we are building a greener
          and more sustainable future.
        </p>
      </div>

      {/* Hero Banner / Eco-Friendly Vision */}
      <div className="bg-[#0b3d2e] rounded-3xl p-8 md:p-12 text-white shadow-lg mb-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-emerald-300 text-4xl">
          <FaLeaf />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-black">
            Protecting Our Planet, One Order at a Time
          </h2>
          <p className="text-white/80 text-sm leading-relaxed">
            At ViVA, sustainability isn't just a buzzword—it's a core pillar of
            our operations. From partnering with eco-conscious suppliers to
            minimizing packaging waste, we are dedicated to reducing our
            environmental footprint across every step of the shopping journey.
          </p>
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaRecycle />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Eco-Friendly Packaging
          </h3>
          <p className="text-xs text-gray-500">
            We use recyclable, biodegradable, and minimal packaging materials to
            eliminate single-use plastics.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaTree />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Responsible Sourcing
          </h3>
          <p className="text-xs text-gray-500">
            We partner closely with merchants and suppliers who prioritize
            ethical production and sustainable materials.
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-[#0b3d2e] flex items-center justify-center text-lg mb-4">
            <FaBox />
          </div>
          <h3 className="font-bold text-gray-800 text-sm mb-1">
            Waste Reduction
          </h3>
          <p className="text-xs text-gray-500">
            Optimized inventory management and logistics to minimize excess
            stock and carbon emissions in transit.
          </p>
        </div>
      </div>

      {/* Detailed Content Box */}
      <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm space-y-6 text-gray-600 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">
            Our Ongoing Goals
          </h2>
          <p>
            We are continuously evaluating our supply chain to find innovative
            ways to be greener. By 2027, our goal is to transition 100% of our
            delivery packaging to fully compostable and recycled materials,
            ensuring that convenience never comes at the planet's expense.
          </p>
        </section>

        <hr className="border-gray-100" />

        <section>
          <h2 className="text-lg font-bold text-[#0b3d2e] mb-2">
            How You Can Help
          </h2>
          <p>
            Every choice matters. When you shop with ViVA, you support a
            business model rooted in conscious consumerism. You can join our
            mission by properly recycling your delivery boxes and supporting
            sustainable product lines in our store.
          </p>
        </section>
      </div>
    </main>
  );
}
