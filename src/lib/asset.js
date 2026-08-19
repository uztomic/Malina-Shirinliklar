/**
 * public/ ichidagi fayl manzilini to'g'ri prefiks bilan qaytaradi.
 *
 * GitHub Pages'da sayt ildizda emas, `/Malina-Shirinliklar/` ostida turadi.
 * Vite kod ichidagi oddiy matn ko'rinishidagi yo'llarni o'zi tuzatmaydi,
 * shuning uchun rasm manzillarini shu funksiya orqali beramiz.
 */
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${String(path ?? "").replace(/^\//, "")}`;
