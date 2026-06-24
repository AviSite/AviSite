# Handoff: AVI Exteriors — Marketing Website

## Overview
A 5-page marketing site for **AVI Exteriors LLC**, a local exterior-remodeling contractor
(decks, fencing, siding, windows & doors) serving Lower Bucks County PA & South Jersey.
Pages: a **Landing/Home** page + four **service hub** pages (Decks, Fencing, Siding, Windows & Doors).
Goal of the site: build trust and drive **free-estimate** form submissions / phone calls.

## About the Design Files
The files in `design/` are **design references created in HTML** — high-fidelity prototypes
showing the intended look, layout, and behavior. **They are NOT production code to ship directly.**

They are authored in a proprietary "Design Component" format (`*.dc.html`) that runs on a custom
client runtime (`support.js`) using custom tags like `<sc-for>`, `{{ }}` interpolation holes, a
`renderVals()` logic class, and `style-hover` / `style-focus` pseudo-attributes. **Do not port the
runtime.** Your task is to **recreate these designs pixel-for-pixel in the target codebase's own
environment** (e.g. React/Next.js, Vue/Nuxt, Astro, plain HTML, etc.) using its established
patterns. If no codebase exists yet, **Next.js + Tailwind (or CSS Modules)** is a good default for a
marketing site like this.

### How to read the `.dc.html` files
- Markup lives between `<x-dc>` … `</x-dc>`. Ignore the `<!DOCTYPE>`, `<head>`, and `support.js`.
- Styling is **100% inline `style="…"`** — every value you need (colors, spacing, font sizes) is
  right there in the markup. Copy them verbatim for 1:1 fidelity.
- `<sc-for list="{{ items }}" as="t">…</sc-for>` is a **loop** → becomes `items.map(t => …)`.
- `{{ t.name }}` is a **data binding** → the data comes from the `renderVals()` method in the
  `<script type="text/x-dc">` block at the bottom of each file.
- `style-hover="…"` / `style-focus="…"` → convert to CSS `:hover` / `:focus` rules.
- `<helmet>…</helmet>` holds `<head>` content: Google Fonts links, SEO meta, and the JSON-LD
  `schema.org` block. Reuse the SEO/schema, but see the **Content** warning below.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, and interactions are all decided.
Recreate the UI pixel-perfectly. Exact tokens are listed in **Design Tokens** below.

## Tech / Framework Recommendation
- **Framework:** Next.js (App Router) or Astro — both ideal for a fast, SEO-friendly static
  marketing site.
- **Styling:** Tailwind CSS (map the tokens below into `theme.extend`) or CSS Modules. Because the
  source uses inline styles, Tailwind utility classes translate almost 1:1.
- **Routing:** one route per page — `/` (Landing), `/decks`, `/fencing`, `/siding`, `/windows`.
  The in-page links in the design use filenames (`Decks.dc.html` etc.); remap them to these routes.
  Anchor links (`#about`, `#services`, `#process`, `#projects`, `#reviews`, `#service-area`,
  `#faq`, `#estimate`) only exist on the Landing page — from sub-pages they should point to
  `/#estimate` etc.
- **Forms:** the design forms are **non-functional** (no submit handler/backend). Wire them to a
  real endpoint (e.g. a Next.js route handler + email service / CRM), add client validation, and
  add success/error states.
- **Shared components:** Navbar and Footer are duplicated across all 5 pages — extract them into
  reusable components. Reviews carousel and FAQ accordion repeat too (see Interactions).

## Pages / Views

### 1. Landing / Home (`AVI Exteriors Landing.dc.html`)
Top-to-bottom sections:
1. **Sticky navbar** (66px tall, white). Left: logo. Center: nav links (Home, Outdoor Living▾,
   Exteriors▾, About, Contact) — two dropdowns: "Outdoor Living" → Decks / Fencing; "Exteriors" →
   Siding / Windows & Doors. Right: phone link + dark "Free Estimate" button.
2. **Hero** — full-width rounded (16px) dark card, min-height 620px, photo placeholder + left-to-right
   dark scrim for legibility. Top row: location eyebrow + "Free estimates" orange pill. Content:
   88px condensed headline, subhead, two CTAs ("Get a Free Estimate" orange, "View Our Work"
   outline). Floating white rating card bottom-right (4.9 ★, "5+ years").
3. **Why AVI** (`#about`) — 2-col: dark anchor card (heading + license badge + CTA) | 2×2 grid of
   4 benefit cards (Licensed & Insured, Workmanship Warranty, Trusted Brand Materials, Honest Pricing).
