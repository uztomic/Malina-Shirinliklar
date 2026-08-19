import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { useLang } from "../../i18n";
import { reviews } from "../../data/reviews";

const AUTOPLAY_MS = 6500;

export default function Reviews() {
  const { t, tv } = useLang();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step) => {
    setState(([i]) => [(i + step + reviews.length) % reviews.length, step]);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, go]);

  const review = reviews[index];

  return (
    <section
      className="relative overflow-hidden py-20 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 size-80 rounded-full bg-malina-200/60 blur-3xl"
      />

      <div className="container-x relative">
        <SectionTitle label={t("reviews.label")} title={t("reviews.title")} />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote
            size={80}
            aria-hidden="true"
            className="absolute -left-2 -top-6 text-malina-200 sm:-left-6 sm:size-28"
          />

          <div className="relative min-h-[19rem] sm:min-h-[16rem]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.blockquote
                key={review.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.45, ease: [0.21, 0.6, 0.35, 1] }}
                className="relative rounded-3xl bg-white p-7 shadow-card ring-1 ring-malina-900/5 sm:p-10"
              >
                <div className="flex gap-1" aria-label={`${review.rating}/5`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={18} className="fill-crown text-crown" />
                  ))}
                </div>

                <p className="mt-5 text-pretty font-display text-lg italic leading-relaxed text-malina-900 sm:text-[22px]">
                  “{tv(review.text)}”
                </p>

                <footer className="mt-6 flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-malina-500 to-malina-800 font-display text-lg font-bold text-white">
                    {review.name.charAt(0)}
                  </span>
                  <span className="leading-tight">
                    <cite className="block not-italic text-[15px] font-bold text-malina-900">
                      {review.name}
                    </cite>
                    <span className="text-[13px] text-ink-soft">{tv(review.city)}</span>
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Boshqaruv */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("common.prev")}
              className="grid size-11 place-items-center rounded-full bg-white text-malina-700 shadow-soft ring-1 ring-malina-900/5 transition hover:bg-malina-100 hover:shadow-card active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`${i + 1}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all duration-400 ${
                    i === index
                      ? "w-8 bg-gradient-to-r from-malina-600 to-malina-800"
                      : "w-2 bg-malina-300 hover:bg-malina-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("common.next")}
              className="grid size-11 place-items-center rounded-full bg-white text-malina-700 shadow-soft ring-1 ring-malina-900/5 transition hover:bg-malina-100 hover:shadow-card active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
