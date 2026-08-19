import { motion, useReducedMotion } from "motion/react";
import { Check, Phone, Send } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";
import Button from "../ui/Button";
import Berry from "../ui/Berry";
import { useLang } from "../../i18n";
import { site } from "../../data/site";

/** Bayram va tadbirlar uchun maxsus buyurtma bloki. */
export default function CustomOrder() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const bullets = t("custom.bullets");

  return (
    <section className="relative py-16 lg:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-malina-700 via-malina-900 to-malina-950 px-6 py-14 shadow-lift sm:rounded-[2.5rem] sm:px-12 lg:px-16 lg:py-20">
          {/* fon bezaklari */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(circle at 25% 25%, #fff 2px, transparent 2px)",
              backgroundSize: "42px 42px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-crown/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-malina-500/25 blur-3xl"
          />

          <motion.div
            aria-hidden="true"
            animate={reduced ? {} : { y: [0, -18, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-6 top-8 opacity-25 sm:right-14 lg:right-24"
          >
            <Berry className="size-24 lg:size-32" withCrown={false} />
          </motion.div>

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <Reveal from="left">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 py-1.5 pl-2 pr-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85 ring-1 ring-white/20">
                  <Berry className="size-4" withCrown={false} />
                  {t("custom.label")}
                </span>
              </Reveal>

              <Reveal from="left" delay={0.06}>
                <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-bold text-white sm:text-4xl lg:text-[2.8rem]">
                  {t("custom.title")}
                </h2>
              </Reveal>

              <Reveal from="left" delay={0.12}>
                <p className="mt-5 max-w-xl text-pretty leading-relaxed text-white/70">
                  {t("custom.text")}
                </p>
              </Reveal>

              <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.09}>
                {(Array.isArray(bullets) ? bullets : []).map((b, i) => (
                  <RevealItem key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-crown text-malina-950">
                      <Check size={14} strokeWidth={3.2} />
                    </span>
                    <span className="text-[14.5px] leading-snug text-white/85">{b}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <Reveal from="left" delay={0.2} className="lg:shrink-0">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  as="a"
                  href={site.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto lg:w-64"
                >
                  <Send size={18} />
                  {t("custom.cta")}
                </Button>

                <Button
                  as="a"
                  href={`tel:${site.phoneRaw}`}
                  variant="light"
                  size="lg"
                  className="w-full sm:w-auto lg:w-64"
                >
                  <Phone size={18} />
                  {t("custom.ctaCall")}
                </Button>

                <p className="mt-1 text-center text-[13px] text-white/55 lg:text-left">
                  {site.phone}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
