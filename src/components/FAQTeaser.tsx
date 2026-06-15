import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { faqs } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container, Reveal, SectionLabel } from "./SectionPrimitives";

export function FAQTeaser() {
  const { t, locale } = useApp();
  const [open, setOpen] = useState<string | null>(faqs[0].id);
  const items = faqs.slice(0, 5);

  return (
    <section className="relative py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel number="05">{t.faq.eyebrow}</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                {t.faq.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-6 max-w-sm text-[15px] leading-relaxed"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.faq.sub}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                to="/faq"
                className="group mt-8 inline-flex items-center gap-2 text-[12.5px] font-medium tracking-tight"
                style={{ color: "var(--fg)" }}
              >
                View all questions
                <span className="inline-block h-px w-8 transition-all duration-500 group-hover:w-12" style={{ background: "var(--accent)" }} />
                <ArrowUpRight size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t" style={{ borderColor: "var(--line-soft)" }}>
              {items.map((f) => {
                const isOpen = open === f.id;
                return (
                  <div
                    key={f.id}
                    className="border-b"
                    style={{ borderColor: "var(--line-soft)" }}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : f.id)}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-xl font-light leading-snug tracking-tight sm:text-2xl">
                        {locale === "am" ? f.questionAm : f.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border"
                        style={{
                          borderColor: isOpen ? "var(--accent)" : "var(--line)",
                          color: isOpen ? "var(--accent)" : "var(--fg)",
                        }}
                      >
                        <Plus size={13} strokeWidth={1.5} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p
                            className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed"
                            style={{ color: "var(--fg-soft)" }}
                          >
                            {locale === "am" ? f.answerAm : f.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