4. **Services** (`#services`) — "Four services. One standard." Two clusters ("Outdoor Living",
   "Exteriors"), each a 2-up card grid. Each card: photo placeholder w/ numbered badge, title,
   description, 3 checkmark bullets, "Explore … →" link.
5. **Process** (`#process`) — dark section, grid background. 4 numbered steps with connector lines
   (Free Estimate → Design & Permits → Installation → Walkthrough & Warranty; step 4 highlighted).
6. **Stats** — dark band, 4 stats (5+ years, 1,200+ projects, 4.9★ rating, 12 towns).
7. **Projects** (`#projects`) — "Recent work." Bento grid (1 large + 5 small) of project photo
   placeholders with caption overlays. "View full gallery →" link (gallery page doesn't exist yet).
8. **Reviews** (`#reviews`) — 2-col: heading + dot-nav | auto-rotating testimonial cards (3 reviews).
9. **Service area** (`#service-area`) — 2-col: copy + dark HQ card + town pills | embedded-map
   placeholder.
10. **FAQ** (`#faq`) — 2-col: heading + call CTA | accordion of 5 questions.
11. **Estimate form** (`#estimate`) — 2-col card: dark info panel | form (name, phone, email,
    address, service-needed chips, project details, submit).
12. **Footer** — dark, 4 columns (brand+contact, Services, Service area, Company) + legal bar.

### 2–5. Service Hub pages (`Decks`, `Fencing`, `Siding`, `Windows.dc.html`)
Same navbar + footer. Each has a breadcrumb hero, service-specific content sections, the shared
**Reviews** carousel, **FAQ** accordion, an estimate **`<form>`**, then footer. Background is
`#f1f3f6` (vs white on Landing). Read each file for its specific copy and section layout — the
component vocabulary (cards, eyebrows, dark panels, orange accents) is identical to the Landing page.

## Interactions & Behavior
- **Nav dropdowns:** show on `:hover` — panel fades/slides in (opacity + translateY 8px→0, .18s),
  white panel, 3px orange top border, items highlight orange on hover. (See `.nav-drop` CSS in the
  `<helmet><style>` block.)
- **Reviews carousel:** auto-advances every **6000ms** (`setInterval`), wraps around. Active card:
  `opacity:1, translateX(0) scale(1)`; inactive: `opacity:0, translateX(56px) scale(0.94)`,
  transition `.55s ease`. Dot nav below: active dot is a 42px-wide orange pill, others 10px gray;
  clicking a dot jumps to that review and (you may choose to) reset the timer.
- **FAQ accordion:** click toggles open/closed; **one open at a time** (clicking the open one closes
  it). Open card flips to dark (`#15233a`) bg with white text; "+" icon rotates 45° to "×" on
  orange; body expands via `grid-template-rows: 0fr → 1fr` transition `.38s cubic-bezier(.4,0,.2,1)`.
  Default: first item (index 0) open.
- **Service-needed chips (estimate form):** single-select; selected chip is orange bg/white text,
  others off-white. Options: **Decks, Fencing, Siding, Windows & Doors**. Default: Decks.
- **Text reveal (`.ph` class):** a hover swap animation defined in CSS (translateY) — used for some
  links if present.
- **Buttons:** primary orange `#EE6C12` → hover `#d85f0a`. Inputs: border `#d2d7df` →
  focus border `#15497E`, bg `#f8f9fc` → `#fff`.

## State Management
Per page (all local UI state, no global store needed):
- `active` (int) — index of currently shown testimonial (carousel).
- `openFaq` (int) — index of open FAQ item, `-1` for none. Default 0.
- `service` (string) — selected estimate-form service chip. Default "Decks".
- Carousel timer (interval) — start on mount, clear on unmount.
Real data fetching is only needed once you wire up **form submission** (POST to your endpoint).

## Design Tokens

### Colors
| Token | Hex | Use |
|---|---|---|
| Navy (primary dark) | `#15233a` | dark sections, headings, footer, primary button |
| Navy step | `#1c3052` / `#1b2d47` | process step circles, hero stripe |
| Orange (accent) | `#EE6C12` | CTAs, highlights, accents; hover `#d85f0a` |
| Blue (secondary) | `#15497E` | secondary buttons, focus borders, cluster labels |
| Body text | `#5a6473` | paragraph text on light |
| Muted on dark | `#9fb0c4` | paragraph text on navy |
| Light on dark | `#c5d2e2` / `#cfd8e3` / `#dce6f2` | hero subhead, testimonial text |
| Footer text | `#aab4c2`; muted `#74859a` / `#8ea0b4` | footer links/legal |
| Card off-white | `#f8f9fc` | service cards, inputs |
| Page bg (subpages) | `#f1f3f6`; outer wrap `#e5e8ee` | section backgrounds |
| Borders | `#e0e4ea`, `#dadee6`, `#d2d7df` | card/input borders |
| White | `#ffffff` | landing bg, cards |
| Selection | bg `#EE6C12`, text `#fff` | `::selection` |

### Typography (Google Fonts)
- **Barlow** (400/500/600/700) — body copy, labels, footer.
- **Barlow Condensed** (500/600/700) — all headings, buttons, uppercase nav/eyebrows.
- **Space Grotesk** (400/500/600) — monospace-style eyebrow labels, license numbers, placeholder tags.
- **Plus Jakarta Sans** is loaded in the font link but is effectively unused — you can drop it.
- Scale (px): H1 hero **88** / section H2 **44–52** / card H3 **24–28** / body **15–22** /
  eyebrow/label **13–15** (letter-spacing 0.08–0.18em, uppercase). Hero line-height ~0.92.

### Radius
`16px` (hero, form card) · `12–14px` (cards, testimonial) · `10px` · `8px` (inputs, benefit cards)
· `6px` · `4–3px` (buttons, badges) · `100px` (pills, dots, avatars).

### Shadows
- Hero rating card: `0 24px 50px rgba(0,0,0,0.4)`
- Nav dropdown: `0 16px 36px rgba(21,35,58,0.16)`
- Testimonial card: `0 18px 44px rgba(21,35,58,0.22)`
- Estimate form card: `0 30px 70px -40px rgba(21,35,58,0.5)`
- Open FAQ card: `0 18px 44px -22px rgba(21,35,58,0.55)`

### Decorative patterns
- **Dot/grid texture on dark panels:** two layered `linear-gradient` 1px lines at
  `rgba(125,150,190,0.06)`, `background-size:42–46px`.
- **Photo placeholders:** `repeating-linear-gradient(135deg, …)` diagonal stripes with a monospace
  caption (e.g. "deck photo"). **Replace all of these with real images.**
- **Left accent rule on dark panels:** 5px-wide `#EE6C12` bar on the left edge.

## Assets
- `design/logo.png` — dark logo (for light backgrounds; navbar).
- `design/logo-light.png` — light logo (for the dark footer).
- **All photography is placeholder** (striped gradients labeled "deck photo", "fence photo",
  "siding photo", "windows & doors photo", "finished exterior / hero photo", project gallery,
  sub-page heroes). **Supply real photos.**
- **Map is a placeholder** ("embedded map") — embed a real Google Map of the service area.
- Icons used are plain text/unicode (✓, ★, ▾, +) — swap for an icon set (Lucide, etc.) if desired.

## ⚠️ Content — replace before launch (all current data is FAKE)
- Phone `(215) 555-0142` is a reserved fake "555" number. Email `aviexteriorsllc@gmail.com`, address
  (Levittown, PA 19054), and license `#PA-148820` are placeholders.
- All stats are invented: 4.9★ / 90+ reviews, 1,200+ projects, 5+ years, 12 & 25 towns, ~30mi.
- The three testimonials (Dana & Mike R., Karen S., Anthony D.) are fictional **and are also baked
  into the JSON-LD `schema.org` markup** (`AggregateRating` + `Review`) in `<helmet>`. Shipping fake
  reviews in structured data is an SEO/trust risk — replace with real reviews or remove them from
  the schema. Keep the rest of the schema (business info, services, FAQ) once the real data is in.

## Files
All under `design/`:
- `AVI Exteriors Landing.dc.html` — Home page (most complete; reference for shared components).
- `Decks.dc.html`, `Fencing.dc.html`, `Siding.dc.html`, `Windows.dc.html` — service hub pages.
- `logo.png`, `logo-light.png` — brand logos.
- `support.js` — the design-runtime (reference only; **do not port**).

## Suggested build order for Claude Code
1. Scaffold the framework + design tokens (Tailwind theme from the table above; load the 3 fonts).
2. Build shared **Navbar** + **Footer** components.
3. Build the **Landing** page section by section, copying inline styles → classes 1:1.
4. Build the 4 service hub pages reusing the shared components.
5. Extract repeated widgets: **ReviewsCarousel**, **FaqAccordion**, **EstimateForm**.
6. Wire the form to a real backend + validation; add real images, map, and content.
