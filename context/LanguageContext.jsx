"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations"; // عدّل المسار حسب مكان ملف الترجمة عندك

const LanguageContext = createContext({
  lang: "en",
  isRTL: false,
  t: translations.en,
  setLang: () => {},
  toggleLanguage: () => {},
});

const STORAGE_KEY = "weblo-lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  const applyDocumentLang = (nextLang) => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
      document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr";
    }
  };

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    const initialLang = saved === "ar" || saved === "en" ? saved : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLangState(initialLang);
    applyDocumentLang(initialLang);
  }, []);

  const setLang = (nextLang) => {
    const resolved = nextLang === "ar" ? "ar" : "en";
    setLangState(resolved);
    applyDocumentLang(resolved);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, resolved);
    }
  };

  const toggleLanguage = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  const value = {
    lang,
    isRTL: lang === "ar",
    t: translations[lang] || translations.en,
    setLang,
    toggleLanguage,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
