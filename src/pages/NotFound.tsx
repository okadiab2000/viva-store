import { Link, useNavigate } from "react-router-dom";
import { Compass, Home, ShoppingBag, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm md:p-14">
        {/* Badge & Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0b3d2e]/10 text-[#0b3d2e]">
          <Compass className="h-10 w-10" />
        </div>

        <span className="inline-block rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#0b3d2e]">
          Error 404
        </span>

        {/* Heading & Description */}
        <h1 className="mt-4 text-3xl font-black text-[#0b3d2e] md:text-5xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
          The page you are looking for might have been moved, removed, or the
          link you followed is no longer available on ViVA.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0b3d2e] px-6 py-3 text-xs font-bold text-white shadow-md transition hover:bg-[#0f523d]"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-xs font-bold text-[#0b3d2e] transition hover:bg-gray-50"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Explore Shop</span>
          </Link>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </main>
  );
}
