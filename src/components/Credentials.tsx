import { motion } from "framer-motion";

const credentials = [
  "Member · REIAE",
  "Licensed · Min. of Urban Development",
  "Featured · Architectural Digest Africa",
  "Speaker · African Real Estate Summit",
  "Partner · Knight Frank (cross-border)",
  "Member · Addis Ababa Chamber",
];

export function Credentials() {
  return (
    <section
      className="border-y py-10"
      style={{ borderColor: "var(--line-soft)", background: "var(--bg)" }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-8 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-6">
        {credentials.map((c, i) => (
          <motion.div
            key={c}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="flex items-center gap-3"
          >
            <span
              className="grid h-7 w-7 place-items-center rounded-full text-[10px] font-mono"
              style={{ background: "var(--bg-soft)", color: "var(--accent)" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className="text-[11.5px] font-medium uppercase tracking-[0.18em]"
              style={{ color: "var(--fg-soft)" }}
            >
              {c}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
