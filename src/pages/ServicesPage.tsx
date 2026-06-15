import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container } from "../components/SectionPrimitives";

export function ServicesPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero
        breadcrumb="The Disciplines"
        eyebrow="Services"
        title={locale === "am" ? "አራት ዲሲፕሊኖች፣ አንድ ዴስክ።" : "Four disciplines, one desk."}
        sub="We organise the house around four services that, together, cover the full life of a private property. Each engagement is led by a senior partner and supported by a private desk."
        image="https://images.pexels.com/photos/31737862/pexels-photo-31737862.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <div className="space-y-px" style={{ background: "var(--line-soft)" }}>
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 gap-8 p-8 sm:p-12 lg:grid-cols-12"
                style={{ background: "var(--bg)" }}
              >
                <div className="lg:col-span-2">
                  <p className="font-display text-6xl font-light gold-text sm:text-7xl" style={{ fontVariationSettings: "'opsz' 144" }}>
                    {s.number}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl">
                    {locale === "am" ? s.titleAm : s.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-[16px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                    {locale === "am" ? s.bodyAm : s.body}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <ul className="space-y-3 border-l pl-6" style={{ borderColor: "var(--line-soft)" }}>
                    {(locale === "am" ? s.pointsAm : s.points).map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: "var(--fg-soft)" }}>
                        <Check size={12} strokeWidth={2} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32" style={{ background: "var(--night-grad)" }}>
        <Container>
          <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.32em]" style={{ color: "var(--accent)" }}>
                Begin an engagement
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--bg)] sm:text-5xl">
                {t.hero.titleA} {t.hero.titleB}
              </h2>
            </div>
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
              style={{ background: "var(--accent)", color: "var(--bg)" }}
            >
              {t.nav.book}
              <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
