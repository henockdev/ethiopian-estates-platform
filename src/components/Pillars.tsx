import { motion } from "framer-motion";
import { useApp } from "../lib/app-context";
import { Container, Reveal, SectionLabel } from "./SectionPrimitives";

export function Pillars() {
  const { t } = useApp();

  return (
    <section className="relative py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel number="01">The Henok Method</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
                {t.pillars.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-6 max-w-sm text-[15px] leading-relaxed"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.pillars.sub}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-px sm:grid-cols-3" style={{ background: "var(--line-soft)" }}>
              {t.pillars.items.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative flex h-full flex-col justify-between p-6 sm:p-8"
                    style={{ background: "var(--bg)" }}
                  >
                    <div>
                      <p
                        className="font-mono text-[10px] uppercase tracking-[0.2em]"
                        style={{ color: "var(--accent)" }}
                      >
                        {p.meta}
                      </p>
                      <h3 className="mt-6 font-display text-2xl font-light leading-tight tracking-tight">
                        {p.title}
                      </h3>
                      <p
                        className="mt-4 text-[14px] leading-relaxed"
                        style={{ color: "var(--fg-soft)" }}
                      >
                        {p.body}
                      </p>
                    </div>
                    <div className="mt-12 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em]" style={{ color: "var(--fg-muted)" }}>
                      <span>0{i + 1}</span>
                      <span className="h-px w-6" style={{ background: "var(--line)" }} />
                      <span>Discipline</span>
                    </div>
                    <div
                      className="pointer-events-none absolute right-0 top-0 h-px w-12 transition-all duration-700 group-hover:w-full"
                      style={{ background: "var(--accent)" }}
                    />
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
