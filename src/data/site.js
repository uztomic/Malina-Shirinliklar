/**
 * Saytning barcha o'zgaruvchan ma'lumotlari shu yerda.
 * Telefon, manzil yoki ijtimoiy tarmoq o'zgarsa — faqat shu faylni tahrirlang.
 */

export const site = {
  name: "Malina",
  fullName: "Malina Shirinliklari",
  tagline: { uz: "Shirinliklar olami", ru: "Мир сладостей", en: "World of Sweets" },

  // Telefon
  phone: "+998 91 059 20 22",
  phoneRaw: "+998910592022",
  phoneWa: "998910592022", // wa.me uchun (+ va bo'shliqsiz)

  // Ish vaqti
  hours: { open: "08:00", close: "21:00" },

  // Ijtimoiy tarmoqlar
  social: {
    instagram: "https://www.instagram.com/malina.shirinliklari",
    instagramHandle: "@malina.shirinliklari",
    telegram: "https://t.me/malinashirinliklarolami",
    telegramHandle: "@malinashirinliklarolami",
    facebook: "https://www.facebook.com/",
    facebookLabel: "Malina choy",
  },

  // Statistika (Hero va Stats bo'limi uchun)
  stats: {
    followers: 21400,
    posts: 307,
    branches: 3,
    years: 8,
  },
};

export const CATEGORIES = [
  { id: "all", label: { uz: "Barchasi", ru: "Все", en: "All" }, icon: "sparkles" },
  { id: "tortlar", label: { uz: "Tortlar", ru: "Торты", en: "Cakes" }, icon: "cake" },
  { id: "desert", label: { uz: "Desertlar", ru: "Десерты", en: "Desserts" }, icon: "iceCream" },
  { id: "pechenye", label: { uz: "Pechenye", ru: "Печенье", en: "Cookies" }, icon: "cookie" },
  { id: "milliy", label: { uz: "Milliy shirinlik", ru: "Восточные сладости", en: "Traditional" }, icon: "candy" },
  { id: "choy", label: { uz: "Choy", ru: "Чай", en: "Tea" }, icon: "cup" },
];

/** Navigatsiya havolalari (Navbar, MobileMenu va Footer uchun umumiy). */
export const NAV_LINKS = [
  { id: "about", href: "#about" },
  { id: "menu", href: "#menu" },
  { id: "gallery", href: "#gallery" },
  { id: "branches", href: "#branches" },
  { id: "contact", href: "#contact" },
];
