import { AnimatePresence, motion } from "motion/react";
import { Instagram, Phone, Send, X } from "lucide-react";
import Logo from "../ui/Logo";
import LangSwitcher from "../ui/LangSwitcher";
import Button from "../ui/Button";
import { useLang } from "../../i18n";
import { NAV_LINKS, site } from "../../data/site";
import { useFocusTrap, useLockBodyScroll } from "../../lib/useUi";

/** Telefon uchun to'liq ekranli menyu. */
export default function MobileMenu({ open, onClose, active }) {
  const { t } = useLang();
  const panelRef = useFocusTrap(open, onClose);
  useLockBodyScroll(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("nav.menu")}
          initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
          exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
          transition={{ duration: 0.55, ease: [0.7, 0, 0.3, 1] }}
          className="fixed inset-0 z-[70] flex flex-col bg-gradient-to-br from-malina-800 via-malina-900 to-malina-950 lg:hidden"
        >
          {/* bezak */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-malina-500/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full bg-crown/15 blur-3xl"
          />

          <div className="container-x relative flex h-[72px] shrink-0 items-center justify-between">
            <Logo size="sm" tone="light" />
            <button
              type="button"
              onClick={onClose}
              aria-label={t("common.menuClose")}
              className="grid size-11 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 transition hover:bg-white/20 active:scale-95"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="container-x relative flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-6">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.id}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + i * 0.07, duration: 0.45 }}
                className={`group flex items-center justify-between border-b border-white/10 py-4 font-display text-[27px] font-semibold transition-colors ${
                  active === link.id ? "text-crown" : "text-white/90 hover:text-white"
                }`}
              >
                {t(`nav.${link.id}`)}
                <span className="text-sm font-sans font-normal text-white/30 transition-transform duration-300 group-hover:translate-x-1">
                  0{i + 1}
                </span>
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="container-x relative shrink-0 space-y-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
          >
            <Button
              as="a"
              href={`tel:${site.phoneRaw}`}
              variant="gold"
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              <Phone size={18} />
              {site.phone}
            </Button>

            <div className="flex items-center justify-between gap-3">
              <LangSwitcher tone="light" idPrefix="mobile" />

              <div className="flex gap-2">
                <a
                  href={site.social.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="grid size-11 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  <Send size={18} />
                </a>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid size-11 place-items-center rounded-full bg-white/12 text-white ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
