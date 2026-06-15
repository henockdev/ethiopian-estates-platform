import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Bed, Bath, Maximize2 } from "lucide-react";
import type { Property } from "../lib/data";
import { useApp } from "../lib/app-context";
import { formatETB, formatUSD } from "../utils/cn";

export function PropertyCard({
  property,
  index = 0,
  size = "default",
}: {
  property: Property;
  index?: number;
  size?: "default" | "feature" | "tall";
}) {
  const { t, locale } = useApp();
  const isFeature = size === "feature";
  const isTall = size === "tall";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      className={`group relative ${isFeature ? "md:col-span-2" : ""}`}
    >
      <Link to={`/listings/${property.id}`} className="block">
        <div
          className={`relative overflow-hidden ${
            isFeature ? "aspect-[16/10]" : isTall ? "aspect-[3/4]" : "aspect-[4/5]"
          }`}
        >
          <motion.img
            src={property.hero}
            alt={property.title}
            className="h-full w-full object-cover"
            loading="lazy"
            initial={{ scale: 1.05 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--bg-elev) 10%, transparent) 0%, transparent 30%, color-mix(in srgb, black 70%, transparent) 100%)",
            }}
          />

          {/* Top status row */}
          <div className="absolute left-0 right-0 top-0 flex items-start justify-between p-4 sm:p-5">
            <div className="flex flex-col gap-1.5">
              <span
                className="rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur"
                style={{
                  borderColor: "color-mix(in srgb, white 30%, transparent)",
                  color: "white",
                  background: "color-mix(in srgb, black 25%, transparent)",
                }}
              >
                {property.ref}
              </span>
              {property.status && (
                <span
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] backdrop-blur"
                  style={{
                    borderColor: property.status === "Available" ? "var(--accent)" : "color-mix(in srgb, white 30%, transparent)",
                    color: "white",
                    background: property.status === "Available"
                      ? "color-mix(in srgb, var(--accent) 60%, transparent)"
                      : "color-mix(in srgb, black 25%, transparent)",
                  }}
                >
                  {property.status}
                </span>
              )}
            </div>
            <span
              className="grid h-9 w-9 translate-y-1 place-items-center rounded-full border opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              style={{
                borderColor: "color-mix(in srgb, white 50%, transparent)",
                color: "white",
                background: "color-mix(in srgb, black 30%, transparent)",
              }}
            >
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </span>
          </div>

          {/* Bottom content */}
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-6">
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/70">
              {locale === "am" ? property.locationAm : property.location}
            </p>
            <h3
              className={`mt-2 font-display font-light tracking-tight ${
                isFeature ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
            >
              {locale === "am" ? property.titleAm : property.title}
            </h3>
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/60">
                  {t.showcase.per}
                </p>
                <p className="mt-0.5 font-display text-lg sm:text-xl">
                  {formatETB(property.priceETB)}
                  <span className="ml-2 text-xs text-white/50">
                    {formatUSD(property.priceUSD)}
                  </span>
                </p>
              </div>
              <div className="hidden items-center gap-3 text-[11px] text-white/80 sm:flex">
                {property.beds > 0 && (
                  <span className="flex items-center gap-1.5">
                    <Bed size={11} strokeWidth={1.5} /> {property.beds}
                  </span>
                )}
                {property.baths > 0 && (
                  <span className="flex items-center gap-1.5">
                    <Bath size={11} strokeWidth={1.5} /> {property.baths}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Maximize2 size={11} strokeWidth={1.5} /> {property.area}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
