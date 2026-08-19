import { useId } from "react";

/* Malina donachalari (drupelet) — tepasi keng, pastga tomon toraygan shakl. */
const DRUPELETS = [
  [23.2, 21.5, 4.7], [32, 20.4, 4.7], [40.8, 21.5, 4.7],
  [19.2, 29.4, 4.7], [28, 28.6, 4.7], [36, 28.6, 4.7], [44.8, 29.4, 4.7],
  [23.4, 36.6, 4.6], [32, 35.9, 4.6], [40.6, 36.6, 4.6],
  [27.6, 43.4, 4.3], [36.4, 43.4, 4.3],
  [32, 49.6, 3.9],
];

/**
 * Malina (raspberry) belgisi — brend logosidan olingan shakl.
 * Bezak sifatida ham, logo o'rnida ham ishlatiladi.
 */
export default function Berry({ className = "", withCrown = true, ...rest }) {
  // Har bir nusxaga alohida gradient id — bir sahifada bir nechta malina
  // bo'lganda id takrorlanib qolmasligi uchun.
  const uid = useId().replace(/:/g, "");
  const fillId = `berry-fill-${uid}`;
  const leafId = `berry-leaf-${uid}`;

  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...rest}>
      <defs>
        <radialGradient id={fillId} cx="34%" cy="26%" r="78%">
          <stop offset="0" stopColor="#E4468C" />
          <stop offset="0.5" stopColor="#C02570" />
          <stop offset="1" stopColor="#7E0F41" />
        </radialGradient>
        <linearGradient id={leafId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8D35F" />
          <stop offset="1" stopColor="#D9A518" />
        </linearGradient>
      </defs>

      {withCrown && (
        <g fill={`url(#${leafId})`}>
          <path d="M32 17.4c-1.2-4.2.5-8 4-9.6 1.6 3.7.7 7.4-2 9.8z" />
          <path d="M32.6 17.4c1.6-3.6 5-5.3 8.4-4.3-1.2 3.6-4.2 5.8-7.6 5.7z" />
          <path d="M31.4 17.4c-1.7-3.4-5-4.9-8.3-3.8 1.3 3.5 4.3 5.6 7.7 5.4z" />
        </g>
      )}

      <g fill={`url(#${fillId})`}>
        {DRUPELETS.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>

      {/* donachalardagi yorug'lik */}
      <g fill="#ffffff" opacity="0.26">
        {DRUPELETS.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx - r * 0.34} cy={cy - r * 0.36} r={r * 0.3} />
        ))}
      </g>
    </svg>
  );
}

/** Orqa fonda suzib yuruvchi bezak malina. */
export function FloatingBerry({ className = "", size = 60, delayClass = "" }) {
  return (
    <Berry
      className={`pointer-events-none absolute opacity-25 blur-[0.4px] ${delayClass} ${className}`}
      style={{ width: size, height: size }}
      withCrown={false}
    />
  );
}
