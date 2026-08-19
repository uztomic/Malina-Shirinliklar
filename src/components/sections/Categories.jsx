import { RevealGroup, RevealItem } from "../ui/Reveal";
import SectionTitle from "../ui/SectionTitle";
import CatIcon from "../ui/CatIcon";
import { useLang } from "../../i18n";
import { CATEGORIES } from "../../data/site";
import { products } from "../../data/products";

const TILES = [
  "from-malina-500 to-malina-700",
  "from-malina-600 to-malina-900",
  "from-crown-dark to-malina-600",
  "from-malina-400 to-malina-700",
  "from-malina-700 to-malina-950",
];

/** Kategoriya kartochkalari — bosilganda menyu filtri o'zgaradi. */
export default function Categories({ onPick }) {
  const { t, tv } = useLang();
  const list = CATEGORIES.filter((c) => c.id !== "all");

  const pick = (id) => {
    onPick?.(id);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-20 lg:py-24">
      <div className="container-x">
        <SectionTitle
          label={t("categories.label")}
          title={t("categories.title")}
          subtitle={t("categories.subtitle")}
        />

        <RevealGroup
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          stagger={0.08}
        >
          {list.map((cat, i) => {
            const count = products.filter((p) => p.cat === cat.id).length;

            return (
              <RevealItem key={cat.id}>
                <button
                  type="button"
                  onClick={() => pick(cat.id)}
                  className={`group relative flex h-full w-full flex-col items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-br ${
                    TILES[i % TILES.length]
                  } p-6 text-white shadow-card transition-all duration-400 hover:-translate-y-2 hover:shadow-lift`}
                >
                  {/* naqsh */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.14] transition-transform duration-700 group-hover:scale-125"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 25% 25%, #fff 2px, transparent 2px)",
                      backgroundSize: "34px 34px",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-10 -right-8 size-28 rounded-full bg-white/15 blur-xl transition-all duration-500 group-hover:size-40"
                  />

                  <span className="relative grid size-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 transition-transform duration-400 group-hover:scale-110 group-hover:rotate-6">
                    <CatIcon name={cat.icon} size={26} />
                  </span>

                  <span className="relative text-center font-display text-[17px] font-bold leading-tight">
                    {tv(cat.label)}
                  </span>

                  <span className="relative mt-auto rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
                    {count} {t("cart.items")}
                  </span>
                </button>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
