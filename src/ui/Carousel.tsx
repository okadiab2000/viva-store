import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { supabase } from "@/services/supabase";

type CarouselSlide = {
  id: number | string;
  title: string;
  subtitle: string;
  badge?: string;
  image_url: string;
  bg_color?: string;
  button_bg_color?: string;
  text_color?: string;
  button_text?: string;
  button_link?: string;
};

// البيانات الافتراضية لمنع وميض أو تأخير ظهور الشاشات

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<CarouselSlide[]>([]); // تبدأ بالافتراضي لمنع الـ Flicker

  useEffect(() => {
    async function fetchSlides() {
      const { data, error } = await supabase
        .from("carousel_slides")
        .select("*")
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        setSlides(data); // تحديث الداتا بالحلافة الحقيقية من Supabase
      }
    }
    fetchSlides();
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[currentSlide];

  return (
    <section className="mx-auto max-w-7xl px-4 mt-6">
      <div
        style={slide.bg_color ? { backgroundColor: slide.bg_color } : {}}
        className="relative overflow-hidden rounded-3xl bg-[#0b3d2e] text-white shadow-xl transition-all duration-700 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between min-h-105"
      >
        {/* النصوص والزر */}
        <div className="z-10 max-w-lg space-y-4 text-center md:text-left">
          <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-200">
            {slide.badge || "FEATURED COLLECTION"}
          </span>
          <h1
            style={slide.text_color ? { color: slide.text_color } : {}}
            className="text-3xl md:text-5xl font-black leading-tight"
          >
            {slide.title}
          </h1>
          <p
            style={
              slide.text_color ? { color: slide.text_color, opacity: 0.85 } : {}
            }
            className="text-white/80 text-sm md:text-base leading-relaxed"
          >
            {slide.subtitle}
          </p>
          <div className="pt-2">
            <Link
              to={slide.button_link || "/shop"}
              style={
                slide.button_bg_color
                  ? { backgroundColor: slide.button_bg_color, color: "#0b3d2e" }
                  : {}
              }
              className="inline-flex items-center gap-2 bg-[#d9e0b8] text-[#0b3d2e] font-bold px-8 py-3.5 rounded-2xl transition hover:opacity-90 shadow-md"
            >
              <span>{slide.button_text || "Shop Now"}</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>

        {/* الصورة */}
        <div className="z-10 mt-8 md:mt-0 w-full md:w-1/2 flex justify-center">
          <div className="relative h-64 md:h-80 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
            <img
              src={slide.image_url}
              alt={slide.title}
              className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
            />
          </div>
        </div>

        {/* مؤشرات التبديل السفلية */}
        <div className="absolute bottom-6 left-1/2 md:left-16 transform -translate-x-1/2 md:translate-x-0 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentSlide === idx
                  ? "w-8 bg-emerald-300"
                  : "w-2.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
