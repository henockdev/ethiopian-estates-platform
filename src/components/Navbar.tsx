import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useApp } from "../lib/app-context";
import { Mark } from "./Mark";
import { LangToggle, ThemeToggle } from "./ThemeAndLang";

export function Navbar() {
  const { t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/listings", label: t.nav.listings },
    { to: "/services", label: t.nav.services },
    { to: "/agents", label: t.nav.agents },
    { to: "/journal", label: t.nav.journal },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6"
      >
        <div
          className="flex w-full max-w-7xl items-center justify-between rounded-full border px-3 py-2 backdrop-blur-xl transition-colors sm:px-4 sm:py-2.5"
          style={{
            borderColor: scrolled ? "var(--line)" : "transparent",
            background: scrolled
              ? "color-mix(in srgb, var(--bg-elev) 80%, transparent)"
              : "color-mix(in srgb, var(--bg) 0%, transparent)",
          }}
        >
          <Link
            to="/"
            className="group flex items-center gap-2.5 pl-2 pr-1"
            aria-label="HenokDev Estates"
          >
            <Mark className="h-7 w-7 transition-transform duration-700 group-hover:rotate-3" />
            <div className="hidden flex-col leading-none sm:flex">
              <span
                className="text-[10px] font-medium uppercase tracking-[0.28em]"
                style={{ color: "var(--fg-muted)" }}
              >
                HenokDev
              </span>
              <span
                className="font-display text-[15px] font-medium leading-none tracking-tight"
                style={{ color: "var(--fg)" }}
              >
                Estates
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-tight transition-colors ${
                    isActive ? "" : ""
                  }`
                }
                style={({ isActive }) => ({
                  color: isActive ? "var(--fg)" : "var(--fg-soft)",
                })}
              >
                {({ isActive }) => (
                  <span className="relative inline-flex items-center">
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-x-[-12px] inset-y-[-6px] rounded-full"
                        style={{ background: "var(--bg-soft)" }}
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangToggle />
            <ThemeToggle />
            <Link
              to="/book"
              className="group hidden items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium tracking-tight transition-all sm:inline-flex"
              style={{
                background: "var(--fg)",
                color: "var(--bg-elev)",
              }}
            >
              {t.nav.book}
              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <button
              onClick={() => setOpen((s) => !s)}
              className="grid h-9 w-9 place-items-center rounded-full border lg:hidden"
              style={{
                borderColor: "var(--line)",
                background: "var(--bg-elev)",
                color: "var(--fg)",
              }}
              aria-label="Toggle menu"
            >
              {open ? <X size={15} strokeWidth={1.5} /> : <Menu size={15} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "color-mix(in srgb, var(--bg) 96%, transparent)" }}
          >
            <div className="flex h-full flex-col px-6 pb-8 pt-28">
              <nav className="flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className="font-display block border-b py-5 text-3xl font-light tracking-tight"
                      style={{ borderColor: "var(--line-soft)", color: "var(--fg)" }}
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <Link
                to="/book"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium tracking-tight"
                style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
              >
                {t.nav.book}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
              <div className="mt-auto pt-8">
                <p
                  className="text-[10px] uppercase tracking-[0.28em]"
                  style={{ color: "var(--fg-muted)" }}
                >
                  The Private Desk
                </p>
                <p
                  className="mt-2 font-display text-lg"
                  style={{ color: "var(--fg-soft)" }}
                >
                  +251 11 555 0114
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
