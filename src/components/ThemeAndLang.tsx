import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useApp } from "../lib/app-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border transition-colors"
      style={{
        borderColor: "var(--line)",
        background: "var(--bg-elev)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
            style={{ color: "var(--accent)" }}
          >
            <Sun size={15} strokeWidth={1.5} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
            style={{ color: "var(--fg-soft)" }}
          >
            <Moon size={15} strokeWidth={1.5} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function LangToggle() {
  const { locale, toggleLocale, t } = useApp();
  return (
    <button
      onClick={toggleLocale}
      aria-label="Toggle language"
      className="relative inline-flex h-9 items-center overflow-hidden rounded-full border px-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
      style={{
        borderColor: "var(--line)",
        background: "var(--bg-elev)",
        color: "var(--fg-soft)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={locale}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-1.5"
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--accent)" }}
          />
          {locale === "en" ? "EN" : "አማ"}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only">{t.nav.home}</span>
    </button>
  );
}
