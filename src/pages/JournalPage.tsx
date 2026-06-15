import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { journal } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container, Reveal, SectionLabel } from "../components/SectionPrimitives";

export function JournalPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero
        breadcrumb="Long-form"
        eyebrow="The Journal"
        title={locale === "am" ? "ከዴስክ ማስታወሻዎች።" : "Notes from the desk."}
        sub={t.journal.sub}
        image="https://images.pexels.com/photos/36200692/pexels-photo-36200692.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionLabel number="01">Recent essays</SectionLabel>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[...journal, ...journal].slice(0, 6).map((entry, i) => (
              <motion.article
                key={`${entry.id}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <Link to={`/journal/${entry.id}`}>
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
                  <div className="mt-5">
                    <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em]" style={{ color: "var(--fg-muted)" }}>
                      <span>{locale === "am" ? entry.dateAm : entry.date}</span>
                      <span className="h-px w-4" style={{ background: "var(--line)" }} />
                      <span>{entry.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-light leading-snug tracking-tight">
                      {locale === "am" ? entry.titleAm : entry.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                      {locale === "am" ? entry.excerptAm : entry.excerpt}
                    </p>
                    <span
                      className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium tracking-tight"
                      style={{ color: "var(--fg)" }}
                    >
                      {t.journal.read}
                      <ArrowUpRight size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
