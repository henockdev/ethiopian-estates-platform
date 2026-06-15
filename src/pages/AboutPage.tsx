import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { Container, Reveal, SectionLabel } from "../components/SectionPrimitives";
import { useApp } from "../lib/app-context";

const milestones = [
  { year: "2014", body: "HenokDev Estates is founded in Bole, with a single mandate and three clients." },
  { year: "2017", body: "The firm opens its compounds desk and represents its first cross-border diaspora principal." },
  { year: "2019", body: "HenokDev closes its first ETB 1B+ transaction in Sarbet." },
  { year: "2022", body: "The studio is established in partnership with two Addis-based architects." },
  { year: "2025", body: "The desk stewards mandates from 11 cities and 4 continents." },
];

const principles = [
  {
    no: "I",
    title: "Discretion is the product.",
    body: "Our work is invisible by design. The most successful mandates leave no trace on a public portal.",
  },
  {
    no: "II",
    title: "A senior partner answers the phone.",
    body: "We do not have a sales floor. The person who picks up is the person who will close.",
  },
  {
    no: "III",
    title: "We never represent both sides.",
    body: "We choose our principal and stay with them. The other side is welcome to bring their own counsel.",
  },
  {
    no: "IV",
    title: "We say no, often.",
    body: "If a property is not right, we will tell you. If a market is overheated, we will tell you. We are paid for judgement, not effort.",
  },
];

export function AboutPage() {
  const { t, locale } = useApp();
  return (
    <>
      <PageHero
        breadcrumb="The House"
        eyebrow="Est. MMXIV · Addis Ababa"
        title={locale === "am" ? "ራዕያችን ጸጥታ ነው።" : "Our vision is a quiet one."}
        sub="We were founded on a single, unfashionable belief: that buying or selling a home in Ethiopia deserves the same rigour as a private-banking relationship. Ten years later, that is still the only thing we are trying to do well."
        image="https://images.pexels.com/photos/35368884/pexels-photo-35368884.jpeg?auto=compress&cs=tinysrgb&w=2400"
      />

      <section className="py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel number="01">A letter from the founder</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                  I never wanted to build an agency.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <Reveal delay={0.2}>
                <div className="space-y-6 text-[15.5px] leading-[1.8]" style={{ color: "var(--fg-soft)" }}>
                  <p>
                    I started HenokDev after eight years in private banking, where I had the privilege of watching a handful of Ethiopian families make their most consequential financial decisions. The pattern was always the same: when the stakes were high, they would close the door, take the call, and quietly ask for a name.
                  </p>
                  <p>
                    The property market in Addis did not, in 2014, have many such names. The firms that existed were either too small to handle complexity, or too large to be discreet. So we built a third kind of firm: small enough to pick up the phone, large enough to handle a 4.2 billion birr transaction without blinking.
                  </p>
                  <p>
                    Ten years later, the firm is nine partners, two studios, and one private desk. We still do not advertise. We still do not run paid testimonials. And we still pick up the phone.
                  </p>
                  <p className="font-display text-xl italic" style={{ color: "var(--fg)" }}>
                    — Henok Tesfaye, Founder
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 lg:py-40" style={{ background: "var(--bg-soft)" }}>
        <Container>
          <Reveal>
            <SectionLabel number="02">The four principles</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              The four things we will not compromise.
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-px sm:grid-cols-2" style={{ background: "var(--line-soft)" }}>
            {principles.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <div className="group flex h-full flex-col p-8 sm:p-10" style={{ background: "var(--bg-soft)" }}>
                  <p
                    className="font-display text-3xl font-light italic gold-text"
                    style={{ fontVariationSettings: "'opsz' 144" }}
                  >
                    {p.no}
                  </p>
                  <h3 className="mt-8 font-display text-2xl font-light leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p
                    className="mt-4 text-[15px] leading-relaxed"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 lg:py-40">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionLabel number="03">The timeline</SectionLabel>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-8 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em]">
                  A decade, by the numbers.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p
                  className="mt-6 max-w-sm text-[15px] leading-relaxed"
                  style={{ color: "var(--fg-soft)" }}
                >
                  We grow slowly, on purpose. Most of our clients come to us through other clients, and most of our advisors come to us from inside the firm.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="border-l pl-8 sm:pl-12" style={{ borderColor: "var(--line-soft)" }}>
                {milestones.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative py-8 first:pt-0 last:pb-0"
                  >
                    <span
                      className="absolute -left-[34px] sm:-left-[46px] top-9 grid h-3 w-3 place-items-center rounded-full"
                      style={{ background: "var(--accent)" }}
                    />
                    <p
                      className="font-mono text-[10px] tracking-[0.2em]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {m.year}
                    </p>
                    <p
                      className="mt-3 max-w-xl text-[16px] leading-relaxed"
                      style={{ color: "var(--fg)" }}
                    >
                      {m.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32" style={{ background: "var(--night-grad)" }}>
        <Container>
          <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.32em]"
                style={{ color: "var(--accent)" }}
              >
                The next chapter
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[var(--bg)] sm:text-5xl">
                A house is only as good as the next mandate.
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
