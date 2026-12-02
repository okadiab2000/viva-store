import { Link } from "react-router-dom";
import { FaLightbulb, FaArrowRight } from "react-icons/fa";

export default function Inspiration() {
  // بيانات وهمية لأفكار ملهمة أو إطلالات (يمكنك استبدالها بمنتجات أو صور حقيقية)
  const inspirations = [
    {
      id: 1,
      title: "Elevate Your Daily Routine",
      category: "Lifestyle & Care",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=60",
      description:
        "Discover how small additions to your daily self-care routine can bring a huge impact to your mood and energy.",
    },
    {
      id: 2,
      title: "Smart Home Organization Ideas",
      category: "Home & Living",
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=60",
      description:
        "Transform your living space into a clean, minimalist haven with our smart storage and lifestyle solutions.",
    },
    {
      id: 3,
      title: "The Ultimate Gift Guide for Loved Ones",
      category: "Special Occasions",
      image:
        "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&auto=format&fit=crop&q=60",
      description:
        "Find unique, thoughtful gifts that will put a smile on everyone's face this season.",
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="flex items-center gap-2 rounded-full bg-[#0b3d2e]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b3d2e] mb-3">
          <FaLightbulb className="text-sm" />
          <span>Creative Hub</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-[#0b3d2e]">
          Get Inspired & Live Better
        </h1>
        <p className="text-gray-500 mt-3 max-w-xl text-base md:text-lg">
          Explore curated stories, lifestyle trends, and creative ideas designed
          to help you make the most out of every purchase.
        </p>
      </div>

      {/* Inspiration Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {inspirations.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Image Container */}
            <div className="relative h-72 w-full overflow-hidden bg-gray-100">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#0b3d2e] shadow-sm">
                {item.category}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="text-xl font-bold text-[#0b3d2e] group-hover:text-[#0f523d] transition">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0b3d2e] transition hover:text-[#0f523d]"
                >
                  <span>Explore Collection</span>
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter Banner inside Inspiration */}
      <div className="mt-20 rounded-3xl bg-[#0b3d2e] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
        <div className="max-w-xl">
          <h2 className="text-2xl md:text-3xl font-extrabold">
            Want daily inspiration in your inbox?
          </h2>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Subscribe to our newsletter to get the latest trends, lifestyle
            tips, and exclusive offers straight to you.
          </p>
        </div>
        <div className="flex w-full md:w-auto flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="rounded-xl px-4 py-3 text-gray-800 outline-none w-full sm:w-72 bg-white"
          />
          <button className="rounded-xl bg-white text-[#0b3d2e] px-6 py-3 font-bold transition hover:bg-gray-100 shadow-md">
            Subscribe
          </button>
        </div>
      </div>
    </main>
  );
}
