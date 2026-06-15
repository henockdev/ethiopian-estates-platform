import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useApp } from "../lib/app-context";
import { Mark } from "./Mark";

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: "var(--line-soft)", background: "var(--bg-soft)" }}
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <Mark className="h-9 w-9" />
              <div className="flex flex-col leading-none">
                <span
                  className="text-[10px] font-medium uppercase tracking-[0.28em]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  HenokDev
                </span>
                <span
                  className="font-display text-xl font-medium tracking-tight"
                  style={{ color: "var(--fg)" }}
                >
                  Estates
                </span>
              </div>
            </Link>
            <p
              className="mt-6 max-w-md text-[15px] leading-relaxed"
              style={{ color: "var(--fg-soft)" }}
            >
              {t.footer.tagline}
            </p>
            <form
              className="mt-10 flex max-w-md items-center border-b pb-2"
              style={{ borderColor: "var(--line)" }}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder={t.footer.newsletterSub}
                className="flex-1 bg-transparent py-2 text-sm"
                style={{ color: "var(--fg)" }}
              />
              <button
                type="submit"
                className="group flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.22em]"
                style={{ color: "var(--accent)" }}
              >
                {t.footer.subscribe}
                <ArrowUpRight
                  size={13}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-4">
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ color: "var(--fg-muted)" }}
              >
                {t.footer.explore}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li><Link to="/" className="fancy-underline">{t.nav.home}</Link></li>
                <li><Link to="/about" className="fancy-underline">{t.nav.about}</Link></li>
                <li><Link to="/listings" className="fancy-underline">{t.nav.listings}</Link></li>
                <li><Link to="/services" className="fancy-underline">{t.nav.services}</Link></li>
                <li><Link to="/journal" className="fancy-underline">{t.nav.journal}</Link></li>
              </ul>
            </div>
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ color: "var(--fg-muted)" }}
              >
                {t.footer.company}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li><Link to="/agents" className="fancy-underline">{t.nav.agents}</Link></li>
                <li><Link to="/testimonials" className="fancy-underline">Testimonials</Link></li>
                <li><Link to="/faq" className="fancy-underline">FAQ</Link></li>
                <li><Link to="/book" className="fancy-underline">{t.nav.book}</Link></li>
                <li><Link to="/contact" className="fancy-underline">{t.nav.contact}</Link></li>
              </ul>
            </div>
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ color: "var(--fg-muted)" }}
              >
                {t.footer.legal}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li><a href="#" className="fancy-underline">Privacy</a></li>
                <li><a href="#" className="fancy-underline">Terms</a></li>
                <li><a href="#" className="fancy-underline">Cookies</a></li>
                <li><a href="#" className="fancy-underline">REIAE Code</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ color: "var(--fg-muted)" }}
              >
                The Private Desk
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin size={13} strokeWidth={1.5} style={{ color: "var(--accent)" }} className="mt-1" />
                  <span style={{ color: "var(--fg-soft)" }}>
                    Bole Medhaniyalem Tower, Level 9<br />Addis Ababa, Ethiopia
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={13} strokeWidth={1.5} style={{ color: "var(--accent)" }} />
                  <a href="tel:+251115550114" className="fancy-underline">+251 11 555 0114</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={13} strokeWidth={1.5} style={{ color: "var(--accent)" }} />
                  <a href="mailto:private@henokdev.et" className="fancy-underline">private@henokdev.et</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="mt-20 flex flex-col items-start justify-between gap-4 border-t pt-8 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: "var(--line-soft)", color: "var(--fg-muted)" }}
        >
          <p>© {year} HenokDev Estates. {t.footer.rights}</p>
          <p className="font-display tracking-tight">
            <span className="gold-text">Member</span> · Real Estate Investment Association of Ethiopia
          </p>
        </div>
      </div>
    </footer>
  );
}
