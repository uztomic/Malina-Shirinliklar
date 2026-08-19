import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { useLang } from "../../i18n";
import { faq } from "../../data/faq";

export default function Faq() {
  const { t, tv } = useLang();
  const [openId, setOpenId] = useState(faq[0]?.id ?? null);

  return (
    <section className="relative py-20 lg:py-24">
      <div className="container-x">
        <SectionTitle label={t("faq.label")} title={t("faq.title")} />

        <RevealGroup className="mx-auto mt-12 max-w-3xl space-y-3" stagger={0.07}>
          {faq.map((item) => {
            const open = openId === item.id;

            return (
              <RevealItem key={item.id}>
                <div
                  className={`overflow-hidden rounded-2xl bg-white ring-1 transition-all duration-300 ${
                    open ? "shadow-card ring-malina-300" : "shadow-soft ring-malina-900/5"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : item.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`text-[15.5px] font-bold leading-snug transition-colors sm:text-[17px] ${
                          open ? "text-malina-700" : "text-malina-900"
                        }`}
                      >
                        {tv(item.q)}
                      </span>

                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          open
                            ? "bg-gradient-to-br from-malina-600 to-malina-800 text-white"
                            : "bg-malina-100 text-malina-700"
                        }`}
                      >
                        <Plus size={18} />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.21, 0.6, 0.35, 1] }}
                      >
                        <p className="px-5 pb-6 text-[14.5px] leading-relaxed text-ink-soft sm:px-6">
                          {tv(item.a)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
