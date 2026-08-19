import { site } from "../data/site";
import { formatSum } from "./format";

/**
 * Buyurtmani yuborishning YAGONA joyi.
 *
 * Hozir: backendsiz — matn yasaladi va Telegram/WhatsApp orqali yuboriladi.
 * Keyinchalik Telegram bot yoki Supabase qo'shmoqchi bo'lsangiz, faqat shu
 * fayldagi sendOrder() ni almashtiring — qolgan UI o'zgarishsiz ishlaydi.
 */

/**
 * Buyurtma matnini yasaydi.
 * @param {Array}  items - savatdagi mahsulotlar [{ product, qty }]
 * @param {Object} form  - { name, phone, branch, delivery, date, time, note }
 * @param {Object} i18n  - { t, tv } — i18n dan olinadi
 */
export function buildOrderText(items, form, { t, tv }) {
  const lines = [];

  lines.push(`🍰 ${t("order.heading")} — ${site.fullName}`);
  lines.push("");
  lines.push(`👤 ${t("order.name")}: ${form.name}`);
  lines.push(`📞 ${t("order.phone")}: ${form.phone}`);
  if (form.branch) lines.push(`📍 ${t("order.branch")}: ${form.branch}`);
  if (form.date || form.time) {
    lines.push(`🕒 ${t("order.when")}: ${[form.date, form.time].filter(Boolean).join(", ")}`);
  }

  lines.push("");
  lines.push(`🧾 ${t("order.items")}:`);

  let total = 0;
  let hasOnRequest = false;

  items.forEach(({ product, qty }, i) => {
    const name = tv(product.name);
    const unit = tv(product.unit);

    if (product.price == null) {
      hasOnRequest = true;
      lines.push(`${i + 1}. ${name} (${unit}) × ${qty} — ${t("order.onRequest")}`);
    } else {
      const sum = product.price * qty;
      total += sum;
      lines.push(
        `${i + 1}. ${name} (${unit}) × ${qty} — ${formatSum(sum)} ${t("common.sum")}`
      );
    }
  });

  lines.push("");
  lines.push(
    `💰 ${t("order.total")}: ${formatSum(total)} ${t("common.sum")}` +
      (hasOnRequest ? ` + ${t("order.onRequest")}` : "")
  );

  if (form.note?.trim()) {
    lines.push("");
    lines.push(`📝 ${t("order.note")}: ${form.note.trim()}`);
  }

  lines.push("");
  lines.push(`— ${t("order.source")}`);

  return lines.join("\n");
}

/** Matnni clipboard'ga nusxalash (eski brauzerlar uchun zaxira usul bilan). */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* pastdagi zaxira usulga o'tamiz */
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Telegram: aniq foydalanuvchiga oldindan matn to'ldirish imkoni yo'q,
 * shuning uchun matnni nusxalaymiz va chatni ochamiz.
 */
export async function sendViaTelegram(text) {
  const copied = await copyText(text);
  window.open(site.social.telegram, "_blank", "noopener,noreferrer");
  return copied;
}

/** WhatsApp: matn to'liq oldindan to'ldirilgan holda ochiladi. */
export function sendViaWhatsapp(text) {
  const url = `https://wa.me/${site.phoneWa}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Telefon qilish. */
export function callShop() {
  window.location.href = `tel:${site.phoneRaw}`;
}
