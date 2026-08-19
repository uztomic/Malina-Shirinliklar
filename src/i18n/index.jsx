import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import uz from "./uz";
import ru from "./ru";
import en from "./en";

const DICTS = { uz, ru, en };
const STORAGE_KEY = "malina.lang";

export const LANGS = [
  { code: "uz", short: "UZ", label: "O'zbekcha" },
  { code: "ru", short: "RU", label: "Русский" },
  { code: "en", short: "EN", label: "English" },
];

/** Brauzer tilidan taxmin qilish (birinchi tashrifda) */
function detectLang() {
  if (typeof window === "undefined") return "uz";
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && DICTS[saved]) return saved;

  // Asosiy auditoriya o'zbek tilida, shu bilan birga mahalliy qurilmalarning
  // ko'pchiligida tizim tili "en-US" bo'lib turadi. Shuning uchun faqat
  // aniq rus tilidagi brauzerni RU ga o'tkazamiz, qolgani uchun UZ.
  const nav = (navigator.languages?.[0] || navigator.language || "uz").toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  return "uz";
}

/** "a.b.c" ko'rinishidagi yo'l bo'yicha qiymat olish */
function resolve(dict, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), dict);
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(detectLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    const dict = DICTS[lang];
    document.title = dict.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", dict.meta.description);
  }, [lang]);

  /** t("hero.title1") → matn. Topilmasa o'zbekchaga, keyin kalitning o'ziga qaytadi. */
  const t = useCallback(
    (path) => {
      const value = resolve(DICTS[lang], path);
      if (value !== undefined) return value;
      const fallback = resolve(DICTS.uz, path);
      if (fallback !== undefined) return fallback;
      if (import.meta.env.DEV) console.warn(`[i18n] kalit topilmadi: ${path}`);
      return path;
    },
    [lang]
  );

  /** tv({uz,ru,en}) → joriy tildagi qiymat (data fayllari uchun) */
  const tv = useCallback(
    (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[lang] ?? obj.uz ?? ""),
    [lang]
  );

  const setLang = useCallback((code) => {
    if (DICTS[code]) setLangState(code);
  }, []);

  const value = useMemo(() => ({ lang, setLang, t, tv }), [lang, setLang, t, tv]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang() faqat <LangProvider> ichida ishlaydi");
  return ctx;
}
