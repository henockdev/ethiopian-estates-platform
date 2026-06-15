import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { faqs } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container } from "../components/SectionPrimitives";

export function FAQPage() {
  const { t, locale } = useApp();
  const [open, setOpen] = useState<string | null>(faqs[0].id);

  return (
    <>
      <PageHero
        breadcrumb="Common questions"
        eyebrow="FAQ"
        title={locale === "am" ? "በጸጥታ የተመለሱ።" : "Quietly answered."}
        sub={t.faq.sub}
        image="https://images.pexels.com/photos/16811460/pexels-photo-16811460.png?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <div className="border-t" style={{ borderColor: "var(--line-soft)" }}>
            {faqs.map((f) => {
              const isOpen = open === f.id;
              return (
                <div
                  key={f.id}
                  className="border-b"
                  style={{ borderColor: "var(--line-soft)" }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : f.id)}
                    className="group flex w-full items-start justify-between gap-6 py-7 text-left sm:py-9"
                  >
                    <span className="font-display text-2xl font-light leading-snug tracking-tight sm:text-3xl">
                      {locale === "am" ? f.questionAm : f.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-2 grid h-9 w-9 shrink-0 place-items-center rounded-full border"
                      style={{
                        borderColor: isOpen ? "var(--accent)" : "var(--line)",
                        color: isOpen ? "var(--accent)" : "var(--fg)",
                      }}
                    >
                      <Plus size={14} strokeWidth={1.5} />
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
                          className="max-w-3xl pb-8 pr-12 text-[15.5px] leading-[1.8] sm:pb-10 sm:text-[16.5px]"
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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-sm border p-8 sm:flex-row sm:items-center sm:p-10"
            style={{ borderColor: "var(--line)", background: "var(--bg-soft)" }}
          >
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
                Still have a question?
              </p>
              <h3 className="mt-3 font-display text-2xl font-light tracking-tight sm:text-3xl">
                The desk answers in English, Amharic, and Oromo.
              </h3>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
              style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
            >
              Contact the desk
              <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
