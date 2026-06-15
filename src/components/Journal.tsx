import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { journal } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container, Reveal, SectionLabel } from "./SectionPrimitives";

export function Journal() {
  const { t, locale } = useApp();
  return (
    <section className="relative py-24 sm:py-32 lg:py-40" style={{ background: "var(--bg-soft)" }}>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel number="04">{t.journal.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
                {t.journal.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <Reveal delay={0.2}>
              <p
                className="max-w-md text-[15px] leading-relaxed lg:ml-auto"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.journal.sub}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {journal.map((entry, i) => (
            <Reveal key={entry.id} delay={0.1 + i * 0.1}>
              <Link
                to={`/journal/${entry.id}`}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src={entry.cover}
                    alt={entry.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    initial={{ scale: 1.05 }}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <div className="absolute inset-0" style={{
                    background: "linear-gradient(180deg, transparent 60%, color-mix(in srgb, black 60%, transparent) 100%)",
                  }} />
                  <div className="absolute left-0 top-0 p-4">
                    <span
                      className="rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur"
                      style={{
                        borderColor: "color-mix(in srgb, white 30%, transparent)",
                        color: "white",
                        background: "color-mix(in srgb, black 25%, transparent)",
                      }}
                    >
                      {locale === "am" ? entry.categoryAm : entry.category}
                    </span>
                  </div>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em]" style={{ color: "var(--fg-muted)" }}>
                    <span>{locale === "am" ? entry.dateAm : entry.date}</span>
                    <span className="h-px w-4" style={{ background: "var(--line)" }} />
                    <span>{entry.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-light leading-snug tracking-tight">
                    {locale === "am" ? entry.titleAm : entry.title}
                  </h3>
                  <p
                    className="mt-3 line-clamp-2 text-[14px] leading-relaxed"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    {locale === "am" ? entry.excerptAm : entry.excerpt}
                  </p>
                  <span
                    className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium tracking-tight"
                    style={{ color: "var(--fg)" }}
                  >
                    {t.journal.read}
                    <ArrowUpRight size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
