/**
 * public/ ichidagi fayl manzilini to'g'ri prefiks bilan qaytaradi.
 *
 * GitHub Pages'da sayt ildizda emas, `/Malina-Shirinliklar/` ostida turadi.
 * Vite kod ichidagi oddiy matn ko'rinishidagi yo'llarni o'zi tuzatmaydi,
 * shuning uchun rasm manzillarini shu funksiya orqali beramiz.
 *
 * To'liq manzil (https://…) yoki data:/blob: berilsa — o'zgartirilmaydi,
 * ya'ni products.js da tashqi havola ko'rsatsangiz ham ishlaydi.
 */
export const asset = (path) => {
  const value = String(path ?? "");
  if (/^(https?:|data:|blob:|\/\/)/i.test(value)) return value;
  return `${import.meta.env.BASE_URL}${value.replace(/^\//, "")}`;
};
