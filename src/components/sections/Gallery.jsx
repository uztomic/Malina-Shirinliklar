import { useState } from "react";
import { motion } from "motion/react";
import { Instagram, Maximize2 } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import ProductImage from "../ui/ProductImage";
import Lightbox from "../ui/Lightbox";
import Button from "../ui/Button";
import { useLang } from "../../i18n";
import { products } from "../../data/products";
import { site } from "../../data/site";

/** Galereya uchun 8 ta ish — turli o'lchamdagi mozaika. */
const PICKS = [
  "malina-cheesecake",
  "red-velvet",
  "napoleon",
  "tiramisu",
  "bayram-torti",
  "choco-fudge",
  "pavlova",
  "pahlava",
];

/**
 * Mozaika katakchalari. 4 ustunli to'r 3 qatorda to'liq to'ladi:
 * 1-rasm 2×2, oxirgisi 2×1, qolganlari 1×1 (4+6×1+2 = 12 katak).
 * Konteynerdagi `grid-flow-dense` bo'sh joy qolmasligini kafolatlaydi.
 */
const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "",
  "",
  "",
  "lg:col-span-2",
];

export default function Gallery() {
  const { t, tv } = useLang();
  const [openIndex, setOpenIndex] = useState(null);

  const items = PICKS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <section id="gallery" className="relative py-20 lg:py-24">
      <div className="container-x">
        <SectionTitle
          label={t("gallery.label")}
          title={t("gallery.title")}
          subtitle={t("gallery.subtitle")}
        />

        <div className="mt-12 grid auto-rows-[170px] grid-flow-row-dense grid-cols-2 gap-3 sm:auto-rows-[190px] sm:grid-cols-4 lg:auto-rows-[200px] lg:gap-4">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: Math.min(i * 0.06, 0.4) }}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ring-1 ring-malina-900/5 transition-shadow duration-300 hover:shadow-lift lg:rounded-3xl ${SPANS[i] ?? ""}`}
              aria-label={`${tv(item.name)} — ${t("gallery.label")}`}
            >
              <ProductImage
                product={item}
                className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />

              {/* hover qatlami */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-malina-950/80 via-malina-950/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
              />

              <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-2 p-4 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-left font-display text-[15px] font-bold leading-tight text-white sm:text-base">
                  {tv(item.name)}
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/30 backdrop-blur">
                  <Maximize2 size={14} />
                </span>
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            as="a"
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
          >
            <Instagram size={18} />
            {t("gallery.viewInsta")}
          </Button>
        </div>
      </div>

      <Lightbox
        items={items}
        index={openIndex}
        onIndex={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}
