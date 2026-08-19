import { useState } from "react";
import Berry from "./Berry";
import { site } from "../../data/site";
import { useLang } from "../../i18n";
import { asset } from "../../lib/asset";

/**
 * Logo. `public/logo.png` mavjud bo'lsa — o'sha ishlatiladi.
 * Bo'lmasa — SVG malina + yozuvdan iborat zaxira variant chiziladi,
 * ya'ni sayt rasmsiz ham to'kis ko'rinadi.
 */
export default function Logo({ size = "md", tone = "dark", showText = true }) {
  const [imgOk, setImgOk] = useState(true);
  const { tv } = useLang();

  const dims = {
    sm: { box: "size-9", title: "text-lg", sub: "text-[9px]" },
    md: { box: "size-11", title: "text-xl", sub: "text-[10px]" },
    lg: { box: "size-16", title: "text-3xl", sub: "text-xs" },
  }[size];

  const titleColor = tone === "light" ? "text-white" : "text-malina-800";
  const subColor = tone === "light" ? "text-white/65" : "text-malina-600/75";

  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`${dims.box} grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-malina-500/35`}
      >
        {imgOk ? (
          <img
            src={asset("/logo.png")}
            alt={site.fullName}
            className="size-full object-cover"
            onError={() => setImgOk(false)}
          />
        ) : (
          <Berry className="size-[78%]" />
        )}
      </span>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold italic tracking-tight ${dims.title} ${titleColor}`}
          >
            {site.name}
          </span>
          <span
            className={`mt-0.5 font-semibold uppercase tracking-[0.22em] ${dims.sub} ${subColor}`}
          >
            {tv(site.tagline)}
          </span>
        </span>
      )}
    </span>
  );
}
