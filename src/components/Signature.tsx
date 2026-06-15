import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "../lib/app-context";
import { Container, Reveal } from "./SectionPrimitives";

export function Signature() {
  const { t } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.img
                style={{ y: imgY, scale: 1.15 }}
                src="https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="A residence we represent in Sarbet"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0" style={{
                background: "linear-gradient(180deg, transparent 60%, color-mix(in srgb, var(--bg) 80%, transparent) 100%)",
              }} />
            </div>
            <Reveal delay={0.1}>
              <div className="mt-6 flex items-center justify-between border-t pt-5" style={{ borderColor: "var(--line-soft)" }}>
                <div>
                  <p
                    className="text-[10px] font-medium uppercase tracking-[0.28em]"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    Sarbet House
                  </p>
                  <p className="mt-1 font-display text-base">HEN-008</p>
                </div>
                <p
                  className="text-[10px] font-medium uppercase tracking-[0.28em]"
                  style={{ color: "var(--accent)" }}
                >
                  Private
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <Reveal>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.32em]"
                style={{ color: "var(--accent)" }}
              >
                {t.signature.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.75rem)] font-light leading-[1.05] tracking-[-0.02em]">
                {t.signature.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p
                className="mt-8 max-w-2xl text-[16px] leading-relaxed sm:text-[17px]"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.signature.body}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-2 text-[13px] font-medium tracking-tight"
                style={{ color: "var(--fg)" }}
              >
                {t.signature.cta}
                <span className="inline-block h-px w-8 transition-all duration-500 group-hover:w-14" style={{ background: "var(--accent)" }} />
                <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-16 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-3" style={{ borderColor: "var(--line-soft)" }}>
                {[
                  t.signature.line1,
                  t.signature.line2,
                  t.signature.line3,
                ].map((l, i) => (
                  <div key={i}>
                    <p
                      className="text-[10px] font-medium uppercase tracking-[0.28em]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
