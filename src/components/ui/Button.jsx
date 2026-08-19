import { forwardRef, useCallback, useRef } from "react";
import { useReducedMotion } from "motion/react";

const BASE =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold " +
  "text-center leading-snug select-none overflow-hidden isolate " +
  "transition-[transform,box-shadow,background-color,color] duration-300 ease-out " +
  "disabled:pointer-events-none disabled:opacity-55";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-malina-600 to-malina-800 text-white shadow-card " +
    "hover:shadow-lift hover:brightness-110 active:scale-[0.97]",
  gold:
    "bg-gradient-to-r from-crown to-crown-dark text-malina-950 shadow-card " +
    "hover:shadow-lift hover:brightness-105 active:scale-[0.97]",
  outline:
    "border-2 border-malina-700/25 bg-white/70 text-malina-800 backdrop-blur " +
    "hover:border-malina-700/60 hover:bg-white hover:shadow-soft active:scale-[0.97]",
  ghost:
    "text-malina-800 hover:bg-malina-100 active:scale-[0.97]",
  light:
    "bg-white text-malina-800 shadow-soft hover:shadow-card active:scale-[0.97]",
  dark:
    "bg-malina-950 text-white hover:bg-malina-900 shadow-card active:scale-[0.97]",
};

/* Balandlik `min-h` orqali — uzun matn (ayniqsa ruscha) 2 qatorga o'tsa ham kesilmaydi */
const SIZES = {
  sm: "min-h-10 px-4 py-2 text-[13px]",
  md: "min-h-12 px-5 py-2.5 text-[15px] sm:px-6",
  lg: "min-h-14 px-6 py-3 text-[15px] sm:px-8 sm:text-base",
  xl: "min-h-16 px-8 py-4 text-base sm:px-10 sm:text-[17px]",
  icon: "size-12",
};

/**
 * Brend tugmasi. Kompyuterda kursorga qarab yengil "magnit" effekti bor,
 * telefonda va reduced-motion rejimida effekt o'chadi.
 */
const Button = forwardRef(function Button(
  {
    as: Tag = "button",
    variant = "primary",
    size = "md",
    magnetic = true,
    className = "",
    children,
    ...rest
  },
  forwardedRef
) {
  const innerRef = useRef(null);
  const reduced = useReducedMotion();

  const setRefs = useCallback(
    (node) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const canMagnet = () =>
    magnetic &&
    !reduced &&
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onMouseMove = (e) => {
    const el = innerRef.current;
    if (!el || !canMagnet()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const onMouseLeave = () => {
    const el = innerRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <Tag
      ref={setRefs}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${
        SIZES[size] ?? SIZES.md
      } ${className}`}
      {...rest}
    >
      {/* ustidan o'tuvchi yorug'lik chizig'i */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      {children}
    </Tag>
  );
});

export default Button;
