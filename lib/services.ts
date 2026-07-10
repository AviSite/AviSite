import type { Testimonial, Faq } from "./types";

export interface ServiceProject {
  location: string;
  title: string;
  tags: [string, string];
  /** When set, the hub card links to /<hub>/projects/<slug> (a case-study page). */
  slug?: string;
  /** Main/cover photo for the hub card thumbnail (first photo of the project folder). */
  image?: string;
}

export interface BuildRow {
  title: string;
  body: string;
  badge?: string;
  /** Dedicated SEO sub-service page; when set the build row links here. */
  href?: string;
}

export interface ServiceData {
  slug: string;
  activeNav: "outdoor" | "exteriors";

  // SEO
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  breadcrumbName: string;
  serviceType: string;
  serviceDescription: string;

  // hero
  breadcrumbLabel: string;
  serviceEyebrow: string;
  heroTitle: string;
  heroSubhead: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroBadges: [string, string, string];
  heroPhotoLabel: string;
  /** Background photo for the hero box. Falls back to the striped placeholder when unset. */
  heroImage?: string;
  heroStat: { num: string; numLabel: string; sub: string; subLabel: string };

  // projects
  projectsEyebrow: string;
  projectsTitle: string;
  projectsIntro: string;
  galleryCtaText: string;
  projects: ServiceProject[];

  // why
  whyEyebrow: string;
  whyTitle: string;
  whyNote: string;
  whyCards: { title: string; body: string }[];

  // what we build / install
  buildEyebrow: string;
  buildTitle: string;
  buildIntro: string;
  buildRows: BuildRow[];

  // process
  processTitle: string;
  processSteps: { title: string; body: string }[];

  // stats
  stats: { value: string; label: string }[];

  // reviews
  reviewsBadge: string;
  reviewsTitle: string;
  reviewsSubhead: string;
  testimonials: Testimonial[];

  // faq
  faqEyebrow: string;
  faqIntroPrefix: string;
  faqs: Faq[];

  // estimate form
  formTitle: string;
  formSubhead: string;
  formSelectLabel: string;
  formSelectOptions: string[];
  formTextareaPlaceholder: string;
}

export const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=Levittown+PA+19054&t=&z=11&ie=UTF8&iwloc=&output=embed";

// Custom "My Maps" service-area map (marked towns across the Delaware Valley),
// used on the landing-page service-area section.
export const SERVICE_AREA_MAP_EMBED_SRC =
  "https://www.google.com/maps/d/embed?mid=1gJ4lsEkIcxy9OCRiU9Ot1aXFkWsgsqM&ehbc=2E312F&ll=40.075,-74.829&z=10";

// Same map zoomed out one notch (z=9) for the narrow mobile frame — at z=10 the
// phone column only shows a small slice, so mobile gets its own embed src.
export const SERVICE_AREA_MAP_EMBED_SRC_MOBILE =
  "https://www.google.com/maps/d/embed?mid=1gJ4lsEkIcxy9OCRiU9Ot1aXFkWsgsqM&ehbc=2E312F&ll=40.075,-74.948&z=9";

const COMMON_PROJECT_INTRO =
  "Each project below gets its own page with photos, materials and the full story — tap any to read it.";

