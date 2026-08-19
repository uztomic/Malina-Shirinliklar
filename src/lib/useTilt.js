import { useRef, useCallback } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Kartochka ustida sichqoncha yurganda 3D egilish + yorug'lik nuri.
 * Faqat "haqiqiy" kursorli qurilmalarda ishlaydi (telefonda o'chiq).
 */
export function useTilt({ max = 9, scale = 1.02 } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const enabled = () =>
    !reduced &&
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el || !enabled()) return;

      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;

      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.style.transform =
        `perspective(900px) rotateX(${(0.5 - py) * max}deg) ` +
        `rotateY(${(px - 0.5) * max}deg) scale(${scale})`;
    },
    [max, scale, reduced]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
