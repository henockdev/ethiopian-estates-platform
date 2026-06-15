import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container, Reveal, SectionLabel } from "./SectionPrimitives";

export function Testimonials() {
  const { t, locale } = useApp();
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const current = testimonials[index];

  return (
    <section className="relative py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel number="03">{t.testimonials.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                {t.testimonials.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-6 max-w-sm text-[15px] leading-relaxed"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.testimonials.sub}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 flex items-center gap-2">
                <button
                  onClick={prev}
                  className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-[var(--bg-soft)]"
                  style={{ borderColor: "var(--line)", color: "var(--fg)" }}
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft size={15} strokeWidth={1.5} />
                </button>
                <button
                  onClick={next}
                  className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-[var(--bg-soft)]"
                  style={{ borderColor: "var(--line)", color: "var(--fg)" }}
                  aria-label="Next testimonial"
                >
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
                <span
                  className="ml-3 font-mono text-[11px] tracking-[0.2em]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <Quote
                  size={56}
                  strokeWidth={0.5}
                  className="absolute -left-2 -top-6 opacity-30"
                  style={{ color: "var(--accent)" }}
                />
                <p
                  className="font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-light leading-[1.25] tracking-[-0.01em]"
                  style={{ color: "var(--fg)" }}
                >
                  &ldquo;{locale === "am" ? current.quoteAm : current.quote}&rdquo;
                </p>
                <footer className="mt-10 flex items-center gap-4 border-t pt-6" style={{ borderColor: "var(--line-soft)" }}>
                  <div
                    className="grid h-12 w-12 place-items-center rounded-full text-sm font-medium"
                    style={{ background: "var(--bg-soft)", color: "var(--fg)" }}
                  >
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-display text-base">{locale === "am" ? current.nameAm : current.name}</p>
                    <p className="text-[12px]" style={{ color: "var(--fg-soft)" }}>
                      {locale === "am" ? current.roleAm : current.role} · {locale === "am" ? current.cityAm : current.city}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
