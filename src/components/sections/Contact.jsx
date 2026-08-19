import { Clock, Facebook, Instagram, Phone, Send } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import Berry from "../ui/Berry";
import { useLang } from "../../i18n";
import { site } from "../../data/site";

export default function Contact() {
  const { t } = useLang();

  const cards = [
    {
      icon: Phone,
      title: t("contact.phoneTitle"),
      value: site.phone,
      href: `tel:${site.phoneRaw}`,
      accent: "from-malina-600 to-malina-800",
    },
    {
      icon: Send,
      title: t("contact.telegram"),
      value: site.social.telegramHandle,
      href: site.social.telegram,
      external: true,
      accent: "from-malina-500 to-malina-700",
    },
    {
      icon: Instagram,
      title: t("contact.instagram"),
      value: site.social.instagramHandle,
      href: site.social.instagram,
      external: true,
      accent: "from-crown-dark to-malina-600",
    },
    {
      icon: Facebook,
      title: t("contact.facebook"),
      value: site.social.facebookLabel,
      href: site.social.facebook,
      external: true,
      accent: "from-malina-700 to-malina-950",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-malina-100/80 to-transparent"
      />
      <Berry
        withCrown={false}
        className="pointer-events-none absolute -left-10 top-16 size-40 opacity-10 lg:size-56"
      />

      <div className="container-x relative">
        <SectionTitle
          label={t("contact.label")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />

        <RevealGroup
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.08}
        >
          {cards.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <a
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full flex-col items-center gap-3 rounded-3xl bg-white p-7 text-center shadow-soft ring-1 ring-malina-900/5 transition-all duration-400 hover:-translate-y-2 hover:shadow-lift"
              >
                <span
                  className={`grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${c.accent} text-white shadow-soft transition-transform duration-400 group-hover:scale-110 group-hover:rotate-6`}
                >
                  <c.icon size={24} />
                </span>

                <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft/70">
                  {c.title}
                </span>
                <span className="text-[15px] font-bold text-malina-900 transition-colors group-hover:text-malina-700">
                  {c.value}
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Ish vaqti lentasi */}
        <RevealGroup className="mt-6">
          <RevealItem>
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-gradient-to-r from-malina-700 via-malina-800 to-malina-950 px-6 py-6 text-center text-white shadow-card sm:flex-row sm:gap-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 text-crown">
                <Clock size={20} />
              </span>
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
                  {t("contact.hoursTitle")}
                </span>
                <span className="mt-1 block font-display text-xl font-bold sm:text-2xl">
                  {t("contact.hoursValue")}
                </span>
              </span>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
