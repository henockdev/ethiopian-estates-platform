import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { journal } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container } from "../components/SectionPrimitives";

export function JournalDetailPage() {
  const { id } = useParams();
  const entry = journal.find((j) => j.id === id);
  const { locale } = useApp();
  if (!entry) return <Navigate to="/journal" replace />;

  return (
    <article className="pt-32">
      <Container>
        <Link
          to="/journal"
          className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.28em]"
          style={{ color: "var(--fg-muted)" }}
        >
          <ArrowLeft size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1" />
          The Journal
        </Link>
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
              {locale === "am" ? entry.categoryAm : entry.category}
            </p>
            <h1 className="mt-6 font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
              {locale === "am" ? entry.titleAm : entry.title}
            </h1>
            <p
              className="mt-8 max-w-2xl text-[17px] leading-[1.8]"
              style={{ color: "var(--fg-soft)" }}
            >
              {locale === "am" ? entry.excerptAm : entry.excerpt}
            </p>
            <div className="mt-10 flex items-center gap-4 text-[12px]" style={{ color: "var(--fg-muted)" }}>
              <span>{locale === "am" ? entry.dateAm : entry.date}</span>
              <span className="h-px w-6" style={{ background: "var(--line)" }} />
              <span>{entry.readTime}</span>
              <span className="h-px w-6" style={{ background: "var(--line)" }} />
              <span>By Henok Tesfaye</span>
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src={entry.cover} alt={entry.title} className="h-full w-full object-cover" />
            </div>
          </aside>
        </div>
        <div className="prose prose-lg mt-16 max-w-3xl space-y-6 text-[16px] leading-[1.85]" style={{ color: "var(--fg-soft)" }}>
          <p>
            The full essay, in our usual long-form, lives below for the desk's subscribers. This page is a preview, intended to give a sense of the register and the depth of our work on the ground.
          </p>
          <p>
            What we can share publicly is this: the past eighteen months in Addis have been, by any measure, the most interesting in the market's history. A new generation of principals — Ethiopian, diaspora, and foreign — has arrived with different expectations. The houses that were built for them, the compounds that were quietly assembled, and the prices they have been willing to pay form the substance of what we write about.
          </p>
          <p className="font-display text-2xl italic" style={{ color: "var(--fg)" }}>
            "The market is not what it was three years ago. It is, in our view, more interesting."
          </p>
          <p>
            For the rest of the essay, and for our monthly register, please subscribe at the bottom of any page. The Register is free, sent once a month, and is the only place we publish off-market listings.
          </p>
        </div>
        <div className="mt-16 border-t pt-10" style={{ borderColor: "var(--line-soft)" }}>
          <Link
            to="/book"
            className="group inline-flex items-center gap-2 text-[12.5px] font-medium tracking-tight"
            style={{ color: "var(--fg)" }}
          >
            Speak with the desk about this
            <ArrowUpRight size={13} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Container>
    </article>
  );
}
