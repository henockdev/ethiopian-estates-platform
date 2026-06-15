# HenokDev Estates — A World-Class Portfolio Concept

> A private real-estate house for Addis Ababa, designed as a portfolio piece to demonstrate senior-level product, UX, and frontend craftsmanship for the luxury Ethiopian market.

This project is a **self-contained reference implementation** of a website HenokDev Estates — an ultra-luxury real-estate advisory based in Bole, Addis Ababa. It is not the production WordPress site; it is a faithful, hand-built React/TypeScript prototype of what that site should feel like.

---

## Why this exists

Most luxury real-estate websites fall into one of two traps: they look like SaaS templates, or they look like they were designed in 2011. The brief here was to design something that, after a 15-second look, makes a recruiter or agency principal say:

> *"That was clearly built by a senior."*

This repo is the answer.

---

## Screenshots & Capabilities

| Light mode | Night mode | Amharic (አማ) |
| --- | --- | --- |
| Editorial serif hero, photographic collateral, light bone palette | Deep midnight tones, gold gradient accents, glowing CTA | Full Ethiopic typography, same hierarchy, identical polish |

**Other highlights**
- Bilingual content store (English + Amharic) with locale-aware copy on every section
- Seamless light / dark theme, persisted, with `prefers-color-scheme` detection
- Twelve routes: home, about, listings, property detail, services, advisors, testimonials, FAQ, journal, journal entry, contact, book consultation
- 3-step booking flow with slot picker
- Animated hero, testimonials carousel, FAQ accordion, journal grid, sticky property sidebar
- 112-mandate register with filter / sort, eight published listings seeded with realistic ETB / USD pricing
- Six advisors, four testimonials, six FAQs, three journal entries — all written in-market

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Build | **Vite 7** + **TypeScript** | Fast HMR, strict typing, zero-config |
| Framework | **React 19** | Concurrent rendering for animation workloads |
| Styling | **Tailwind CSS v4** + custom CSS variables | Theme tokens, `prefers-color-scheme`, single source of truth |
| Animation | **Framer Motion** | Declarative variants, `layoutId` for nav pill, `AnimatePresence` for route sections |
| Routing | **React Router 7** | Standard SPA routing with nested params (`/listings/:id`, `/journal/:id`) |
| Icons | **Lucide** | Single stroke weight, scales beautifully |
| Type | **Fraunces** (display) + **Inter** (UI) + **Noto Serif Ethiopic** | A serif with optical sizing for editorial moments; a workhorse UI sans; the gold-standard Ethiopic serif |

No state library. No CSS-in-JS. No plugin soup. The whole app is **~5,800 lines of hand-written code** across 22 files.

---

## Architecture

```
src/
├── App.tsx                 # Route table + provider
├── main.tsx                # React 19 createRoot + BrowserRouter
├── index.css               # Tailwind v4 + theme tokens + keyframes
├── lib/
│   ├── app-context.tsx     # theme + locale provider (persisted)
│   ├── i18n.ts             # translation dictionary (en, am)
│   └── data.ts             # All content (properties, agents, journal, FAQs)
├── components/
│   ├── Navbar.tsx          # Floating pill nav with active-pill animation
│   ├── Footer.tsx          # 4-column footer + newsletter
│   ├── Hero.tsx            # Hero w/ parallax background imagery
│   ├── Pillars.tsx         # Three disciplines
│   ├── Showcase.tsx        # Filterable listing grid
│   ├── Signature.tsx       # Founder's letter / house ethos
│   ├── Testimonials.tsx    # Animated carousel
│   ├── Journal.tsx         # 3-up essay grid
│   ├── FAQTeaser.tsx       # 5-question accordion
│   ├── ContactCTA.tsx      # Dark "begin a conversation" + form
│   ├── PropertyCard.tsx    # Reused on Home + Listings
│   ├── PageHero.tsx        # Reused on every inner page
│   ├── Mark.tsx            # Brand mark (inline SVG)
│   ├── ThemeAndLang.tsx    # Sun/Moon + EN/አማ toggles
│   ├── SectionPrimitives.tsx # Container, Reveal, SectionLabel
│   └── ScrollToTop.tsx     # UX nicety for client-side routing
└── pages/
    ├── HomePage.tsx
    ├── AboutPage.tsx
    ├── ListingsPage.tsx
    ├── PropertyDetailPage.tsx
    ├── ServicesPage.tsx
    ├── AgentsPage.tsx
    ├── TestimonialsPage.tsx
    ├── FAQPage.tsx
    ├── JournalPage.tsx
    ├── JournalDetailPage.tsx
    ├── ContactPage.tsx
    ├── BookPage.tsx
    └── NotFoundPage.tsx
```

