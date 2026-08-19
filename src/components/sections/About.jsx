import { motion, useReducedMotion } from "motion/react";
import { Award, HandHeart, Leaf, Timer } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";
import Berry from "../ui/Berry";
import { useLang } from "../../i18n";
import { site } from "../../data/site";
import { asset } from "../../lib/asset";

const ICONS = [Leaf, HandHeart, Award, Timer];

export default function About() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const features = t("about.features");

  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 size-96 rounded-full bg-malina-200/50 blur-3xl"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Chap: bezakli kompozitsiya */}
        <Reveal from="right" className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            {/* orqa kartochka */}
            <div className="absolute inset-x-8 bottom-0 top-10 rotate-[-6deg] rounded-[2.5rem] bg-gradient-to-br from-malina-200 to-malina-300 shadow-soft" />

            {/* asosiy kartochka — qandolatchimiz ish ustida */}
            <div className="absolute inset-x-4 bottom-6 top-4 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-malina-600 via-malina-800 to-malina-950 shadow-lift">
              <img
                src={asset("/images/about.jpg")}
                alt={t("about.imageAlt")}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              {/* pastdagi matn o'qilishi uchun qatlam */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-malina-950 via-malina-950/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 size-56 rounded-full bg-crown/20 blur-2xl"
              />

              <div className="relative flex h-full flex-col items-center justify-end gap-3 p-8 pb-10 text-center">
                <motion.div
                  animate={reduced ? {} : { rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Berry className="size-14 drop-shadow-2xl sm:size-16" />
                </motion.div>

                <p className="font-display text-3xl font-bold italic text-white drop-shadow sm:text-4xl">
                  {site.name}
                </p>
                <p className="max-w-[17rem] text-sm leading-relaxed text-white/80">
                  {t("footer.about")}
                </p>
              </div>
            </div>

            {/* tajriba belgisi */}
            <motion.div
              animate={reduced ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-2 flex size-24 flex-col items-center justify-center rounded-full bg-crown text-malina-950 shadow-lift sm:size-28"
            >
              <span className="font-display text-3xl font-extrabold leading-none">
                {site.stats.years}+
              </span>
              <span className="mt-1 px-2 text-center text-[9px] font-bold uppercase leading-tight tracking-wider">
                {t("stats.years")}
              </span>
            </motion.div>
          </div>
        </Reveal>

        {/* O'ng: matn */}
        <div className="order-1 lg:order-2">
          <Reveal from="left">
            <span className="inline-flex items-center gap-2 rounded-full bg-malina-100 py-1.5 pl-2 pr-4 text-[11px] font-bold uppercase tracking-[0.2em] text-malina-700 ring-1 ring-malina-300/50">
              <Berry className="size-4" withCrown={false} />
              {t("about.label")}
            </span>
          </Reveal>

          <Reveal from="left" delay={0.06}>
            <h2 className="mt-5 text-balance font-display text-3xl font-bold text-malina-900 sm:text-4xl lg:text-[2.9rem]">
              {t("about.title")}
            </h2>
          </Reveal>

          <Reveal from="left" delay={0.12}>
            <p className="mt-6 text-pretty leading-relaxed text-ink-soft">{t("about.p1")}</p>
          </Reveal>

          <Reveal from="left" delay={0.18}>
            <p className="mt-4 text-pretty leading-relaxed text-ink-soft">{t("about.p2")}</p>
          </Reveal>

          <RevealGroup className="mt-9 grid gap-4 sm:grid-cols-2" stagger={0.1}>
            {(Array.isArray(features) ? features : []).map((f, i) => {
              const Icon = ICONS[i] ?? Leaf;
              return (
                <RevealItem
                  key={i}
                  className="group flex gap-3.5 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-malina-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-malina-100 to-malina-200 text-malina-700 transition-colors duration-300 group-hover:from-malina-600 group-hover:to-malina-800 group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-malina-900">
                      {f.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">
                      {f.text}
                    </span>
                  </span>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
