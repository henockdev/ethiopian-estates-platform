import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Bath, Maximize2, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { properties } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container } from "../components/SectionPrimitives";
import { formatETB, formatUSD } from "../utils/cn";

export function ListingsPage() {
  const { locale, t } = useApp();
  const [filter, setFilter] = useState<"all" | "villa" | "penthouse" | "compound" | "land">(
    "all"
  );
  const [sort, setSort] = useState<"price-desc" | "price-asc" | "newest">("price-desc");

  const list = useMemo(() => {
    let r = filter === "all" ? properties : properties.filter((p) => p.category === filter);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.priceETB - a.priceETB);
    if (sort === "price-asc") r = [...r].sort((a, b) => a.priceETB - b.priceETB);
    return r;
  }, [filter, sort]);

  const filterKeys: { key: typeof filter; label: string }[] = [
    { key: "all", label: t.showcase.filters[0] },
    { key: "villa", label: t.showcase.filters[1] },
    { key: "penthouse", label: t.showcase.filters[2] },
    { key: "compound", label: t.showcase.filters[3] },
    { key: "land", label: t.showcase.filters[4] },
  ];

  return (
    <>
      <PageHero
        breadcrumb="The Current Register"
        eyebrow="Addis Ababa & Beyond"
        title={locale === "am" ? "መኖሪያ ቤቶች የምናወክላቸው።" : "Residences we represent."}
        sub="A living register of 112 active mandates. The listings below are published with consent; the majority of our work is shared privately, after a 20-minute qualification call."
        image="https://images.pexels.com/photos/31817157/pexels-photo-31817157.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="pb-32">
        <Container>
          <div className="flex flex-col items-stretch justify-between gap-4 border-y py-5 sm:flex-row sm:items-center" style={{ borderColor: "var(--line-soft)" }}>
            <div className="flex flex-wrap items-center gap-1.5">
              {filterKeys.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className="rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-tight transition-colors"
                  style={{
                    color: filter === f.key ? "var(--bg-elev)" : "var(--fg-soft)",
                    background: filter === f.key ? "var(--fg)" : "transparent",
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 text-[11px]" style={{ color: "var(--fg-muted)" }}>
              <span className="uppercase tracking-[0.2em]">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-full border px-3 py-1.5 text-[12px]"
                style={{ borderColor: "var(--line)", color: "var(--fg)" }}
              >
                <option value="price-desc">Price · high to low</option>
                <option value="price-asc">Price · low to high</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          <p className="mt-6 text-[12px]" style={{ color: "var(--fg-muted)" }}>
            Showing <span style={{ color: "var(--fg)" }} className="font-medium">{list.length}</span> of {properties.length} published mandates.
          </p>

          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {list.map((p, i) => (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <Link to={`/listings/${p.id}`}>
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <motion.img
                        src={p.hero}
                        alt={p.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        initial={{ scale: 1.05 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <div className="absolute inset-0" style={{
                        background: "linear-gradient(180deg, transparent 50%, color-mix(in srgb, black 70%, transparent) 100%)",
                      }} />
                      <div className="absolute left-0 right-0 top-0 flex items-start justify-between p-4">
                        <span
                          className="rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur"
                          style={{
                            borderColor: "color-mix(in srgb, white 30%, transparent)",
                            color: "white",
                            background: "color-mix(in srgb, black 25%, transparent)",
                          }}
                        >
                          {p.ref}
                        </span>
                        <span
                          className="grid h-9 w-9 translate-y-1 place-items-center rounded-full border opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                          style={{
                            borderColor: "color-mix(in srgb, white 50%, transparent)",
                            color: "white",
                            background: "color-mix(in srgb, black 30%, transparent)",
                          }}
                        >
                          <ArrowUpRight size={14} strokeWidth={1.5} />
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                        <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-white/70">
                          <MapPin size={10} strokeWidth={1.5} /> {locale === "am" ? p.locationAm : p.location}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-light tracking-tight">
                          {locale === "am" ? p.titleAm : p.title}
                        </h3>
                        <div className="mt-3 flex items-end justify-between gap-3">
                          <p className="font-display text-lg">
                            {formatETB(p.priceETB)}
                            <span className="ml-2 text-xs text-white/50">{formatUSD(p.priceUSD)}</span>
                          </p>
                          {p.beds > 0 && (
                            <div className="hidden items-center gap-3 text-[11px] text-white/80 sm:flex">
                              <span className="flex items-center gap-1.5"><Bed size={10} strokeWidth={1.5} /> {p.beds}</span>
                              <span className="flex items-center gap-1.5"><Bath size={10} strokeWidth={1.5} /> {p.baths}</span>
                              <span className="flex items-center gap-1.5"><Maximize2 size={10} strokeWidth={1.5} /> {p.area}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>
    </>
  );
}
