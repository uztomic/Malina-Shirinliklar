/** Raqamni "245 000" ko'rinishida chiqaradi (ajratgich — uzluksiz probel). */
export function formatSum(value) {
  if (value == null || Number.isNaN(value)) return "";
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

/** Kiritilayotgan telefonni +998 __ ___ __ __ ko'rinishiga keltiradi. */
export function maskPhone(input) {
  let digits = (input || "").replace(/\D/g, "");
  if (digits.startsWith("998")) digits = digits.slice(3);
  digits = digits.slice(0, 9);

  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 5),
    digits.slice(5, 7),
    digits.slice(7, 9),
  ].filter(Boolean);

  return digits ? `+998 ${parts.join(" ")}` : "";
}

/** Telefon to'liq kiritilganini tekshiradi (9 ta raqam). */
export function isValidPhone(input) {
  const digits = (input || "").replace(/\D/g, "");
  const local = digits.startsWith("998") ? digits.slice(3) : digits;
  return local.length === 9;
}

/** Do'kon hozir ochiqmi? (Toshkent vaqti bo'yicha, 08:00–21:00) */
export function isOpenNow(openHour = 8, closeHour = 21) {
  const now = new Date();
  const tashkent = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Tashkent" })
  );
  const h = tashkent.getHours();
  return h >= openHour && h < closeHour;
}

/** Bugundan boshlab minimal sana (input[type=date] uchun). */
export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}
