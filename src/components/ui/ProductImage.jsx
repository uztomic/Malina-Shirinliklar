import { useState } from "react";
import Berry from "./Berry";
import { asset } from "../../lib/asset";

/**
 * Mahsulot rasmi. Fayl topilmasa — brend ranglaridagi chiroyli
 * gradient placeholder chiziladi, shuning uchun rasm yuklanmagan
 * bo'lsa ham sayt to'kis ko'rinaveradi.
 */
const TONES = [
  "from-malina-300 via-malina-400 to-malina-700",
  "from-malina-200 via-malina-300 to-malina-600",
  "from-crown/70 via-malina-400 to-malina-800",
  "from-malina-400 via-malina-600 to-malina-900",
  "from-malina-500 via-malina-700 to-malina-950",
  "from-malina-200 via-crown/60 to-malina-600",
];

export default function ProductImage({ product, className = "", eager = false }) {
  const [failed, setFailed] = useState(false);
  const tone = TONES[product.tone ?? 0] ?? TONES[0];

  if (failed || !product.image) {
    return (
      <div
        className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${tone} ${className}`}
        role="img"
        aria-label={product.name?.uz ?? ""}
      >
        {/* naqsh */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #fff 2px, transparent 2px), radial-gradient(circle at 70% 65%, #fff 2px, transparent 2px)",
            backgroundSize: "46px 46px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -right-8 size-44 rounded-full bg-white/12 blur-2xl"
        />
        <Berry className="relative size-[42%] opacity-70 drop-shadow-lg" withCrown={false} />
      </div>
    );
  }

  return (
    <img
      src={asset(product.image)}
      alt={product.name?.uz ?? ""}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
