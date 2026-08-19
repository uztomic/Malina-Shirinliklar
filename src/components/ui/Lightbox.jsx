import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import ProductImage from "./ProductImage";
import { useLang } from "../../i18n";
import { useLockBodyScroll } from "../../lib/useUi";

/** To'liq ekranli rasm ko'rgich: klaviatura (←/→/Esc) va telefonda swipe. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const { t, tv } = useLang();
  const open = index != null;
  useLockBodyScroll(open);

  const go = useCallback(
    (step) => {
      if (index == null || !items.length) return;
      onIndex((index + step + items.length) % items.length);
    },
    [index, items.length, onIndex]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const current = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={tv(current.name)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] grid place-items-center bg-malina-950/92 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Yopish */}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <X size={20} />
          </button>

          {/* Oldinga/orqaga */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label={t("common.prev")}
            className="absolute left-3 z-10 hidden size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:grid lg:left-8"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label={t("common.next")}
            className="absolute right-3 z-10 hidden size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 sm:grid lg:right-8"
          >
            <ChevronRight size={22} />
          </button>

          {/* Rasm */}
          <motion.figure
            key={current.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1);
              else if (info.offset.x > 70) go(-1);
            }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.21, 0.6, 0.35, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl cursor-grab active:cursor-grabbing"
          >
            <ProductImage
              product={current}
              eager
              className="aspect-[4/3] w-full rounded-3xl shadow-lift"
            />

            <figcaption className="mt-4 text-center">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">
                {tv(current.name)}
              </p>
              <p className="mx-auto mt-1.5 max-w-lg text-sm text-white/60">
                {tv(current.desc)}
              </p>
              <p className="mt-3 text-xs font-semibold tracking-widest text-white/40">
                {index + 1} / {items.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
