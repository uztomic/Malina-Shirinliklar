import { Clock, Facebook, Instagram, MapPin, Phone, Send } from "lucide-react";
import Logo from "../ui/Logo";
import { useLang } from "../../i18n";
import { NAV_LINKS, site } from "../../data/site";
import { branches } from "../../data/branches";

export default function Footer() {
  const { t, tv } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-malina-950 text-white/75">
      {/* yuqoridagi to'lqin */}
      <svg
        className="block w-full text-malina-50"
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,42 C240,0 480,68 720,42 C960,16 1200,64 1440,30 L1440,0 L0,0 Z"
          fill="currentColor"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-malina-700/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-80 rounded-full bg-crown/10 blur-3xl"
      />

      <div className="container-x relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Brend */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo size="md" tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{t("footer.about")}</p>

          <div className="mt-5 flex gap-2.5">
            <a
              href={site.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-malina-600"
            >
              <Send size={17} />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-malina-600"
            >
              <Instagram size={17} />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={site.social.facebookLabel}
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-malina-600"
            >
              <Facebook size={17} />
            </a>
          </div>
        </div>

        {/* Bo'limlar */}
        <nav aria-label={t("footer.navTitle")}>
          <h3 className="font-display text-lg font-bold text-white">{t("footer.navTitle")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="inline-block transition hover:translate-x-1 hover:text-crown"
                >
                  {t(`nav.${link.id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Manzillar */}
        <div>
          <h3 className="font-display text-lg font-bold text-white">{t("branches.label")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {branches.map((b) => (
              <li key={b.id} className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-malina-400" />
                <span>
                  <span className="block text-white/90">{tv(b.city)}</span>
                  <span className="text-white/55">{tv(b.landmark)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Aloqa */}
        <div>
          <h3 className="font-display text-lg font-bold text-white">
            {t("footer.contactTitle")}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${site.phoneRaw}`}
                className="flex items-center gap-2.5 transition hover:text-crown"
              >
                <Phone size={16} className="shrink-0 text-malina-400" />
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="shrink-0 text-malina-400" />
              {t("contact.hoursValue")}
            </li>
            <li>
              <a
                href={site.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition hover:text-crown"
              >
                <Send size={16} className="shrink-0 text-malina-400" />
                {site.social.telegramHandle}
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition hover:text-crown"
              >
                <Instagram size={16} className="shrink-0 text-malina-400" />
                {site.social.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x relative flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
        <p>
          © {year} {site.fullName}. {t("footer.rights")}.
        </p>
        <p className="flex items-center gap-1.5">
          {t("footer.madeWith")}
          <span className="text-malina-400">♥</span>
        </p>
      </div>
    </footer>
  );
}
