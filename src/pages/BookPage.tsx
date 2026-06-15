import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Calendar, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../lib/app-context";
import { Container, Reveal } from "../components/SectionPrimitives";

const slots = [
  { day: "Mon", date: "17", time: "10:00 — 10:30" },
  { day: "Mon", date: "17", time: "14:00 — 14:30" },
  { day: "Tue", date: "18", time: "11:00 — 11:30" },
  { day: "Wed", date: "19", time: "09:30 — 10:00" },
  { day: "Wed", date: "19", time: "15:00 — 15:30" },
  { day: "Thu", date: "20", time: "10:00 — 10:30" },
  { day: "Thu", date: "20", time: "16:00 — 16:30" },
  { day: "Fri", date: "21", time: "11:00 — 11:30" },
];

const interests = [
  "Acquisition (buying)",
  "Disposal (selling)",
  "Generational advisory",
  "Diaspora principal",
  "Renovation & studio",
  "Other",
];

export function BookPage() {
  const { t } = useApp();
  const [step, setStep] = useState(1);
  const [interest, setInterest] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  return (
    <section className="pt-32 sm:pt-36">
      <Container className="pb-24 sm:pb-32">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.28em]"
          style={{ color: "var(--fg-muted)" }}
        >
          <ArrowLeft size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1" />
          Home
        </Link>

        {!done && (
          <>
            <Reveal>
              <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.32em]" style={{ color: "var(--accent)" }}>
                Book a consultation
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                {step === 1 && "What is the engagement?"}
                {step === 2 && "When suits you?"}
                {step === 3 && "A few final details."}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                A 30-minute call with a senior partner. Discreet, by phone or video, in English, Amharic, or Oromo. No fee for the introduction.
              </p>
            </Reveal>

            <div className="mt-12 flex items-center gap-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em]"
                  style={{ color: step >= n ? "var(--fg)" : "var(--fg-muted)" }}
                >
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full font-mono text-[10px]"
                    style={{
                      background: step >= n ? "var(--fg)" : "var(--bg-soft)",
                      color: step >= n ? "var(--bg-elev)" : "var(--fg-muted)",
                    }}
                  >
                    {String(n).padStart(2, "0")}
                  </span>
                  <span className="hidden sm:inline">
                    {n === 1 ? "Interest" : n === 2 ? "Slot" : "Details"}
                  </span>
                  {n < 3 && <span className="ml-2 h-px w-8 sm:w-14" style={{ background: "var(--line)" }} />}
                </div>
              ))}
            </div>

            <div className="mt-12 max-w-3xl">
              {step === 1 && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {interests.map((i) => (
                    <button
                      key={i}
                      onClick={() => { setInterest(i); setStep(2); }}
                      className="group flex items-center justify-between rounded-sm border p-5 text-left transition-colors"
                      style={{
                        borderColor: "var(--line)",
                        background: "var(--bg-elev)",
                        color: "var(--fg)",
                      }}
                    >
                      <span className="font-display text-lg font-light">{i}</span>
                      <ArrowUpRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {slots.map((s) => {
                      const id = `${s.date}-${s.time}`;
                      return (
                        <button
                          key={id}
                          onClick={() => { setSlot(id); setStep(3); }}
                          className="group flex flex-col items-start gap-1 rounded-sm border p-4 text-left transition-colors"
                          style={{ borderColor: "var(--line)", background: "var(--bg-elev)" }}
                        >
                          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em]" style={{ color: "var(--fg-muted)" }}>
                            <Calendar size={10} strokeWidth={1.5} /> {s.day}
                          </div>
                          <p className="font-display text-2xl font-light">{s.date}</p>
                          <p className="text-[11.5px]" style={{ color: "var(--fg-soft)" }}>{s.time}</p>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-6 text-[12px] underline-offset-4 hover:underline"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    ← Change interest
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.form
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={(e) => { e.preventDefault(); setDone(true); }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label={t.cta.name} required />
                    <Field label={t.cta.email} type="email" required />
                    <Field label={t.cta.phone} type="tel" />
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>Selected</p>
                      <p className="mt-3 text-[14px]" style={{ color: "var(--fg)" }}>
                        {interest} <span className="mx-2" style={{ color: "var(--fg-muted)" }}>·</span> {slot}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-[12px] underline-offset-4 hover:underline"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      ← Change slot
                    </button>
                    <button
                      type="submit"
                      className="group ml-auto inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
                      style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
                    >
                      Confirm booking
                      <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </motion.form>
              )}
            </div>
          </>
        )}

        {done && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-12 max-w-2xl rounded-sm border p-10"
            style={{ borderColor: "var(--accent)", background: "var(--bg-elev)" }}
          >
            <div
              className="grid h-12 w-12 place-items-center rounded-full"
              style={{ background: "var(--accent)", color: "var(--bg)" }}
            >
              <Check size={20} strokeWidth={2} />
            </div>
            <h2 className="mt-6 font-display text-3xl font-light leading-tight tracking-tight">
              Your request has reached the desk.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
              We have noted your interest in <span className="font-medium" style={{ color: "var(--fg)" }}>{interest}</span> and the time you selected. A senior advisor will reply within one business day with a calendar invitation and a short pre-call note.
            </p>
            <Link
              to="/"
              className="group mt-8 inline-flex items-center gap-2 text-[12.5px] font-medium tracking-tight"
              style={{ color: "var(--fg)" }}
            >
              Return to home
              <ArrowUpRight size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        )}
      </Container>
    </section>
  );
}

function Field({ label, type = "text", required }: { label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>{label}</label>
      <input
        type={type}
        required={required}
        className="mt-3 w-full border-b bg-transparent py-3 text-[15px] focus:border-[var(--accent)]"
        style={{ borderColor: "var(--line)", color: "var(--fg)" }}
      />
    </div>
  );
}
