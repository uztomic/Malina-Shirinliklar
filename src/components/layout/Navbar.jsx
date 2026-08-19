import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, ShoppingBag } from "lucide-react";
import Logo from "../ui/Logo";
import LangSwitcher from "../ui/LangSwitcher";
import MobileMenu from "./MobileMenu";
import { useLang } from "../../i18n";
import { useCart } from "../../context/CartContext";
import { NAV_LINKS, site } from "../../data/site";


export default function Navbar() {
  const { t } = useLang();
  const { count, openCart } = useCart();
  const { scrollY } = useScroll();

  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));

  /* Qaysi bo'lim ekranda — o'sha havola belgilanadi */
  useEffect(() => {
    const ids = ["top", ...NAV_LINKS.map((l) => l.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        // "top" (hero) ustida turganda hech qaysi havola yonmaydi
        if (visible) setActive(visible.target.id === "top" ? "" : visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.21, 0.6, 0.35, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "glass shadow-soft backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <a
            href="#top"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.03]"
            aria-label={site.fullName}
          >
            <Logo size={solid ? "sm" : "md"} />
          </a>

          {/* Kompyuter menyusi */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors duration-300 ${
                      isActive
                        ? "text-malina-800"
                        : "text-ink/70 hover:text-malina-700"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-malina-100"
                      />
                    )}
                    {t(`nav.${link.id}`)}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <LangSwitcher size="sm" />
            </div>

            <a
              href={`tel:${site.phoneRaw}`}
              aria-label={t("contact.call")}
              className="hidden size-11 place-items-center rounded-full bg-malina-100 text-malina-700 transition-all duration-300 hover:bg-malina-200 hover:text-malina-800 xl:grid"
            >
              <Phone size={18} />
            </a>

            {/* Savat */}
            <button
              type="button"
              onClick={openCart}
              aria-label={t("common.cartOpen")}
              className="relative grid size-11 place-items-center rounded-full bg-gradient-to-br from-malina-600 to-malina-800 text-white shadow-card transition-all duration-300 hover:scale-105 hover:shadow-lift active:scale-95"
            >
              <ShoppingBag size={19} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.3, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 24 }}
                    className="absolute -right-1 -top-1 grid min-w-[22px] place-items-center rounded-full border-2 border-white bg-crown px-1 text-[11px] font-extrabold text-malina-950"
                  >
                    {count > 99 ? "99+" : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("common.menuOpen")}
              className="grid size-11 place-items-center rounded-full bg-white text-malina-800 shadow-soft transition-all duration-300 hover:bg-malina-100 active:scale-95 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>

        {/* pastki nozik chiziq */}
        <div
          aria-hidden="true"
          className={`h-px bg-gradient-to-r from-transparent via-malina-300 to-transparent transition-opacity duration-500 ${
            solid ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}
