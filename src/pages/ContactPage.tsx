import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container, Reveal, SectionLabel } from "../components/SectionPrimitives";

export function ContactPage() {
  const { t, locale } = useApp();
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <>
      <PageHero
        breadcrumb="Get in touch"
        eyebrow="The Private Desk"
        title={locale === "am" ? "ውይይት ይጀምሩ።" : "Begin a conversation."}
        sub={t.cta.sub}
        image="https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel number="01">Enquiry form</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-8 font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl">
                  Tell us a little about what you are looking for.
                </h2>
              </Reveal>

              <form onSubmit={onSubmit} className="mt-10 space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label={t.cta.name} name="name" type="text" required />
                  <Field label={t.cta.email} name="email" type="email" required />
                  <Field label={t.cta.phone} name="phone" type="tel" />
                  <Field label={t.cta.interest} name="interest" type="text" />
                </div>
                <div>
                  <label className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
                    {t.cta.message}
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    className="mt-3 w-full border-b bg-transparent py-3 text-[15px] leading-relaxed focus:border-[var(--accent)]"
                    style={{ borderColor: "var(--line)", color: "var(--fg)" }}
                  />
                </div>
                <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <p className="max-w-md text-[12px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    {t.cta.note}
                  </p>
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
                    style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
                  >
                    {sent ? (
                      <>
                        <Check size={14} strokeWidth={2} /> Sent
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
            </div>

            <aside className="lg:col-span-5">
              <Reveal delay={0.2}>
                <div className="space-y-10">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
                      The office
                    </p>
                    <div className="mt-5 space-y-5 text-[14px]">
                      <Item icon={<MapPin size={14} strokeWidth={1.5} />} label="Visit">
                        Bole Medhaniyalem Tower, Level 9<br />Addis Ababa, Ethiopia
                      </Item>
                      <Item icon={<Phone size={14} strokeWidth={1.5} />} label="Call">
                        +251 11 555 0114<br />+251 91 123 4567 (mobile, 24/7)
                      </Item>
                      <Item icon={<Mail size={14} strokeWidth={1.5} />} label="Email">
                        private@henokdev.et<br />press@henokdev.et
                      </Item>
                      <Item icon={<Clock size={14} strokeWidth={1.5} />} label="Hours">
                        Mon–Fri, 9:00 – 18:00 EAT<br />Weekends by appointment
                      </Item>
                    </div>
                  </div>
                  <div className="border-t pt-8" style={{ borderColor: "var(--line-soft)" }}>
                    <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
                      Satellite desks
                    </p>
                    <ul className="mt-5 space-y-3 text-[13.5px]" style={{ color: "var(--fg-soft)" }}>
                      <li className="flex items-center justify-between">
                        <span>Nairobi</span>
                        <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>By appointment</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Dubai</span>
                        <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>DIFC, Level 14</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Toronto</span>
                        <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>By appointment</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

function Item({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full"
        style={{ background: "var(--bg-soft)", color: "var(--accent)" }}
      >
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
          {label}
        </p>
        <p className="mt-1 text-[14px] leading-relaxed" style={{ color: "var(--fg)" }}>{children}</p>
      </div>
    </div>
  );
}

function Field({ label, name, type, required }: { label: string; name: string; type: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full border-b bg-transparent py-3 text-[15px] focus:border-[var(--accent)]"
        style={{ borderColor: "var(--line)", color: "var(--fg)" }}
      />
    </div>
  );
}
