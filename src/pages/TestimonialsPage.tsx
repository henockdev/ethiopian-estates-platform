import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container, Reveal, SectionLabel } from "../components/SectionPrimitives";

export function TestimonialsPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero
        breadcrumb="Words from the register"
        eyebrow="Testimonials"
        title={locale === "am" ? "ከአስር ዓመት በኋላ አሁንም ከምናሠራቸው።" : "Clients we are still working with, a decade later."}
        sub="We do not run paid testimonials. Every line below is from a client whose third or fourth transaction we are now stewarding."
        image="https://images.pexels.com/photos/37098149/pexels-photo-37098149.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionLabel number="01">The Register</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 max-w-3xl font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl">
              {t.testimonials.sub}
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-px md:grid-cols-2" style={{ background: "var(--line-soft)" }}>
            {testimonials.map((q, i) => (
              <motion.figure
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col p-8 sm:p-10"
                style={{ background: "var(--bg)" }}
              >
                <Quote size={32} strokeWidth={0.5} style={{ color: "var(--accent)" }} />
                <blockquote className="mt-6 font-display text-[clamp(1.2rem,2.2vw,1.65rem)] font-light leading-[1.4] tracking-[-0.005em]">
                  &ldquo;{locale === "am" ? q.quoteAm : q.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t pt-6" style={{ borderColor: "var(--line-soft)" }}>
                  <div
                    className="grid h-11 w-11 place-items-center rounded-full text-sm font-medium"
                    style={{ background: "var(--bg-soft)", color: "var(--fg)" }}
                  >
                    {q.initials}
                  </div>
                  <div>
                    <p className="font-display text-base">{locale === "am" ? q.nameAm : q.name}</p>
                    <p className="text-[12px]" style={{ color: "var(--fg-soft)" }}>
                      {locale === "am" ? q.roleAm : q.role} · {locale === "am" ? q.cityAm : q.city}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