export const decks: ServiceData = {
  slug: "decks",
  activeNav: "outdoor",
  seoTitle:
    "Decks, Fencing & Outdoor Living in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Composite and hardwood decks, pergolas, railings, deck lighting — plus wood, vinyl, aluminum and chain-link fencing and gates — built by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "deck builder Levittown PA, composite deck Bucks County, Trex deck contractor, pergola builder Philadelphia, custom deck South Jersey, fence contractor Levittown PA, vinyl fence Bucks County, wood privacy fence, aluminum fence",
  canonical: "https://aviexteriors.com/decks",
  ogTitle: "Decks, Fencing & Outdoor Living | AVI Exteriors LLC",
  ogDescription:
    "Custom composite & hardwood decks, plus wood, vinyl and aluminum fencing — built for the way you live outside. Free estimates across Lower Bucks & South Jersey.",
  breadcrumbName: "Decks & Outdoor Living",
  serviceType: "Decks, Fencing & Outdoor Living",
  serviceDescription:
    "Composite and hardwood decks, multi-level builds, pergolas, railings, deck lighting and deck repair, plus wood, vinyl, aluminum and chain-link fencing and custom gates.",

  breadcrumbLabel: "Decks & Outdoor Living",
  serviceEyebrow: "Service 01 — Decks",
  heroTitle: "Custom decks built for the way you live outside.",
  heroSubhead:
    "Composite and hardwood decks — plus wood, vinyl and aluminum fencing — designed, permitted and built by our own crews across Bucks County and South Jersey.",
  heroCtaPrimary: "Get a Free Deck Estimate",
  heroCtaSecondary: "Call (802) 321-3332",
  heroBadges: ["Licensed & Insured", "Quality Workmanship", "Permits Handled"],
  heroPhotoLabel: "finished deck — hero photo",
  heroImage: "/deck/deck hero.webp",
  heroStat: { num: "300+", numLabel: "decks built", sub: "25-yr", subLabel: "composite warranties" },

  projectsEyebrow: "Recent deck projects",
  projectsTitle: "Decks we've built across Bucks County & South Jersey.",
  projectsIntro: COMMON_PROJECT_INTRO,
  galleryCtaText: "Picture your backyard like one of these?",
  projects: [
    { location: "Levittown, PA", title: "Gray Composite Deck & Vinyl Rail", tags: ["Composite", "Vinyl rail"], slug: "trex-composite-deck-pergola", image: "/deck/1 deck/1.webp" },
    { location: "Yardley, PA", title: "Composite Platform Deck & Steps", tags: ["Composite", "Wrap steps"], slug: "two-tier-backyard-deck", image: "/deck/2 deck/1.webp" },
    { location: "Newtown, PA", title: "Cedar Deck Build & Seal", tags: ["Cedar", "Stain & seal"], slug: "cedar-deck-cafe-lighting", image: "/deck/5 deck/1.webp" },
    { location: "Langhorne, PA", title: "Ipe Hardwood Deck & Glass Rail", tags: ["Hardwood", "Glass rail"], slug: "poolside-deck-resurface", image: "/deck/4 deck/1.webp" },
    { location: "Bristol, PA", title: "Covered Porch & Open Deck", tags: ["Covered", "Pavilion"], slug: "covered-porch-deck-combo", image: "/deck/3 deck/2.webp" },
    { location: "Doylestown, PA", title: "Front Porch & Staircase Restore", tags: ["Porch", "Restoration"], slug: "wraparound-hillside-deck", image: "/deck/6 deck/4.webp" },
  ],

  whyEyebrow: "Why AVI for your deck",
  whyTitle: "Built by our own crew, done right.",
  whyNote:
    "Every deck we build is designed, permitted and installed by the same in-house team — no middlemen, no guesswork.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your deck is the crew that builds it." },
    { title: "Quality workmanship", body: "Careful, code-correct building by our own crews, on top of manufacturer material warranties up to 25 years." },
    { title: "Permits handled", body: "We pull township permits and schedule inspections so your build stays fully code-compliant." },
    { title: "Premium materials", body: "Trex, TimberTech and kiln-dried hardwoods only — sourced to last decades, not seasons." },
  ],

  buildEyebrow: "What we build",
  buildTitle: "Decks, fencing & outdoor living, done right.",
  buildIntro:
    "From a simple platform to a multi-level outdoor living space, or a clean new fence line — pick a starting point or tell us what you have in mind.",
  buildRows: [
    { title: "Composite Decking", href: "/decks/composite-decking", badge: "Most requested", body: "Trex Transcend & TimberTech AZEK — capped composite boards that resist fading, staining and PA freeze-thaw without ever needing sealing or painting. 25-year fade and stain warranty standard." },
    { title: "Custom Deck Building", href: "/decks/custom-deck-building", body: "Custom decks designed around your property, yard and how you live outside — we handle the design, township permits and inspections, then build in pressure-treated lumber, cedar, Trex, TimberTech or AZEK with our own crew." },
    { title: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration", body: "Full structural inspection, joist and beam repair, rot removal, board replacement and refinishing — we fix what's failing and seal what's exposed to bring aging Bucks County decks back to code, often a smart alternative to a full rebuild." },
    { title: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing", body: "Power washing, sanding and professional-grade stain and sealant — penetrating oil stains and film-forming finishes rated for Pennsylvania's freeze-thaw cycles to keep your deck protected and looking new for years." },
    { title: "Deck Railing Installation", href: "/decks/deck-railing-installation", body: "Every type of deck railing — aluminum balusters, stainless cable and frameless glass — measured and built on-site to current height and load code for safe, clean lines around your deck." },
    { title: "Pergolas & Covered Decks", href: "/decks/pergolas-covered-decks", body: "Cedar, aluminum and louvered-roof shade structures engineered for the Pennsylvania climate — with optional retractable canopies, ceiling fans and café lighting to extend your outdoor season from spring through fall." },
    { title: "Fencing & Gates", href: "/decks/fencing-gates", body: "Wood, vinyl, aluminum and chain-link fencing plus custom swing and slide gates — posts set plumb in concrete, gates hung to swing true. Privacy, security and curb appeal, installed by the same in-house crew that builds your deck." },
  ],

  processTitle: "From idea to your first cookout.",
  processSteps: [
    { title: "Free consultation", body: "We visit, measure and talk through how you'll use the space." },
    { title: "Design & fixed quote", body: "A clear design and an itemized, no-surprises price." },
    { title: "Permits & prep", body: "We handle township permits and prep the site before the build." },
    { title: "Build by our crew", body: "Most decks go up in days, kept clean and tidy as we work." },
    { title: "Final walkthrough", body: "We walk the finished deck together and make sure it meets your expectations." },
  ],

  stats: [
    { value: "300+", label: "Decks built" },
    { value: "25-yr", label: "Material warranties" },
    { value: "4.9★", label: "Homeowner rating" },
    { value: "100%", label: "In-house crews" },
  ],

  reviewsBadge: "4.9-Star Deck Reviews",
  reviewsTitle: "Trusted by homeowners across Bucks County.",
  reviewsSubhead:
    "Homeowners across Lower Bucks and South Jersey trust AVI with their decks — hear it from them.",
  testimonials: [
    { name: "Dana & Mike R.", tag: "Trex Composite Deck · Levittown, PA", initials: "D", content: "Our composite deck turned out better than we pictured. The crew showed up on time every single day, kept us posted on progress, and cleaned up so well you'd never know they were here. We use it constantly now." },
    { name: "Dave & Carol P.", tag: "Two-Tier Deck · Yardley, PA", initials: "D", content: "They handled the permits, the design and a tricky sloped yard without any hassle. The two-tier deck is hands down the best thing we've done to the house — worth every penny." },
    { name: "Steven K.", tag: "Cedar Deck · Newtown, PA", initials: "S", content: "Fair quote, no upsells, and the cedar work is gorgeous. They built it clean and sealed it so the grain really pops — looks better than the day it went in. Highly recommend." },
    { name: "Rob & Lisa M.", tag: "Deck & Aluminum Railings · Langhorne, PA", initials: "R", content: "The new deck and black aluminum railings look like they belong on a magazine cover. Solid underfoot, zero squeaks, and they matched the trim color perfectly. Couldn't be happier." },
    { name: "Priya N.", tag: "Composite Deck Rebuild · Bensalem, PA", initials: "P", content: "They tore out a rotted old deck and rebuilt it in low-maintenance composite in under a week. Clean job site every day and a thorough final walkthrough. Exactly what was quoted." },
  ],

  faqEyebrow: "Deck FAQ",
  faqIntroPrefix: "Still unsure about something?",
  faqs: [
    { q: "Composite or wood — which is better for our climate?", a: "Composite handles Pennsylvania freeze-thaw cycles with almost no upkeep, while hardwoods give classic warmth but need periodic sealing. We'll walk you through the trade-offs for your budget and how you'll use the deck." },
    { q: "How much does a new deck cost?", a: "It depends on size, materials and features like railings or lighting. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does a deck build take?", a: "Most standard decks are built in a few days once permits are approved. Larger multi-level or covered builds take longer — we give you a firm schedule before we start." },
    { q: "Do you handle permits and inspections?", a: "Yes. We pull the township permits, schedule inspections and make sure everything is built to code — it's all included in your project." },
    { q: "What coverage do you offer?", a: "We stand behind our workmanship with careful, code-correct building, and composite materials carry manufacturer warranties up to 25 years against fading and staining." },
  ],

  formTitle: "Get your free deck estimate.",
  formSubhead: "Tell us a little about your project and we'll schedule a no-pressure on-site visit.",
  formSelectLabel: "Project type",
  formSelectOptions: [
    "New composite deck",
    "Custom deck build",
    "Deck repair / restoration",
    "Deck staining & sealing",
    "Deck railing installation",
    "Pergola / covered deck",
    "Fencing & gates",
    "Not sure yet",
  ],
  formTextareaPlaceholder: "Approx. size, materials you're considering, timeline…",
};

export const siding: ServiceData = {
  slug: "siding",
  activeNav: "exteriors",
  seoTitle: "Siding & Exteriors in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Vinyl, insulated and James Hardie fiber-cement siding installed clean and square by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, quality workmanship. Free siding estimates.",
  seoKeywords:
    "siding contractor Levittown PA, vinyl siding Bucks County, James Hardie installer, insulated siding Philadelphia, fiber cement siding South Jersey",
  canonical: "https://aviexteriors.com/siding",
  ogTitle: "Siding & Exteriors | AVI Exteriors LLC",
  ogDescription:
    "Siding that lifts curb appeal and cuts energy bills. Free siding estimates across Lower Bucks & South Jersey.",
  breadcrumbName: "Siding & Exteriors",
  serviceType: "Siding & Exteriors",
  serviceDescription:
    "Vinyl, insulated and James Hardie fiber-cement siding, trim, soffit, fascia, seamless gutters and siding repair.",

  breadcrumbLabel: "Siding & Exteriors",
  serviceEyebrow: "Service 02 — Siding",
  heroTitle: "Siding that lifts curb appeal and cuts energy bills.",
  heroSubhead:
    "Vinyl, insulated and fiber-cement siding installed clean and square by our own crews — fresh curb appeal and lower energy bills across Bucks County and South Jersey.",
  heroCtaPrimary: "Get a Free Siding Estimate",
  heroCtaSecondary: "Call (802) 321-3332",
  heroBadges: ["Licensed & Insured", "Quality Workmanship", "Permits Handled"],
  heroPhotoLabel: "new siding — hero photo",
  heroImage: "/siding/siding hero.webp",
  heroStat: { num: "700+", numLabel: "homes sided", sub: "30-yr", subLabel: "siding warranties" },

  projectsEyebrow: "Recent siding projects",
  projectsTitle: "Homes we've re-sided across Bucks County & South Jersey.",
  projectsIntro:
    "Each project below gets its own page with before/after photos, materials and the full story — tap any to read it.",
  galleryCtaText: "Want this kind of curb appeal on your home?",
  projects: [
    { location: "Levittown, PA", title: "Full-Home Vinyl Re-Side", tags: ["Vinyl", "Full home"], slug: "full-home-vinyl-re-side", image: "/siding/1 siding/1.webp" },
    { location: "Yardley, PA", title: "James Hardie Fiber-Cement Refresh", tags: ["Fiber-cement", "James Hardie"], slug: "james-hardie-fiber-cement-refresh", image: "/siding/2 siding/1.webp" },
    { location: "Newtown, PA", title: "Insulated Siding & Trim", tags: ["Insulated", "Trim"], slug: "insulated-siding-trim", image: "/siding/7 siding/1.webp" },
    { location: "Langhorne, PA", title: "Two-Tone Siding & Stone", tags: ["Two-tone", "Stone accent"], slug: "two-tone-siding-stone", image: "/siding/4 siding/1.webp" },
    { location: "Bristol, PA", title: "Siding + Seamless Gutters", tags: ["Vinyl", "Gutters"], slug: "siding-seamless-gutters", image: "/siding/6 siding/1.webp" },
    { location: "Doylestown, PA", title: "Storm-Damage Siding Replacement", tags: ["Repair", "Storm"], slug: "storm-damage-siding-replacement", image: "/siding/10 siding/1.webp" },
  ],

  whyEyebrow: "Why AVI for your siding",
  whyTitle: "Installed clean and square, done right.",
  whyNote:
    "Premium materials, in-house install, zero subcontractors — your home's exterior is in the right hands.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your siding is the crew that installs it." },
    { title: "Quality workmanship", body: "Careful, code-correct installation by our own crews, on top of manufacturer material warranties up to 30 years." },
    { title: "Clean job site", body: "We protect landscaping, manage tear-off and dispose of old siding so your property stays clean." },
    { title: "Premium products", body: "CertainTeed, Mastic and James Hardie products only — engineered to hold color for decades." },
  ],

  buildEyebrow: "What we build",
  buildTitle: "Every kind of siding, installed right.",
  buildIntro:
    "From a single wall to a full-home re-side — pick a starting point or tell us what your home needs.",
  buildRows: [
    { title: "Vinyl Siding", href: "/siding/vinyl-siding", badge: "Most requested", body: "Durable, low-maintenance vinyl panels — double-4 and Dutch lap profiles in dozens of colors, backed by manufacturer warranties. No painting, no rot, and it holds up through PA winters without warping or fading." },
    { title: "Insulated Siding", href: "/siding/insulated-siding", body: "Foam-contoured insulated panels add up to roughly R-4 to exterior walls, reduce outside noise and resist dents — a noticeable comfort and energy upgrade for older Levittown and Bucks County homes." },
    { title: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding", body: "Dense fiber-cement lap and shingle boards — including James Hardie products — that are fire-resistant, impact-tested and color-through for the warmth of wood without the rot, repainting or pest damage." },
    { title: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim", body: "Custom-bent aluminum fascia capping, ventilated vinyl soffit panels and matching J-channel — factory colors that hold for decades and protect your eaves from moisture, rot and pest intrusion." },
    { title: "Seamless Gutters", href: "/siding/seamless-gutters", body: "Seamless K-style aluminum gutters formed on-site with matching downspouts and proper slope — fewer seams, fewer leaks, with optional guards to keep them flowing through every season." },
    { title: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement", body: "Panel-by-panel matching and replacement after storm, impact or moisture damage — color-matched to existing siding or used as the starting point for a full-home update across Bucks County and South Jersey." },
  ],

  processTitle: "From tired exterior to fresh curb appeal.",
  processSteps: [
    { title: "Free consultation", body: "We measure, review color options and assess the existing walls." },
    { title: "Design & fixed quote", body: "Color and profile choices with an itemized, no-surprises price." },
    { title: "Permits & prep", body: "We protect landscaping and remove the old siding cleanly." },
    { title: "Build by our crew", body: "Most homes are re-sided in a few days, kept tidy as we work." },
    { title: "Final walkthrough", body: "We walk the finished exterior together and make sure it meets your expectations." },
  ],

  stats: [
    { value: "700+", label: "Homes sided" },
    { value: "30-yr", label: "Siding warranties" },
    { value: "4.9★", label: "Homeowner rating" },
    { value: "100%", label: "In-house crews" },
  ],

  reviewsBadge: "4.9-Star Siding Reviews",
  reviewsTitle: "Trusted by homeowners across the Delaware Valley.",
  reviewsSubhead:
    "Homeowners across Lower Bucks and South Jersey trust AVI with their siding — hear it from them.",
  testimonials: [
    { name: "Anthony D.", tag: "Hardie Siding · Cherry Hill, NJ", initials: "A", content: "New James Hardie siding completely transformed the look of the house, and our heating bill noticeably dropped over the winter. Honest, upfront pricing with no pressure and no surprise change orders." },
    { name: "Megan R.", tag: "Insulated Siding · Levittown, PA", initials: "M", content: "Our house looks brand new. The insulated siding noticeably cut our winter heating bills and the crew left the yard spotless every single day — couldn't ask for more." },
    { name: "Steven K.", tag: "Full Re-Side · Newtown, PA", initials: "S", content: "Fair quote, no upsells, and they finished a complete re-side in three days. Neighbors keep stopping to ask who did the work — highly recommend AVI without hesitation." },
    { name: "Greg & Susan T.", tag: "Vinyl Siding & Trim · Bristol, PA", initials: "G", content: "New vinyl siding, soffit and fascia all in one clean job. The color match on the trim is perfect and the wrap on the windows looks factory-done. Three days, start to finish, no surprises." },
    { name: "Carlos M.", tag: "Siding Repair & Gutters · Bensalem, PA", initials: "C", content: "Storm tore off a whole section of siding and they had it matched and back up within the week. Also replaced our seamless gutters while they were here. Fair price and zero runaround." },
  ],

  faqEyebrow: "Siding FAQ",
  faqIntroPrefix: "Still unsure about something?",
  faqs: [
    { q: "Vinyl, insulated or fiber-cement — which should I choose?", a: "Vinyl is the most affordable and low-maintenance, insulated adds energy savings and dent resistance, and fiber-cement gives the most premium, durable look. We'll match the right product to your home and budget." },
    { q: "How much does new siding cost?", a: "It depends on home size, material choice and any repairs to the walls beneath. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does a siding job take?", a: "Most homes are re-sided in a few days depending on size and trim detail. We give you a firm schedule before we start." },
    { q: "Will new siding lower my energy bills?", a: "Insulated siding adds a continuous layer of insulation that reduces drafts and can noticeably lower heating and cooling costs, especially on older homes." },
    { q: "What coverage do you offer?", a: "We stand behind our workmanship with careful, code-correct installation, and siding materials carry manufacturer warranties up to 30 years against fading and defects." },
  ],

  formTitle: "Get your free siding estimate.",
  formSubhead: "Tell us a little about your home and we'll schedule a no-pressure on-site visit.",
  formSelectLabel: "Project type",
  formSelectOptions: [
    "Full-home re-side",
    "Vinyl siding",
    "Insulated siding",
    "Fiber-cement (James Hardie)",
    "Trim / soffit / fascia",
    "Siding repair",
  ],
  formTextareaPlaceholder: "Home size, current siding, colors you like, timeline…",
};

export const windows: ServiceData = {
  slug: "windows",
  activeNav: "exteriors",
  seoTitle: "Windows & Doors in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Energy-efficient vinyl windows and insulated entry doors installed by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, quality workmanship.",
  seoKeywords:
    "window replacement Levittown PA, entry door installer Bucks County, vinyl windows Philadelphia, Energy Star windows South Jersey",
  canonical: "https://aviexteriors.com/windows",
  ogTitle: "Windows & Doors | AVI Exteriors LLC",
  ogDescription:
    "Energy-smart windows and doors that cut drafts, lower bills and add value. Free estimates across Lower Bucks & South Jersey.",
  breadcrumbName: "Windows & Doors",
  serviceType: "Windows & Doors",
  serviceDescription:
    "Vinyl replacement windows, entry doors, storm doors, sliding patio doors and bay windows.",

  breadcrumbLabel: "Windows & Doors",
  serviceEyebrow: "Service 03 — Windows & Doors",
  heroTitle: "New windows and doors that cut drafts, lower bills and last decades.",
  heroSubhead:
    "Energy-efficient vinyl windows and insulated entry doors installed by our own crews across Levittown, Bucks County and South Jersey — properly flashed, sealed and finished.",
  heroCtaPrimary: "Get a Free Window Estimate",
  heroCtaSecondary: "Call (802) 321-3332",
  heroBadges: ["Energy Efficient", "Quality Workmanship", "Clean Install"],
  heroPhotoLabel: "window install — hero photo",
  heroImage: "/windows/windows hero.webp",
  heroStat: { num: "1,200+", numLabel: "windows installed", sub: "Low-E", subLabel: "glass options" },

  projectsEyebrow: "Recent projects",
  projectsTitle: "Windows & doors we've installed across Bucks County & South Jersey.",
  projectsIntro: COMMON_PROJECT_INTRO,
  galleryCtaText: "Ready for windows & doors like these?",
  projects: [
    { location: "Levittown, PA", title: "Full-Home Window Replacement", tags: ["Vinyl", "Double-hung"], slug: "full-home-window-replacement", image: "/windows/1 window/1.webp" },
    { location: "Yardley, PA", title: "Bay Window & Casement Install", tags: ["Bay", "Casement"], slug: "bay-window-casement-install", image: "/windows/2 window/1.webp" },
    { location: "Newtown, PA", title: "Steel Entry Door & Sidelights", tags: ["Entry door", "Steel"], slug: "steel-entry-door-sidelights", image: "/windows/3 window/1.webp" },
    { location: "Langhorne, PA", title: "Sliding Patio Door Replacement", tags: ["Sliding", "Patio"], slug: "sliding-patio-door-replacement", image: "/windows/8 windows/1.webp" },
    { location: "Bristol, PA", title: "Casement Windows Renovation", tags: ["Casement", "Energy Star"], slug: "casement-windows-renovation", image: "/windows/5 window/1.webp" },
    { location: "Doylestown, PA", title: "Storm Door Addition", tags: ["Storm door", "Screen"], slug: "storm-door-addition", image: "/windows/6 window/1.webp" },
  ],

  whyEyebrow: "Why AVI for your windows",
  whyTitle: "Properly flashed, sealed and finished right.",
  whyNote:
    "Every window and door we install is measured, flashed and finished by the same in-house team — no subcontractors.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your windows is the crew that installs them." },
    { title: "Quality workmanship", body: "Careful, code-correct installation by our own crews, with manufacturer coverage on frames and glass." },
    { title: "Energy efficient", body: "Low-E insulated glass packages that reduce heat transfer and help lower heating and cooling costs through every PA season." },
    { title: "Clean install", body: "We protect floors, furniture and trim — every install is done with drop cloths in and clean on exit." },
  ],

  buildEyebrow: "What we install",
  buildTitle: "Every window and door type, done right.",
  buildIntro:
    "From a single replacement to a whole-home overhaul — pick a starting point or tell us what you need.",
  buildRows: [
    { title: "Replacement Windows", href: "/windows/replacement-windows", badge: "Most requested", body: "Energy-efficient vinyl windows in every common style — double-hung with tilt-in sashes, crank-out casements and awnings, and smooth-gliding sliders — with Low-E glass packages that block UV while keeping rooms bright." },
    { title: "Bay & Bow Windows", href: "/windows/bay-bow-windows", body: "Projecting bay and bow windows that add architectural interest and expand the feel of a room — framed, insulated, roofed and trimmed to match your existing exterior profile exactly." },
    { title: "Entry Doors", href: "/windows/entry-doors", body: "Steel, fiberglass and composite entry doors with multipoint locking, foam-core insulation and matching sidelights or transoms — installed level, plumb and sealed against PA weather." },
    { title: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors", body: "Sliding and French patio doors with Low-E glass, multipoint locking and smooth-rolling hardware — properly sized, flashed and sealed to stop the air and water infiltration common in older patio door frames." },
    { title: "Storm Doors", href: "/windows/storm-doors", body: "Full-view and ventilating storm doors in aluminum and steel — a fast, affordable upgrade that adds a layer of insulation and weather protection to any existing entry door." },
  ],

  processTitle: "From drafty old windows to warm, quiet rooms.",
  processSteps: [
    { title: "Free consultation", body: "We assess existing windows and doors, discuss styles and energy goals." },
    { title: "Fixed quote", body: "An itemized price with product specs — no surprises when the order arrives." },
    { title: "Precise measurements", body: "We measure every opening to the fraction so windows arrive ready to fit." },
    { title: "Clean install", body: "Drop cloths in, old windows out, new ones shimmed, flashed and caulked — same day." },
    { title: "Final walkthrough", body: "We demo operation, check every seal and make sure the install meets your expectations." },
  ],

  stats: [
    { value: "1,200+", label: "Windows installed" },
    { value: "Low-E", label: "Glass options" },
    { value: "4.9★", label: "Homeowner rating" },
    { value: "100%", label: "In-house crews" },
  ],

  reviewsBadge: "4.9-Star Window Reviews",
  reviewsTitle: "Trusted by homeowners across the Delaware Valley.",
  reviewsSubhead:
    "Homeowners across Lower Bucks and South Jersey trust AVI with their windows and doors — hear it from them.",
  testimonials: [
    { name: "Tom & Karen W.", tag: "Full-Home Windows · Levittown, PA", initials: "T", content: "AVI replaced every window in our house in one day. The difference in noise and drafts is night and day — we can actually sleep through garbage truck mornings now. Clean, professional, zero mess." },
    { name: "Denise F.", tag: "Entry Door & Sidelights · Yardley, PA", initials: "D", content: "Beautiful new steel entry door with sidelights. It completely changed the front of the house. The crew was here by 8am and done by noon — perfectly plumb, perfectly sealed. Highly recommend." },
    { name: "Mark G.", tag: "Sliding Patio Door · Newtown, PA", initials: "M", content: "Our old patio door leaked air something terrible every winter. New sliding door from AVI — installed right, sealed tight. First winter in years we haven't felt a draft in the family room." },
    { name: "Helen P.", tag: "Bay Window · Langhorne, PA", initials: "H", content: "The new bay window in the living room is stunning and the seat they framed underneath is now my favorite spot in the house. Tidy, precise work and they hauled away every scrap of the old frame." },
    { name: "Jerry & Anne L.", tag: "Windows & Storm Doors · Bristol, PA", initials: "J", content: "Replaced eight windows and two storm doors over two days. Everything opens and locks like butter, and the house is noticeably quieter and warmer. Straightforward pricing, no pressure at all." },
  ],

  faqEyebrow: "Windows & Doors FAQ",
  faqIntroPrefix: "Still unsure?",
  faqs: [
    { q: "Single, double or triple pane — which do I need?", a: "Double-pane is the standard for most PA homes — a great balance of energy efficiency and cost. Triple-pane is worth it for rooms facing prevailing winds or north-facing walls where heat loss is highest." },
    { q: "How much does window replacement cost?", a: "It depends on window count, style and glass package. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does window installation take?", a: "Most full-home replacements are done in one to two days. Individual windows or doors often finish in a single morning with no disruption to your schedule." },
    { q: "Will new windows lower my energy bills?", a: "Yes — energy-efficient windows with Low-E insulated glass reduce heat transfer significantly. Most homeowners in Lower Bucks County see a noticeable reduction in heating and cooling costs within the first winter." },
    { q: "What coverage comes with new windows?", a: "We stand behind our workmanship with careful, code-correct installation. Windows also carry manufacturer coverage on frames and glass packages — we'll walk you through the specifics before you sign." },
  ],

  formTitle: "Get your free window & door estimate.",
  formSubhead: "Tell us a little about your project and we'll schedule a no-pressure on-site visit.",
  formSelectLabel: "Project type",
  formSelectOptions: [
    "Full-home window replacement",
    "Individual window(s)",
    "Bay, bow or picture window",
    "Entry door replacement",
    "Storm door addition",
    "Sliding / patio door",
    "Not sure yet",
  ],
  formTextareaPlaceholder: "Number of windows, current issues (drafts, fogging), timeline…",
};

export const allServices: Record<string, ServiceData> = {
  decks,
  siding,
  windows,
};
