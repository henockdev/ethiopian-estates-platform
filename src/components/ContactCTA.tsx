import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useApp } from "../lib/app-context";
import { Container, Reveal } from "./SectionPrimitives";

export function ContactCTA() {
  const { t } = useApp();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:py-40" style={{ background: "var(--night-grad)" }}>
      <div className="absolute inset-0 noise opacity-40" />
      <div
        className="pointer-events-none absolute -right-32 top-1/2 hidden h-[600px] w-[600px] -translate-y-1/2 rounded-full opacity-30 blur-[120px] lg:block"
        style={{ background: "var(--accent)" }}
      />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.32em]"
                style={{ color: "var(--accent)" }}
              >
                {t.cta.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--bg)] sm:text-5xl lg:text-[3.5rem]">
                {t.cta.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-6 max-w-md text-[15px] leading-relaxed"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.cta.sub}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10 space-y-4 text-[13px]" style={{ color: "var(--fg-soft)" }}>
                <p className="flex items-center gap-3">
                  <span className="h-px w-6" style={{ background: "var(--accent)" }} />
                  Henok Tesfaye — Founder
                </p>
                <p className="flex items-center gap-3">
                  <span className="h-px w-6" style={{ background: "var(--accent)" }} />
                  Selamawit Kassa — Partner, Bole
                </p>
                <p className="flex items-center gap-3">
                  <span className="h-px w-6" style={{ background: "var(--accent)" }} />
                  Betlehem Tadesse — Director, Diaspora Desk
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.2}>
              <form
                onSubmit={onSubmit}
                className="rounded-sm border p-6 backdrop-blur sm:p-10"
                style={{
                  borderColor: "color-mix(in srgb, var(--accent) 25%, transparent)",
                  background: "color-mix(in srgb, var(--bg-elev) 60%, transparent)",
                }}
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label={t.cta.name} name="name" type="text" required />
                  <Field label={t.cta.email} name="email" type="email" required />
                  <Field label={t.cta.phone} name="phone" type="tel" />
                  <Field label={t.cta.interest} name="interest" type="text" />
                </div>
                <div className="mt-6">
                  <label
                    className="text-[10px] font-medium uppercase tracking-[0.28em]"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    {t.cta.message}
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="mt-3 w-full border-b bg-transparent py-3 text-[15px] leading-relaxed focus:border-[var(--accent)]"
                    style={{ borderColor: "color-mix(in srgb, var(--fg-soft) 30%, transparent)", color: "var(--bg)" }}
                    required
                  />
                </div>
                <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <p className="max-w-sm text-[11px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    {t.cta.note}
                  </p>
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
                    style={{ background: "var(--accent)", color: "var(--bg)" }}
                  >
                    {sent ? (
                      <>
                        <Check size={14} strokeWidth={2} /> Sent to the private desk
                      </>
                    ) : (
                      <>
                        {t.cta.send}
                        <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[10px] font-medium uppercase tracking-[0.28em]"
        style={{ color: "var(--fg-soft)" }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full border-b bg-transparent py-3 text-[15px] focus:border-[var(--accent)]"
        style={{
          borderColor: "color-mix(in srgb, var(--fg-soft) 30%, transparent)",
          color: "var(--bg)",
        }}
      />
    </div>
  );
}
