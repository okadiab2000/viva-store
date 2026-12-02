import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    allCategories: "All Categories",
    home: "Home",
    shop: "Shop",
    cart: "Cart",
    searchPlaceholder: "Search products...",
    welcome: "Welcome to ViVA",
  },
  ar: {
    allCategories: "جميع الأقسام",
    home: "الرئيسية",
    shop: "المتجر",
    cart: "السلة",
    searchPlaceholder: "ابحث عن المنتجات...",
    welcome: "أهلاً بك في متجر فيفا",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem("viva_lang") as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("viva_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
