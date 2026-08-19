import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ChevronDown, Clock, MapPin, Star } from "lucide-react";
import Button from "../ui/Button";
import Berry from "../ui/Berry";
import { useLang } from "../../i18n";
import { useCart } from "../../context/CartContext";
import { site } from "../../data/site";
import { isOpenNow } from "../../lib/format";
import { asset } from "../../lib/asset";

export default function Hero() {
  const { t } = useLang();
  const { openCart } = useCart();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const open = isOpenNow();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yFar = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "38%"]);
  const yNear = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = [
    { text: t("hero.title1"), accent: false },
    { text: t("hero.titleAccent"), accent: true },
    { text: t("hero.title2"), accent: false },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32"
    >
      {/* ───────── Fon ───────── */}
      <motion.div style={{ y: yFar }} className="absolute inset-0 -z-20" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-malina-50 via-white to-malina-100" />
        <div className="absolute -left-40 -top-40 size-[42rem] rounded-full bg-gradient-to-br from-malina-300/50 to-malina-500/20 blur-3xl" />
        <div className="absolute -right-32 top-24 size-[34rem] rounded-full bg-gradient-to-bl from-crown/25 to-malina-400/25 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 size-[36rem] rounded-full bg-gradient-to-tr from-malina-400/25 to-transparent blur-3xl" />
        <div className="bg-dots absolute inset-0 opacity-40" />
      </motion.div>

      {/* ───────── Suzuvchi malinalar ───────── */}
      <motion.div style={{ y: yNear }} className="absolute inset-0 -z-10" aria-hidden="true">
        <Berry
          withCrown={false}
          className="absolute left-[6%] top-[18%] size-14 animate-float-slow opacity-30 sm:size-20"
        />
        <Berry
          withCrown={false}
          className="absolute right-[9%] top-[24%] size-10 animate-float-mid opacity-25 sm:size-14"
        />
        <Berry
          withCrown={false}
          className="absolute bottom-[16%] left-[16%] size-9 animate-float-mid opacity-20 sm:size-12"
        />
        <Berry
          withCrown={false}
          className="absolute bottom-[26%] right-[18%] size-16 animate-float-slow opacity-20 sm:size-24"
        />
      </motion.div>

      {/* ───────── Kontent ───────── */}
      <motion.div style={{ opacity: fade }} className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* Chap: matn */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/80 py-2 pl-2 pr-4 text-[12px] font-semibold text-malina-800 shadow-soft ring-1 ring-malina-300/50 backdrop-blur"
            >
              <span
                className={`relative grid size-6 place-items-center rounded-full ${
                  open ? "bg-emerald-500/15" : "bg-malina-500/15"
                }`}
              >
                <span
                  className={`size-2 rounded-full ${open ? "bg-emerald-500" : "bg-malina-500"}`}
                />
                {open && (
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/50" />
                )}
              </span>
              {open ? t("hero.liveNow") : t("hero.closedNow")}
              <span className="text-malina-400">•</span>
              <span className="text-ink-soft">{t("hero.badge")}</span>
            </motion.span>

            <h1 className="mt-6 text-balance font-display text-[2.6rem] font-bold leading-[1.08] text-malina-950 sm:text-6xl lg:text-[4.2rem]">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 34, rotateX: -35 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.75, delay: 0.25 + i * 0.13, ease: [0.21, 0.6, 0.35, 1] }}
                  className="mr-[0.3em] inline-block"
                >
                  {w.accent ? (
                    <span className="relative">
                      <span className="text-gradient italic">{w.text}</span>
                      <motion.svg
                        viewBox="0 0 200 16"
                        preserveAspectRatio="none"
                        className="absolute -bottom-1 left-0 h-3 w-full text-crown"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.9, delay: 1.05 }}
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M4,11 C52,3 148,3 196,9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    </span>
                  ) : (
                    w.text
                  )}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mx-auto mt-6 max-w-xl text-pretty text-[15.5px] leading-relaxed text-ink-soft sm:text-lg lg:mx-0"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            >
              <Button as="a" href="#menu" size="lg">
                {t("hero.ctaMenu")}
              </Button>
              <Button variant="outline" size="lg" onClick={openCart}>
                {t("hero.ctaOrder")}
              </Button>
            </motion.div>

            {/* kichik ishonch belgilari */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-semibold text-ink-soft lg:justify-start"
            >
              <li className="flex items-center gap-2">
                <Star size={16} className="fill-crown text-crown" />
                {(site.stats.followers / 1000).toFixed(1).replace(".0", "")}K+{" "}
                {t("stats.followers").toLowerCase()}
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-malina-500" />
                {site.stats.branches} {t("stats.branches").toLowerCase()}
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-malina-500" />
                {site.hours.open} – {site.hours.close}
              </li>
            </motion.ul>
          </div>

          {/* O'ng: bezak kompozitsiya */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
            className="relative mx-auto hidden aspect-square w-full max-w-[30rem] md:block"
          >
            {/* aylanuvchi halqa */}
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-malina-300/70"
            />
            {/* Asosiy surat */}
            <div className="absolute inset-[8%] overflow-hidden rounded-full shadow-lift ring-8 ring-white/70">
              <img
                src={asset("/images/hero.jpg")}
                alt={t("hero.imageAlt")}
                width="1200"
                height="1200"
                fetchPriority="high"
                className="size-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {/* brend ohangini beruvchi yengil qatlam */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-malina-900/45 via-malina-700/10 to-transparent"
              />
            </div>

            {/* surat yuklanmasa ham doira bo'sh qolmasin */}
            <div
              aria-hidden="true"
              className="absolute inset-[8%] -z-10 grid place-items-center rounded-full bg-gradient-to-br from-malina-600 via-malina-800 to-malina-950"
            >
              <Berry className="size-[55%] opacity-90" />
            </div>

            {/* suzuvchi kartochkalar */}
            <motion.div
              animate={reduced ? {} : { y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 top-[18%] flex items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-3 shadow-card ring-1 ring-malina-900/5 backdrop-blur"
            >
              <span className="grid size-9 place-items-center rounded-full bg-crown/20 text-crown-dark">
                <Star size={17} className="fill-current" />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-extrabold text-malina-900">5.0</span>
                <span className="text-[11px] text-ink-soft">{t("reviews.label")}</span>
              </span>
            </motion.div>

            <motion.div
              animate={reduced ? {} : { y: [0, 16, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute -right-3 bottom-[22%] flex items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-3 shadow-card ring-1 ring-malina-900/5 backdrop-blur"
            >
              <span className="grid size-9 place-items-center rounded-full bg-malina-100 text-malina-700">
                <Clock size={17} />
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-extrabold text-malina-900">
                  {site.hours.open}–{site.hours.close}
                </span>
                <span className="text-[11px] text-ink-soft">{t("branches.everyday")}</span>
              </span>
            </motion.div>

            <motion.div
              animate={reduced ? {} : { y: [0, -11, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute bottom-[6%] left-[12%] flex items-center gap-2.5 rounded-2xl bg-malina-950/90 px-4 py-3 text-white shadow-card backdrop-blur"
            >
              <MapPin size={17} className="text-crown" />
              <span className="text-[13px] font-bold">
                {site.stats.branches} {t("stats.branches").toLowerCase()}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* ───────── Pastga suring ───────── */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity: fade }}
        className="absolute inset-x-0 bottom-6 mx-auto hidden w-fit flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft/70 transition hover:text-malina-700 lg:flex"
      >
        {t("hero.scroll")}
        <motion.span
          animate={reduced ? {} : { y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
