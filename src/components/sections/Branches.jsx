import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { useLang } from "../../i18n";
import { branches } from "../../data/branches";
import { site } from "../../data/site";

export default function Branches() {
  const { t, tv } = useLang();

  return (
    <section id="branches" className="relative py-20 lg:py-24">
      <div className="container-x">
        <SectionTitle
          label={t("branches.label")}
          title={t("branches.title")}
          subtitle={t("branches.subtitle")}
        />

        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
          {branches.map((b) => (
            <RevealItem key={b.id} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-malina-900/5 transition-all duration-400 hover:-translate-y-2 hover:shadow-lift">
                {/* tepadagi rangli qism */}
                <div
                  className={`relative h-32 overflow-hidden bg-gradient-to-br ${b.accent}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.18] transition-transform duration-700 group-hover:scale-125"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 25% 25%, #fff 2px, transparent 2px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-8 -right-6 size-28 rounded-full bg-white/15 blur-xl"
                  />
                  <span className="absolute bottom-4 left-5 grid size-12 place-items-center rounded-2xl bg-white/20 text-white ring-1 ring-white/30 backdrop-blur transition-transform duration-400 group-hover:scale-110">
                    <MapPin size={22} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold leading-tight text-malina-900">
                    {tv(b.city)}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-ink-soft">{tv(b.landmark)}</p>
                  <p className="mt-1 text-[12.5px] text-ink-soft/70">{tv(b.region)}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-malina-100 pt-4 text-[13px] font-semibold text-malina-700">
                    <span className="flex items-center gap-1.5">
                      <Clock size={15} />
                      {site.hours.open} – {site.hours.close}
                    </span>
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="flex items-center gap-1.5 transition hover:text-malina-900"
                    >
                      <Phone size={15} />
                      {site.phone}
                    </a>
                  </div>

                  <a
                    href={b.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border-2 border-malina-700/20 px-5 py-2.5 text-[13.5px] font-bold text-malina-800 transition-all duration-300 hover:border-malina-700/60 hover:bg-malina-50"
                  >
                    {t("branches.openMap")}
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
