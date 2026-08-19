import { motion } from "motion/react";

/**
 * Har bir teg uchun motion komponentini bir marta yasab, keshda saqlaymiz.
 * Aks holda har render'da yangi komponent turi hosil bo'lib, bolalar
 * qaytadan mount bo'lib ketardi.
 */
const MOTION_CACHE = new Map();

function motionTag(tag) {
  if (typeof tag !== "string") return motion.create(tag);
  if (!MOTION_CACHE.has(tag)) MOTION_CACHE.set(tag, motion.create(tag));
  return MOTION_CACHE.get(tag);
}

const OFFSETS = {
  up: { y: 38, x: 0 },
  down: { y: -38, x: 0 },
  left: { x: 44, y: 0 },
  right: { x: -44, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll paytida bo'lakni yumshoq ochib beradi.
 * `prefers-reduced-motion` yoqilgan bo'lsa motion buni o'zi hisobga oladi.
 */
export default function Reveal({
  children,
  delay = 0,
  from = "up",
  duration = 0.7,
  className = "",
  as: Tag = "div",
  once = true,
  ...rest
}) {
  const MotionTag = motionTag(Tag);
  const offset = OFFSETS[from] ?? OFFSETS.up;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-90px" }}
      transition={{ duration, delay, ease: [0.21, 0.6, 0.35, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/** Bir nechta bolani ketma-ket (stagger) ochish uchun konteyner. */
export function RevealGroup({ children, className = "", stagger = 0.09, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** RevealGroup ichidagi element. */
export function RevealItem({ children, className = "", from = "up", ...rest }) {
  const offset = OFFSETS[from] ?? OFFSETS.up;

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, ...offset },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: 0.65, ease: [0.21, 0.6, 0.35, 1] },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
