import { useMemo } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import SectionTitle from "../ui/SectionTitle";
import ProductCard from "../ui/ProductCard";
import CatIcon from "../ui/CatIcon";
import { useLang } from "../../i18n";
import { CATEGORIES } from "../../data/site";
import { productsByCat } from "../../data/products";

/** Katalog: kategoriya filtri + mahsulot kartochkalari. */
export default function Menu({ cat, onCat }) {
  const { t, tv } = useLang();
  const list = useMemo(() => productsByCat(cat), [cat]);

  return (
    <section id="menu" className="relative overflow-hidden py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-gradient-to-b from-malina-100/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 size-96 rounded-full bg-crown/10 blur-3xl"
      />

      <div className="container-x relative">
        <SectionTitle
          label={t("menu.label")}
          title={t("menu.title")}
          subtitle={t("menu.subtitle")}
        />

        {/* ── Filtr tugmalari ── */}
        <div className="mt-10 -mx-5 overflow-x-auto px-5 pb-2 hide-scrollbar sm:mx-0 sm:px-0">
          <LayoutGroup id="menu-filter">
            <div
              role="tablist"
              aria-label={t("categories.label")}
              className="mx-auto flex w-max gap-2 rounded-full bg-white/80 p-1.5 shadow-soft ring-1 ring-malina-900/5 backdrop-blur"
            >
              {CATEGORIES.map((c) => {
                const active = c.id === cat;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCat(c.id)}
                    className={`relative flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13.5px] font-bold transition-colors duration-300 sm:px-5 ${
                      active ? "text-white" : "text-malina-700/75 hover:text-malina-800"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-malina-600 to-malina-800 shadow-soft"
                      />
                    )}
                    <CatIcon name={c.icon} size={16} />
                    {tv(c.label)}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* ── Mahsulotlar ── */}
        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {list.length === 0 && (
          <p className="mt-12 text-center text-ink-soft">{t("menu.empty")}</p>
        )}

        {cat !== "all" && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => onCat("all")}
              className="rounded-full border-2 border-malina-700/25 bg-white/70 px-6 py-3 text-[14px] font-bold text-malina-800 backdrop-blur transition hover:border-malina-700/60 hover:bg-white hover:shadow-soft"
            >
              {t("menu.showAll")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
