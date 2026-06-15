import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { properties } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container, Reveal, SectionLabel } from "./SectionPrimitives";
import { PropertyCard } from "./PropertyCard";

export function Showcase() {
  const { t, locale } = useApp();
  const [filter, setFilter] = useState<"all" | "villa" | "penthouse" | "compound" | "land">(
    "all"
  );
  const filtered =
    filter === "all"
      ? properties.slice(0, 6)
      : properties.filter((p) => p.category === filter).slice(0, 6);

  const filterKeys: { key: typeof filter; label: string }[] = [
    { key: "all", label: locale === "am" ? "ሁሉም" : "All" },
    { key: "villa", label: t.showcase.filters[1] },
    { key: "penthouse", label: t.showcase.filters[2] },
    { key: "compound", label: t.showcase.filters[3] },
    { key: "land", label: t.showcase.filters[4] },
  ];

  return (
    <section className="relative py-24 sm:py-32 lg:py-40" style={{ background: "var(--bg-soft)" }}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel number="02">{t.showcase.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
                {t.showcase.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <Reveal delay={0.2}>
              <p
                className="max-w-md text-[15px] leading-relaxed lg:ml-auto"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.showcase.sub}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center gap-2 border-b pb-5" style={{ borderColor: "var(--line)" }}>
            {filterKeys.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className="group relative rounded-full px-4 py-2 text-[12.5px] font-medium tracking-tight transition-colors"
                style={{
                  color: filter === f.key ? "var(--bg-elev)" : "var(--fg-soft)",
                  background: filter === f.key ? "var(--fg)" : "transparent",
                }}
              >
                {f.label}
              </button>
            ))}
            <span className="ml-auto hidden items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.24em] sm:flex" style={{ color: "var(--fg-muted)" }}>
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              Live register · refreshed weekly
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <PropertyCard
              key={p.id}
              property={p}
              index={i}
              size={i === 0 ? "feature" : "default"}
            />
          ))}
        </div>

        <Reveal delay={0.4}>
          <div className="mt-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p
              className="max-w-md text-[13px] leading-relaxed"
              style={{ color: "var(--fg-muted)" }}
            >
              The full register contains 112 active mandates. On request, we share a curated shortlist after a 20-minute qualification call.
            </p>
            <Link
              to="/listings"
              className="group inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[12.5px] font-medium tracking-tight transition-colors"
              style={{
                borderColor: "var(--line)",
                color: "var(--fg)",
              }}
            >
              {t.showcase.view}
              <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
