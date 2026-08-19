import { motion } from "motion/react";
import { LANGS, useLang } from "../../i18n";

/** UZ / RU / EN almashtirgich — tanlangan tilning ostida siljiydigan indikator. */
export default function LangSwitcher({ tone = "dark", size = "md", idPrefix = "nav" }) {
  const { lang, setLang, t } = useLang();

  const light = tone === "light";
  const pad = size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs";

  return (
    <div
      role="group"
      aria-label={t("common.lang")}
      className={`relative flex items-center rounded-full p-1 ${
        light ? "bg-white/12 ring-1 ring-white/20" : "bg-malina-100 ring-1 ring-malina-300/50"
      }`}
    >
      {LANGS.map((l) => {
        const active = l.code === lang;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            title={l.label}
            className={`relative z-10 rounded-full font-bold uppercase tracking-wide transition-colors duration-300 ${pad} ${
              active
                ? "text-white"
                : light
                  ? "text-white/70 hover:text-white"
                  : "text-malina-700/70 hover:text-malina-800"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-lang-pill`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-malina-600 to-malina-800 shadow-soft"
              />
            )}
            {l.short}
          </button>
        );
      })}
    </div>
  );
}
