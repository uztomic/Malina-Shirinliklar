import { motion } from "motion/react";
import { Check, Plus } from "lucide-react";
import ProductImage from "./ProductImage";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useLang } from "../../i18n";
import { useTilt } from "../../lib/useTilt";
import { formatSum } from "../../lib/format";

const BADGE_STYLE = {
  hit: "bg-malina-700 text-white",
  new: "bg-crown text-malina-950",
  custom: "bg-malina-950 text-white",
};

export default function ProductCard({ product, index = 0 }) {
  const { t, tv } = useLang();
  const { add, qtyOf } = useCart();
  const toast = useToast();
  const tilt = useTilt({ max: 7 });

  const inCart = qtyOf(product.id);
  const badgeLabel =
    product.badge &&
    { hit: t("menu.badgeHit"), new: t("menu.badgeNew"), custom: t("menu.badgeCustom") }[
      product.badge
    ];

  const handleAdd = () => {
    add(product);
    toast(`${tv(product.name)} — ${t("toast.added")}`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.045, 0.3) }}
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="sheen group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-malina-900/5 transition-shadow duration-300 will-change-transform hover:shadow-lift"
    >
      {/* Rasm */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProductImage
          product={product}
          className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {badgeLabel && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-soft ${BADGE_STYLE[product.badge]}`}
          >
            {badgeLabel}
          </span>
        )}

        {inCart > 0 && (
          <motion.span
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-malina-700 shadow-soft backdrop-blur"
          >
            <Check size={13} strokeWidth={3} />
            {inCart}
          </motion.span>
        )}
      </div>

      {/* Matn */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[19px] font-bold leading-tight text-malina-900">
          {tv(product.name)}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
          {tv(product.desc)}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {product.price == null ? (
              <span className="block text-[15px] font-bold text-malina-700">
                {t("menu.priceOnRequest")}
              </span>
            ) : (
              <>
                <span className="block text-[22px] font-extrabold leading-none text-malina-800">
                  {formatSum(product.price)}
                  <span className="ml-1 text-[13px] font-semibold text-ink-soft">
                    {t("common.sum")}
                  </span>
                </span>
                <span className="mt-1 block text-xs text-ink-soft/80">{tv(product.unit)}</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`${tv(product.name)} — ${t("menu.add")}`}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-malina-600 to-malina-800 text-white shadow-card transition-all duration-300 hover:scale-110 hover:shadow-lift active:scale-95"
          >
            <Plus size={21} strokeWidth={2.6} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
