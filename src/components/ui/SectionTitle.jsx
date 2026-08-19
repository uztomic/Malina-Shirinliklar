import Reveal from "./Reveal";
import Berry from "./Berry";

/** Har bir bo'limning yuqori qismi: kichik yorliq + sarlavha + izoh. */
export default function SectionTitle({
  label,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className = "",
}) {
  const centered = align === "center";
  const titleColor = tone === "light" ? "text-white" : "text-malina-900";
  const subColor = tone === "light" ? "text-white/70" : "text-ink-soft";

  return (
    <div
      className={`flex flex-col ${centered ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      {label && (
        <Reveal from="down" className="mb-4">
          <span
            className={`inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-[11px] font-bold uppercase tracking-[0.2em] ${
              tone === "light"
                ? "bg-white/12 text-white/85 ring-1 ring-white/20"
                : "bg-malina-100 text-malina-700 ring-1 ring-malina-300/50"
            }`}
          >
            <Berry className="size-4" withCrown={false} />
            {label}
          </span>
        </Reveal>
      )}

      <Reveal delay={0.06}>
        <h2
          className={`text-balance text-3xl font-bold sm:text-4xl lg:text-[2.9rem] ${titleColor}`}
        >
          {title}
        </h2>
      </Reveal>

      <Reveal delay={0.12} className={centered ? "flex justify-center" : ""}>
        <span
          aria-hidden="true"
          className="mt-5 block h-[3px] w-20 rounded-full bg-gradient-to-r from-malina-500 via-crown to-malina-700"
        />
      </Reveal>

      {subtitle && (
        <Reveal delay={0.16}>
          <p className={`mt-5 max-w-2xl text-pretty text-[15px] sm:text-base ${subColor}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
