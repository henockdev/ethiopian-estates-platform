import { motion } from "framer-motion";

const items = [
  "Bole",
  "CMC",
  "Sarbet",
  "Kazanchis",
  "Ayat",
  "Old Airport",
  "Gerji",
  "Entoto Ridge",
  "Bole Arabsa",
  "Megenagna",
  "Mexico",
  "Piassa",
];

export function Marquee() {
  return (
    <section
      className="overflow-hidden border-y py-7"
      style={{
        borderColor: "var(--line-soft)",
        background: "var(--bg-soft)",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="flex shrink-0 items-center gap-12 whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((city, i) => (
          <div key={i} className="flex items-center gap-12">
            <span
              className="font-display text-2xl font-light tracking-tight sm:text-3xl"
              style={{ color: "var(--fg)" }}
            >
              {city}
            </span>
            <span
              className="inline-block h-1 w-1 rounded-full"
              style={{ background: "var(--accent)" }}
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