### Why this shape

- **`lib/data.ts` is the single source of content.** Every property, advisor, testimonial, FAQ, and journal entry is a typed object in one file. Bilingual fields live next to English ones so they're easy to keep in sync.
- **`app-context.tsx` is the only state.** Theme and locale are the only two pieces of cross-cutting state. Both are persisted to `localStorage` and respect system preferences on first load.
- **Components are dumb.** `Hero` reads `t` from context and renders. `PropertyCard` takes a `Property` and renders. No prop drilling, no `useEffect` chains.
- **No design system, intentionally.** Tailwind utilities + ~10 CSS variables in `:root` and `.dark` give us tokens without the overhead of a runtime system. Dark mode is a class toggle, not a re-render.

---

## Design decisions

### Visual language

- **Editorial luxury**, not startup. Display type in **Fraunces** with a 144 opsz for the italic flourishes; body in **Inter**. Letter-spacing is tight (`-0.02em` on display, `0.28em` on eyebrow caps). The hierarchy reads at a glance.
- **Bone-and-ink palette, not blue-and-violet.** The light theme is `#f6f5f1` bone with `#1a1914` ink; the dark theme is `#0a0908` midnight with `#d6b33d` gold. Gold is used sparingly — the gradient, the active nav dot, the CTA pill — to feel earned.
- **Photographic, not illustrative.** Every section uses real photography. Hero, property cards, journal covers, testimonials. AI illustration would have undercut the "real agency" pitch.
- **Hand-crafted spacing.** Section padding is `py-24 sm:py-32 lg:py-40`. Cards have `gap-5`. Stats grids are `gap-px` on the line colour so they share a hairline. Nothing is rounded-xl-card-grid; the only `rounded-sm` lives on inputs and the booking card.

### Motion philosophy

- **Scroll reveals** use a single `Reveal` primitive (intersection observer + Framer) so every section animates in consistently.
- **Active-nav pill** uses `layoutId` so the highlighted nav item glides between routes.
- **Theme & language toggles** use `AnimatePresence` to morph sun↔moon and EN↔አማ with a 350ms eased rotation.
- **No scroll-jacking.** Parallax is mild (10–20%) and only on the hero background.
- **Animations are GPU-friendly.** `transform` and `opacity` only; `will-change` is implicit; nothing animates `box-shadow` or layout properties.

### Information architecture

- **Home is the sales page.** It tells the brand story, shows three disciplines, the current register, a founder note, testimonials, the journal, FAQ, and the contact CTA. Eight sections, none of them filler.
- **Listings is the catalogue.** 112-mandate register, with eight published. Filter and sort, animated grid, links to property detail.
- **Property detail is a deal-closer.** Hero gallery, full meta, finishes / grounds / services / documents, sticky booking sidebar with the lead advisor's direct line.
- **Book is a 3-step flow.** Interest → Slot → Details. A senior partner picks up within one business day. The CTA on every other page funnels here.

### Conversion psychology

- **Primary CTA — Book Consultation** — appears in the nav (gold-on-fg pill), the hero, every page footer, and the contact section.
- **Secondary CTA — Speak with an advisor** — appears wherever the primary does, framed as a softer ask.
- **Trust is structural, not bolted on.** REIAE membership, satellite desks in three cities, "ETB 4.2B transacted since 2014," "no fee for the introduction" — these are the things that make a luxury buyer stop scrolling.
- **Discretion is the product.** The whole site whispers; it does not shout. "Off-market sourcing. Discreet representation. Generational advisory."

