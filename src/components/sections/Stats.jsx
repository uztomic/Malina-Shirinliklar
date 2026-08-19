import { Clock, Heart, ImageIcon, MapPin } from "lucide-react";
import { useCountUp } from "../../lib/useCountUp";
import { formatSum } from "../../lib/format";
import { useLang } from "../../i18n";
import { site } from "../../data/site";

function StatItem({ icon: Icon, to, suffix = "", label, decimal = false }) {
  const { ref, value } = useCountUp(to);

  const shown = decimal ? (value / 1000).toFixed(1).replace(".0", "") : formatSum(value);

  return (
    <div ref={ref} className="group flex flex-col items-center text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-crown ring-1 ring-white/15 transition-all duration-400 group-hover:scale-110 group-hover:bg-white/15">
        <Icon size={24} />
      </span>

      <span className="mt-4 font-display text-4xl font-extrabold leading-none text-white sm:text-5xl">
        {shown}
        <span className="text-crown">{suffix}</span>
      </span>

      <span className="mt-2 text-[12px] font-bold uppercase tracking-[0.16em] text-white/55">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-malina-950 py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(circle at 25% 25%, #fff 2px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 size-72 rounded-full bg-malina-600/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-72 rounded-full bg-crown/10 blur-3xl"
      />

      <div className="container-x relative grid grid-cols-2 gap-y-12 lg:grid-cols-4">
        <StatItem
          icon={Heart}
          to={site.stats.followers}
          suffix="K+"
          decimal
          label={t("stats.followers")}
        />
        <StatItem icon={ImageIcon} to={site.stats.posts} suffix="+" label={t("stats.posts")} />
        <StatItem icon={MapPin} to={site.stats.branches} label={t("stats.branches")} />
        <StatItem icon={Clock} to={site.stats.years} suffix="+" label={t("stats.years")} />
      </div>
    </section>
  );
}
