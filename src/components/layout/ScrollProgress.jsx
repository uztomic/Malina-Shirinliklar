import { motion, useScroll, useSpring } from "motion/react";

/** Sahifaning tepasida o'qish jarayonini ko'rsatuvchi chiziq. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-malina-500 via-crown to-malina-800"
    />
  );
}
