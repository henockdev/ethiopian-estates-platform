import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { agents } from "../lib/data";
import { useApp } from "../lib/app-context";
import { PageHero } from "../components/PageHero";
import { Container, Reveal, SectionLabel } from "../components/SectionPrimitives";

export function AgentsPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero
        breadcrumb="The Desk"
        eyebrow="Senior advisors"
        title={locale === "am" ? "ስምንት አማካሪዎች። አንድ ዴስክ።" : "Eight advisors. One desk."}
        sub="HenokDev is small by design. Every mandate is led by a senior partner and supported by a private desk handling due diligence, valuation, and negotiations end to end."
        image="https://images.pexels.com/photos/3709404/pexels-photo-3709404.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionLabel number="01">Senior Partners</SectionLabel>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px md:grid-cols-2" style={{ background: "var(--line-soft)" }}>
            {agents.filter((a) => a.role.toLowerCase().includes("partner") || a.role.toLowerCase().includes("founder")).map((a, i) => (
              <AgentCard key={a.id} agent={a} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32" style={{ background: "var(--bg-soft)" }}>
        <Container>
          <Reveal>
            <SectionLabel number="02">Directors & Advisors</SectionLabel>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px md:grid-cols-2 lg:grid-cols-4" style={{ background: "var(--line-soft)" }}>
            {agents.filter((a) => !a.role.toLowerCase().includes("partner") && !a.role.toLowerCase().includes("founder")).map((a, i) => (
              <AgentCard key={a.id} agent={a} index={i} compact />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32" style={{ background: "var(--night-grad)" }}>
        <Container>
          <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.32em]" style={{ color: "var(--accent)" }}>
                {t.cta.eyebrow}
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--bg)] sm:text-5xl">
                {t.cta.title}
              </h2>
            </div>
            <Link
              to="/book"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-tight"
              style={{ background: "var(--accent)", color: "var(--bg)" }}
            >
              {t.nav.book}
              <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function AgentCard({ agent, index, compact = false }: { agent: typeof agents[0]; index: number; compact?: boolean }) {
  const { locale } = useApp();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.05 }}
      className="group p-7"
      style={{ background: compact ? "var(--bg-soft)" : "var(--bg)" }}
    >
      <div className="flex items-start gap-5">
        <div
          className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-lg"
          style={{ background: "var(--bg)", color: "var(--fg)" }}
        >
          {agent.initials}
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-light leading-tight tracking-tight">
            {locale === "am" ? agent.nameAm : agent.name}
          </h3>
          <p className="mt-1 text-[12.5px]" style={{ color: "var(--fg-soft)" }}>
            {locale === "am" ? agent.roleAm : agent.role}
          </p>
        </div>
      </div>
      <p className="mt-5 text-[13.5px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
        {locale === "am" ? agent.bioAm : agent.bio}
      </p>
      <div className="mt-5 flex items-center gap-4 border-t pt-4 text-[11px]" style={{ borderColor: "var(--line-soft)" }}>
        <span className="font-mono uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
          {agent.deals}
        </span>
        <span className="h-px w-3" style={{ background: "var(--line)" }} />
        <span style={{ color: "var(--fg-muted)" }}>{agent.years} years on the desk</span>
      </div>
    </motion.div>
  );
}
