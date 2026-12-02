import { useState } from "react";
import { FaCalendarAlt, FaUser, FaArrowRight, FaTimes } from "react-icons/fa";

type BlogPost = {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  image: string;
  excerpt: string;
  content: string;
};

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Essential Tips for Smart Online Shopping in 2026",
    category: "Shopping Guide",
    date: "November 12, 2026",
    author: "ViVA Team",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop",
    excerpt:
      "Discover how to find the best deals, verify quality, and make the most out of your e-commerce shopping experience.",
    content:
      "Online shopping has evolved rapidly, offering unprecedented convenience right at your fingertips. To get the best value, always compare prices, read verified buyer reviews, keep an eye out for seasonal discounts, and make sure you're shopping from trusted merchants like ViVA. Planning your purchases ahead of time and utilizing smart search and filtering tools can save you both time and money.",
  },
  {
    id: 2,
    title: "How to Build and Organize Your Dream Home Setup",
    category: "Lifestyle",
    date: "November 5, 2026",
    author: "Sarah Jenkins",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
    excerpt:
      "Transform your living space with minimalist organization techniques, smart storage solutions, and aesthetic touches.",
    content:
      "Creating a harmonious living environment starts with decluttering and prioritizing functionality. Focus on multi-purpose furniture, clean color palettes, and organizing essential items in accessible storage compartments. Small changes in your daily space can dramatically boost your productivity and mental well-being.",
  },
  {
    id: 3,
    title: "Behind the Scenes: Empowering Local Suppliers on ViVA",
    category: "Company News",
    date: "October 28, 2026",
    author: "Muhammad Ismail",
    image:
      "https://images.unsplash.com/photo-1556742049-0a67d5e89d14?q=80&w=800&auto=format&fit=crop",
    excerpt:
      "Learn how our dedicated supplier dashboard and direct-to-consumer approach are supporting independent merchants.",
    content:
      "At ViVA, we believe in uplifting local businesses and independent merchants. Our custom supplier portal empowers vendors to manage inventory, update product imagery with drag-and-drop ordering, and set competitive discounts seamlessly. Together, we are building a robust ecosystem rooted in transparency and growth.",
  },
];

export default function Blog() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Our Journal
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          ViVA Blog & Insights
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
          Explore expert tips, shopping guides, lifestyle inspiration, and the
          latest news from the ViVA team.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between transition hover:shadow-md group"
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#0b3d2e] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-2">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUser /> {post.author}
                  </span>
                </div>
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[#0b3d2e] transition">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-0">
              <button
                onClick={() => setActivePost(post)}
                className="flex items-center gap-2 text-xs font-bold text-[#0b3d2e] hover:gap-3 transition-all cursor-pointer"
              >
                <span>Read Article</span>
                <FaArrowRight className="text-[10px]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Article Detail Modal */}
      {activePost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in">
            <div className="relative h-64 bg-gray-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                {activePost.category}
              </span>
              <h2 className="text-2xl font-black text-[#0b3d2e] mt-3 mb-2">
                {activePost.title}
              </h2>
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-6 pb-4 border-b border-gray-100">
                <span className="flex items-center gap-1">
                  <FaCalendarAlt /> {activePost.date}
                </span>
                <span className="flex items-center gap-1">
                  <FaUser /> {activePost.author}
                </span>
              </div>

              <div className="text-gray-600 text-sm leading-relaxed space-y-4">
                <p>{activePost.content}</p>
                <p>
                  We are constantly expanding our insights and tips to ensure
                  you have the best information right when you need it. Stay
                  tuned for more updates, product reviews, and shopping guides
                  coming soon to the ViVA Journal!
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setActivePost(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#0b3d2e] text-white font-bold text-xs hover:bg-[#0f523d] transition shadow-sm"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
