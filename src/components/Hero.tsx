import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone } from "lucide-react";
import { useApp } from "../lib/app-context";
import { Container } from "./SectionPrimitives";

export function Hero() {
  const { t } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pt-28 sm:pt-32"
    >
      {/* Background imagery */}
      <motion.div
        style={{ y: yBg }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/36200692/pexels-photo-36200692.jpeg?auto=compress&cs=tinysrgb&w=2400"
            alt="Addis Ababa skyline at dusk"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--bg) 60%, transparent) 0%, color-mix(in srgb, var(--bg) 75%, transparent) 45%, var(--bg) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in srgb, var(--bg) 70%, transparent) 0%, transparent 50%)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity, y: yMid }}
        className="relative z-10"
      >
        <Container className="grid grid-cols-1 gap-10 pb-12 pt-12 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-28">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="hidden flex-col items-center gap-3 pt-3 lg:flex"
            >
              <span
                className="text-[9px] font-medium uppercase tracking-[0.3em]"
                style={{ color: "var(--fg-muted)", writingMode: "vertical-rl" }}
              >
                Est. MMXIV
              </span>
              <span className="h-12 w-px" style={{ background: "var(--line)" }} />
            </motion.div>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="flex items-center gap-3"
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              <span
                className="text-[10px] font-medium uppercase tracking-[0.32em]"
                style={{ color: "var(--fg-soft)" }}
              >
                {t.hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="mt-8 font-display text-[clamp(2.6rem,7vw,5.75rem)] font-light leading-[0.95] tracking-[-0.02em]">
              {t.hero.titleA.split(",").map((w, i, arr) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1.1,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.5 + i * 0.12,
                  }}
                  className="block"
                >
                  {w}
                  {i < arr.length - 1 ? "" : ""}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.74 }}
                className="block italic gold-text"
                style={{ fontVariationSettings: "'opsz' 144" }}
              >
                {t.hero.titleB}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.86 }}
                className="block"
              >
                {t.hero.titleC}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
              className="mt-8 max-w-xl text-[15px] leading-relaxed sm:text-[16px]"
              style={{ color: "var(--fg-soft)" }}
            >
              {t.hero.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.18 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/book"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight transition-all"
                style={{
                  background: "var(--fg)",
                  color: "var(--bg-elev)",
                }}
              >
                {t.hero.primary}
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href="tel:+251115550114"
                className="group inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-[13px] font-medium tracking-tight transition-colors"
                style={{
                  borderColor: "var(--line)",
                  background: "color-mix(in srgb, var(--bg-elev) 60%, transparent)",
                  color: "var(--fg)",
                }}
              >
                <Phone size={14} strokeWidth={1.5} />
                {t.hero.secondary}
              </a>
            </motion.div>
          </div>

          <div className="relative lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-sm"
            >
              <img
                src="https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="A private villa in Bole Arabsa"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0" style={{
                background: "linear-gradient(180deg, transparent 50%, color-mix(in srgb, var(--bg) 80%, transparent) 100%)",
              }} />
              <div className="absolute left-0 right-0 top-0 flex items-start justify-between p-4">
                <span
                  className="rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur"
                  style={{
                    borderColor: "color-mix(in srgb, white 30%, transparent)",
                    color: "white",
                    background: "color-mix(in srgb, black 30%, transparent)",
                  }}
                >
                  {t.hero.badge}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/80">
                  The Saris Villa
                </p>
                <p className="mt-1 font-display text-base text-white">
                  Bole Arabsa · HEN-014
                </p>
              </div>
            </motion.div>
          </div>
        </Container>

        <Container className="pb-20 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
            className="grid grid-cols-1 gap-px overflow-hidden border sm:grid-cols-3"
            style={{ borderColor: "var(--line-soft)", background: "var(--line-soft)" }}
          >
            {t.hero.stats.map((s, i) => (
              <div
                key={i}
                className="flex flex-col gap-1 p-6 sm:p-8"
                style={{ background: "var(--bg)" }}
              >
                <span
                  className="font-mono text-[10px] tracking-[0.2em]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  0{i + 1}
                </span>
                <span className="font-display text-3xl font-light tracking-tight sm:text-4xl">
                  {s.value}
                </span>
                <span
                  className="text-[12.5px] leading-relaxed"
                  style={{ color: "var(--fg-soft)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </Container>
      </motion.div>
    </section>
  );
}
