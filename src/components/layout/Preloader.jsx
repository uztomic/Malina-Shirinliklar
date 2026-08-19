import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Berry from "../ui/Berry";
import { site } from "../../data/site";
import { asset } from "../../lib/asset";

const SESSION_KEY = "malina.preloaded";

/** Birinchi ochilishda logo animatsiyasi (sessiyaga bir marta). */
export default function Preloader() {
  const reduced = useReducedMotion();
  const [logoOk, setLogoOk] = useState(true);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(SESSION_KEY) !== "1";
  });

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => setVisible(false), reduced ? 300 : 1750);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible, reduced]);

  useEffect(() => {
    if (!visible) sessionStorage.setItem(SESSION_KEY, "1");
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
          className="fixed inset-0 z-[200] grid place-items-center bg-gradient-to-br from-malina-50 via-white to-malina-100"
        >
          <div className="flex flex-col items-center">
            <div className="relative">
              {/* tarqaluvchi halqalar */}
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-pulse-ring rounded-full bg-malina-400/30"
              />
              <motion.div
                initial={{ scale: 0.55, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.85, ease: [0.34, 1.4, 0.5, 1] }}
              >
                {/* Logo doira ichida — chetlari qirqiladi */}
                <span className="relative grid size-24 place-items-center overflow-hidden rounded-full bg-white shadow-card ring-4 ring-malina-500/25 sm:size-28">
                  {logoOk ? (
                    <img
                      src={asset("/logo.png")}
                      alt={site.fullName}
                      className="size-full object-cover"
                      onError={() => setLogoOk(false)}
                    />
                  ) : (
                    <Berry className="size-[78%]" />
                  )}
                </span>
              </motion.div>
            </div>

            {/* Logo tasvirida yozuv bor — faqat zaxira belgida matn ko'rsatamiz */}
            {!logoOk && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-6 font-display text-3xl font-bold italic text-malina-800"
              >
                {site.name}
              </motion.p>
            )}

            {/* yuklanish chizig'i */}
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 1.15, ease: "easeInOut" }}
              className="mt-4 h-[3px] w-32 origin-left rounded-full bg-gradient-to-r from-malina-500 via-crown to-malina-800"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
