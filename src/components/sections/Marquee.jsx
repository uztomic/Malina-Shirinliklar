import Berry from "../ui/Berry";
import { useLang } from "../../i18n";

/** Cheksiz aylanuvchi lenta — brend so'zlari. */
export default function Marquee() {
  const { t } = useLang();
  const items = t("marquee");
  const list = Array.isArray(items) ? items : [];

  return (
    <div
      className="relative overflow-hidden border-y border-malina-800/20 bg-gradient-to-r from-malina-800 via-malina-700 to-malina-900 py-4"
      aria-hidden="true"
    >
      {/* chetlarni yumshatuvchi niqob */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-malina-800 to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-malina-900 to-transparent sm:w-28" />

      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {list.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-6 font-display text-lg font-semibold italic text-white/95 sm:px-8 sm:text-2xl">
                  {word}
                </span>
                <Berry className="size-5 shrink-0 opacity-80 sm:size-6" withCrown={false} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
