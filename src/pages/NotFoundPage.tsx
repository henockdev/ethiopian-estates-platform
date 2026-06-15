import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../components/SectionPrimitives";

export function NotFoundPage() {
  return (
    <section className="pt-40 pb-32">
      <Container>
        <p
          className="font-mono text-[10px] uppercase tracking-[0.3em]"
          style={{ color: "var(--accent)" }}
        >
          404 · Off the register
        </p>
        <h1 className="mt-8 max-w-3xl font-display text-5xl font-light leading-[1.05] tracking-[-0.02em] sm:text-7xl">
          This page is not on the register.
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
          Either the link has expired, or the property was sold quietly. In either case, the desk is happy to help.
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
          style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
        >
          Return home
          <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Container>
    </section>
  );
}
