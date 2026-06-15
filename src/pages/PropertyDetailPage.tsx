import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { Bed, Bath, Maximize2, MapPin, Calendar, ArrowUpRight, Check, Phone, Mail } from "lucide-react";
import { properties } from "../lib/data";
import { useApp } from "../lib/app-context";
import { Container } from "../components/SectionPrimitives";
import { formatETB, formatUSD } from "../utils/cn";

export function PropertyDetailPage() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const { locale } = useApp();
  const [activeImg, setActiveImg] = useState(0);

  if (!property) return <Navigate to="/listings" replace />;

  const gallery = [property.hero, ...property.gallery];

  return (
    <article className="pt-24">
      {/* Hero gallery */}
      <section className="relative">
        <Container>
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:grid-rows-2">
            <motion.div
              key={activeImg}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[16/10] overflow-hidden lg:col-span-8 lg:row-span-2"
            >
              <img
                src={gallery[activeImg]}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            </motion.div>
            {gallery.slice(1, 3).map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i + 1)}
                className="relative aspect-[16/10] overflow-hidden lg:col-span-4"
              >
                <img
                  src={g}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(180deg, transparent 60%, color-mix(in srgb, var(--bg) 60%, transparent) 100%)",
                }} />
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Title + meta */}
      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
                {property.ref}
                <span className="h-px w-6" style={{ background: "var(--line)" }} />
                {property.status ?? "Available"}
              </div>
              <h1 className="mt-6 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.02em]">
                {locale === "am" ? property.titleAm : property.title}
              </h1>
              <p className="mt-4 flex items-center gap-2 text-[14px]" style={{ color: "var(--fg-soft)" }}>
                <MapPin size={14} strokeWidth={1.5} style={{ color: "var(--accent)" }} />
                {locale === "am" ? property.locationAm : property.location}, Addis Ababa
              </p>

              <div className="mt-10 flex flex-wrap items-end gap-8 border-y py-6" style={{ borderColor: "var(--line-soft)" }}>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.28em]" style={{ color: "var(--fg-muted)" }}>Asking</p>
                  <p className="mt-1 font-display text-3xl font-light tracking-tight sm:text-4xl">
                    {formatETB(property.priceETB)}
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "var(--fg-soft)" }}>{formatUSD(property.priceUSD)}</p>
                </div>
                {property.beds > 0 && (
                  <>
                    <Divider />
                    <Stat icon={<Bed size={16} strokeWidth={1.5} />} label="Bedrooms" value={String(property.beds)} />
                    <Divider />
                    <Stat icon={<Bath size={16} strokeWidth={1.5} />} label="Bathrooms" value={String(property.baths)} />
                  </>
                )}
                <Divider />
                <Stat icon={<Maximize2 size={16} strokeWidth={1.5} />} label="Interior" value={`${property.area} sqm`} />
                {property.beds > 0 && (
                  <>
                    <Divider />
                    <Stat icon={<Calendar size={16} strokeWidth={1.5} />} label="Year built" value="2022" />
                  </>
                )}
              </div>

              <div className="mt-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
                  The brief
                </p>
                <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.8]" style={{ color: "var(--fg-soft)" }}>
                  {locale === "am" ? property.descriptionAm : property.description}
                </p>
              </div>

              <div className="mt-14 grid grid-cols-1 gap-px sm:grid-cols-2" style={{ background: "var(--line-soft)" }}>
                {[
                  { title: "Finishes", items: ["Hand-trowelled lime walls", "Calacatta marble kitchen", "Reclaimed walnut flooring", "Bespoke lighting by Studio Fuse"] },
                  { title: "Grounds", items: ["22-metre heated pool", "Mature olive & cypress gardens", "Staff quarters (3 rooms)", "Generator & 12kW solar"] },
                  { title: "Services", items: ["Private gatehouse", "On-call butler service", "Smart home, Lutron", "Vetted security partner"] },
                  { title: "Documents", items: ["Full title, registry of deeds", "Architectural as-builts", "Tax clearance 2025", "Heritage consent (if applicable)"] },
                ].map((sec) => (
                  <div key={sec.title} className="p-7" style={{ background: "var(--bg)" }}>
                    <p className="font-mono text-[10px] tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                      {sec.title}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {sec.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-[14px]" style={{ color: "var(--fg-soft)" }}>
                          <Check size={12} strokeWidth={2} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-32 space-y-6">
                <div
                  className="rounded-sm border p-6"
                  style={{ borderColor: "var(--line)", background: "var(--bg-elev)" }}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
                    The Private Desk
                  </p>
                  <p className="mt-3 font-display text-2xl font-light leading-snug tracking-tight">
                    Request a viewing of {property.ref}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                    A senior advisor will confirm the visit within four working hours. All viewings are private.
                  </p>
                  <div className="mt-6 space-y-3">
                    <Link
                      to="/book"
                      className="group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[13px] font-medium tracking-tight"
                      style={{ background: "var(--fg)", color: "var(--bg-elev)" }}
                    >
                      Book a viewing
                      <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <a
                      href="tel:+251115550114"
                      className="flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3.5 text-[13px] font-medium tracking-tight"
                      style={{ borderColor: "var(--line)", color: "var(--fg)" }}
                    >
                      <Phone size={13} strokeWidth={1.5} /> Call the desk
                    </a>
                  </div>
                </div>

                <div
                  className="rounded-sm border p-6"
                  style={{ borderColor: "var(--line-soft)", background: "var(--bg)" }}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
                    Lead advisor
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div
                      className="grid h-12 w-12 place-items-center rounded-full text-sm font-medium"
                      style={{ background: "var(--bg-soft)", color: "var(--fg)" }}
                    >
                      SK
                    </div>
                    <div>
                      <p className="font-display text-base">Selamawit Kassa</p>
                      <p className="text-[12px]" style={{ color: "var(--fg-soft)" }}>Partner, Bole & Old Airport</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-2.5 text-[12.5px]">
                    <a href="tel:+251115550114" className="flex items-center gap-2.5 fancy-underline" style={{ color: "var(--fg-soft)" }}>
                      <Phone size={11} strokeWidth={1.5} /> +251 11 555 0114
                    </a>
                    <a href="mailto:selamawit@henokdev.et" className="flex items-center gap-2.5 fancy-underline" style={{ color: "var(--fg-soft)" }}>
                      <Mail size={11} strokeWidth={1.5} /> selamawit@henokdev.et
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Map placeholder — premium styled */}
      <section className="py-16" style={{ background: "var(--bg-soft)" }}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "var(--fg-muted)" }}>
                Location
              </p>
              <h2 className="mt-4 font-display text-3xl font-light tracking-tight">
                {locale === "am" ? property.locationAm : property.location}
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed" style={{ color: "var(--fg-soft)" }}>
                A private lane, 14 minutes from Bole International Airport and 8 minutes from the African Union headquarters. Walking distance to two international schools, four embassies, and the Bole Medhaniyalem shopping district.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div
                className="relative aspect-[16/9] overflow-hidden border"
                style={{ borderColor: "var(--line)", background: "var(--bg-elev)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "repeating-linear-gradient(0deg, color-mix(in srgb, var(--fg) 4%, transparent) 0px, color-mix(in srgb, var(--fg) 4%, transparent) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, color-mix(in srgb, var(--fg) 4%, transparent) 0px, color-mix(in srgb, var(--fg) 4%, transparent) 1px, transparent 1px, transparent 32px)",
                  }}
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <div
                    className="relative grid h-10 w-10 place-items-center rounded-full"
                    style={{ background: "var(--accent)" }}
                  >
                    <MapPin size={16} strokeWidth={1.5} style={{ color: "var(--bg)" }} />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.2em]" style={{ color: "var(--fg-muted)" }}>
                  <span>9.0054° N · 38.7636° E</span>
                  <span>Approximate · for indication only</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}

function Divider() {
  return <span className="hidden h-12 w-px sm:block" style={{ background: "var(--line-soft)" }} />;
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.28em]" style={{ color: "var(--fg-muted)" }}>
        {icon} {label}
      </div>
      <p className="mt-2 font-display text-2xl font-light tracking-tight">{value}</p>
    </div>
  );
}