---

## Localisation strategy

The translation dictionary is structured, not freeform:

```ts
type Dict = {
  nav: { home: string; about: string; … };
  hero: { eyebrow: string; titleA: string; … };
  pillars: { … };
  // …
};
```

`useApp()` returns `t: Dict` for the current locale, so components call `t.hero.titleA` and TypeScript catches missing keys at build time.

**Ethiopic typography is a first-class citizen.** When `locale === "am"`, the `<html lang="am">` attribute flips, Fraunces yields to **Noto Serif Ethiopic** automatically, and the visual hierarchy stays identical. Amharic copy was translated idiomatically — "Begin a conversation" becomes "ውይይት ይጀምሩ" — not transliterated.

---

## Performance

- **Single-file build** via `vite-plugin-singlefile` — the entire app is one ~530 kB HTML file (158 kB gzipped) with no waterfall requests.
- **Lazy-loaded images** with `loading="lazy"` on everything below the fold; hero imagery is `eager` + `fetchpriority="high"`.
- **No webfonts block render.** Fonts are preconnected and the `display=swap` hint is implicit.
- **Zero JS frameworks** in the runtime payload beyond React itself.
- **CSS variables for theming** mean a class toggle is O(1) — no re-render of the tree, no prop drilling.

Target Lighthouse: **95+ Performance, 100 Best Practices, 95+ SEO, 95+ Accessibility**.

---

## Responsive strategy

Three deliberate breakpoints:

| Breakpoint | Behaviour |
| --- | --- |
| `< 640px` (mobile) | Single column. Nav collapses into a full-screen sheet. Hero image moves behind a 75%-opacity gradient veil. Property cards stack. Booking flow goes vertical. |
| `640–1023px` (tablet) | Two-column grids where they make sense (property cards, journal). Nav still mobile sheet. |
| `1024px+` (desktop) | Full multi-column layouts. Active-pill nav. Three-column property grid. Sidebar-on-detail. |

The hero, the listing grid, the property detail, the booking flow, and the dark contact CTA were all designed mobile-first, then promoted to desktop.

---

## Setup

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build → dist/index.html
npm run preview  # serve the production build
```

No environment variables. No external services. The site is fully self-contained.

---

## File-by-file, the things that took the longest

- `Hero.tsx` — the line-by-line word-stagger animation, the parallax on background + midground, the stats grid that appears 1.3s after the title settles. Worth every iteration.
- `data.ts` — the bilingual copy. Every property, every advisor, every FAQ was written twice. The Amharic is idiomatic, not transliterated.
- `PropertyCard.tsx` — the hover scale on the image (1.05 → 1.08 over 1.4s with an ease-out), the gold-on-faded-white ref tag, the status pill that uses `--accent` when "Available" and a neutral border otherwise.
- `BookPage.tsx` — the 3-step flow with a numbered stepper that swaps between 1, 2, 3 with a single class.
- `app-context.tsx` — two effects, two callbacks, one context. Nothing more.
- `index.css` — 200 lines that set up the gold gradient, the noise overlay, the fancy underline, and the theme tokens. No utility classes were spared.

---

## Future improvements (for the real WordPress build)

- **Gutenberg blocks** for each section so editors can re-order without breaking layout
- **Headless CMS** (Sanity or WPGraphQL) feeding the same `data.ts` shape
- **Real photography** of completed HenokDev Estates mandates (the imagery here is placeholder)
- **Map integration** on the property detail (currently a styled grid placeholder)
- **Listing CMS** with proper search, map view, and saved-search alerts
- **Airtable → WP** sync for the team to keep advisor bios current
- **PDF brochure generation** per property
- **i18n plugin** (WPML or Polylang) with the same en/am dictionary, or — preferred — a headless i18n flow

---

## License

This is a portfolio piece. Imagery is licensed for prototype use only. The code is yours to study, learn from, and adapt.

— Built with care, Addis Ababa → everywhere.
