import { motion } from "framer-motion";
import { Container } from "./SectionPrimitives";

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  image: string;
  breadcrumb?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--bg) 75%, transparent) 0%, color-mix(in srgb, var(--bg) 85%, transparent) 50%, var(--bg) 100%)",
          }}
        />
      </div>
      <Container className="pb-20 sm:pb-28">
        {breadcrumb && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[10px] font-medium uppercase tracking-[0.3em]"
            style={{ color: "var(--fg-muted)" }}
          >
            {breadcrumb}
          </motion.p>
        )}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em]"
          style={{ color: "var(--accent)" }}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5rem)] font-light leading-[1.02] tracking-[-0.02em]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 max-w-2xl text-[15px] leading-relaxed sm:text-[17px]"
          style={{ color: "var(--fg-soft)" }}
        >
          {sub}
        </motion.p>
      </Container>
    </section>
  );
}
