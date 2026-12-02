import { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext"; // مسار الـ Context اللي عملناه فوق

type Country = {
  code: string;
  name: string;
  lang: "en" | "ar";
};

const countries: Country[] = [
  { code: "US", name: "United States", lang: "en" },
  { code: "GB", name: "United Kingdom", lang: "en" },
  { code: "SA", name: "Saudi Arabia", lang: "ar" },
  { code: "EG", name: "Egypt", lang: "ar" },
];

export default function CountryDropdown() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // تحديد الدولة الحالية بناءً على اللغة المفعلة
  const currentCountry = countries.find((c) => c.lang === lang) || countries[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-4 rounded-xl bg-[#0b3d2e] px-4 py-2.5 text-white shadow-md transition hover:bg-[#0f523d] text-xs font-bold"
      >
        <span>
          {currentCountry.code} {currentCountry.name}
        </span>
        <FaChevronDown
          className={`text-[10px] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-gray-100 shadow-xl z-50 overflow-hidden py-1">
          {countries.map((country) => {
            const isSelected = currentCountry.code === country.code;
            return (
              <button
                key={country.code}
                onClick={() => {
                  setLang(country.lang); // تغيير لغة الموقع بالكامل
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-left transition ${
                  isSelected
                    ? "bg-[#0b3d2e] text-white"
                    : "text-gray-700 hover:bg-[#0b3d2e]/10 hover:text-[#0b3d2e]"
                }`}
              >
                <span className="uppercase opacity-80">{country.code}</span>
                <span>{country.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
