import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export function SectionLabel({
  number,
  children,
  className = "",
}: {
  number: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        className="font-mono text-[10px] tracking-[0.2em]"
        style={{ color: "var(--accent)" }}
      >
        {number}
      </span>
      <span className="h-px w-8" style={{ background: "var(--line)" }} />
      <span
        className="text-[10px] font-medium uppercase tracking-[0.28em]"
        style={{ color: "var(--fg-muted)" }}
      >
        {children}
      </span>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={`text-[10px] font-medium uppercase tracking-[0.3em] ${
        accent ? "gold-text" : ""
      }`}
      style={accent ? undefined : { color: "var(--fg-muted)" }}
    >
      {children}
    </span>
  );
}
