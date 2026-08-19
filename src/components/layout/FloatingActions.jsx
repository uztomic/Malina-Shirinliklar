import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { ArrowUp, Send, ShoppingBag } from "lucide-react";
import { useLang } from "../../i18n";
import { useCart } from "../../context/CartContext";
import { site } from "../../data/site";
import { formatSum } from "../../lib/format";

/**
 * Kompyuterda: o'ng pastda Telegram va "tepaga" tugmalari.
 * Telefonda: pastda doimiy savat paneli (savatda mahsulot bo'lsa).
 */
export default function FloatingActions() {
  const { t } = useLang();
  const { count, total, openCart } = useCart();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 600));

  return (
    <>
      {/* ── Kompyuter ── */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 lg:flex">
        <AnimatePresence>
          {scrolled && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 16 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="↑"
              className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-malina-700 shadow-card ring-1 ring-malina-900/5 transition hover:-translate-y-1 hover:shadow-lift"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        <a
          href={site.social.telegram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
          className="pointer-events-auto group relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-malina-600 to-malina-800 text-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-pulse-ring rounded-full bg-malina-500/50"
          />
          <Send size={22} className="relative" />
        </a>
      </div>

      {/* ── Telefon: pastdagi savat paneli ── */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 32 }}
            className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <button
              type="button"
              onClick={openCart}
              className="flex w-full items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-malina-700 to-malina-900 py-3.5 pl-4 pr-3 text-white shadow-lift active:scale-[0.99]"
            >
              <span className="flex items-center gap-3">
                <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/15">
                  <ShoppingBag size={19} />
                  <span className="absolute -right-1 -top-1 grid min-w-[20px] place-items-center rounded-full bg-crown px-1 text-[11px] font-extrabold text-malina-950">
                    {count}
                  </span>
                </span>
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[13px] text-white/70">{t("cart.title")}</span>
                  <span className="font-bold">
                    {formatSum(total)} {t("common.sum")}
                  </span>
                </span>
              </span>

              <span className="rounded-full bg-white px-4 py-2 text-[13px] font-bold text-malina-800">
                {t("cart.checkout")}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
