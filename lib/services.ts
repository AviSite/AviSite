import type { Testimonial, Faq } from "./types";

export interface ServiceProject {
  location: string;
  title: string;
  tags: [string, string];
}

export interface BuildRow {
  title: string;
  body: string;
  badge?: string;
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
  heroStat: { num: string; numLabel: string; sub: string; subLabel: string };

  // projects
  projectsEyebrow: string;
  projectsTitle: string;
  projectsIntro: string;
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

const COMMON_PROJECT_INTRO =
  "Each project below gets its own page with photos, materials and the full story — tap any to read it.";

export const decks: ServiceData = {
  slug: "decks",
  activeNav: "outdoor",
  seoTitle:
    "Custom Decks & Outdoor Living in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Composite and hardwood decks, pergolas, railings and deck lighting built by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free deck estimates.",
  seoKeywords:
    "deck builder Levittown PA, composite deck Bucks County, Trex deck contractor, pergola builder Philadelphia, custom deck South Jersey",
  canonical: "https://aviexteriors.com/decks",
  ogTitle: "Decks & Outdoor Living | AVI Exteriors LLC",
  ogDescription:
    "Custom composite & hardwood decks built for the way you live outside. Free deck estimates across Lower Bucks & South Jersey.",
  breadcrumbName: "Decks & Outdoor Living",
  serviceType: "Decks & Outdoor Living",
  serviceDescription:
    "Composite and hardwood decks, multi-level builds, pergolas, railings, deck lighting and deck repair.",

  breadcrumbLabel: "Decks & Outdoor Living",
  serviceEyebrow: "Service 01 — Decks",
  heroTitle: "Custom decks built for the way you live outside.",
  heroSubhead:
    "Composite and hardwood decks engineered for Pennsylvania winters and summer cookouts alike — designed, permitted and built by our own crews across Levittown, Bucks County and South Jersey, railings and lighting included.",
  heroCtaPrimary: "Get a Free Deck Estimate",
  heroCtaSecondary: "See Deck Projects",
  heroBadges: ["Licensed & Insured", "Written Warranty", "Permits Handled"],
  heroPhotoLabel: "finished deck — hero photo",
  heroStat: { num: "300+", numLabel: "decks built", sub: "25-yr", subLabel: "composite warranties" },

  projectsEyebrow: "Recent deck projects",
  projectsTitle: "Decks we've built across Bucks County & South Jersey.",
  projectsIntro: COMMON_PROJECT_INTRO,
  projects: [
    { location: "Levittown, PA", title: "Trex Composite Deck & Pergola", tags: ["Composite", "Pergola"] },
    { location: "Yardley, PA", title: "Two-Tier Backyard Deck", tags: ["Multi-level", "Cable rail"] },
    { location: "Newtown, PA", title: "Cedar Deck & Café Lighting", tags: ["Hardwood", "Lighting"] },
    { location: "Langhorne, PA", title: "Poolside Deck Resurface", tags: ["Resurface", "Composite"] },
    { location: "Bristol, PA", title: "Covered Porch & Deck Combo", tags: ["Pavilion", "Composite"] },
    { location: "Doylestown, PA", title: "Wraparound Hillside Deck", tags: ["Multi-level", "Custom"] },
  ],

  whyEyebrow: "Why AVI for your deck",
  whyTitle: "Built by our crew, backed in writing.",
  whyNote:
    "Every deck we build is designed, permitted and installed by the same in-house team — no middlemen, no guesswork.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your deck is the crew that builds it." },
    { title: "Written warranty", body: "Workmanship guaranteed in writing, on top of manufacturer material warranties up to 25 years." },
    { title: "Permits handled", body: "We pull township permits and schedule inspections so your build stays fully code-compliant." },
    { title: "Premium materials", body: "Trex, TimberTech and kiln-dried hardwoods only — sourced to last decades, not seasons." },
  ],

  buildEyebrow: "What we build",
  buildTitle: "Every kind of deck, done right.",
  buildIntro:
    "From a simple platform to a multi-level outdoor living space — pick a starting point or tell us what you have in mind.",
  buildRows: [
    { title: "Composite Decking", badge: "Most requested", body: "Trex Transcend & TimberTech AZEK — capped composite boards that resist fading, staining and PA freeze-thaw without ever needing sealing or painting. 25-year fade and stain warranty standard." },
    { title: "Hardwood & Exotic Decks", body: "Kiln-dried cedar, Brazilian ipe and mahogany — professionally finished and sealed for decades of natural warmth and grain that composite can't replicate. Ideal for Bucks County homeowners who want lasting character." },
    { title: "Multi-Level & Custom Builds", body: "Tiered decks engineered for sloped and irregular yards — custom framing, built-in benches, planters and curved edges designed from scratch for tricky lots across Lower Bucks and South Jersey." },
    { title: "Railings & Deck Lighting", body: "Aluminum balusters, stainless cable and frameless glass railings plus integrated step, post and under-rail LED lighting — code-compliant and designed for year-round outdoor living after dark." },
    { title: "Pergolas & Pavilions", body: "Freestanding and attached shade structures in cedar, aluminum and vinyl — with optional louvered roofs, ceiling fans and café lighting to extend your outdoor season from early spring through late fall." },
    { title: "Deck Repair & Restoration", body: "Board-by-board assessment, structural joist repair, board replacement, re-staining and composite overlays — we bring aging Bucks County decks back to code and like-new condition without a full rebuild." },
  ],

  processTitle: "From idea to your first cookout.",
  processSteps: [
    { title: "Free consultation", body: "We visit, measure and talk through how you'll use the space." },
    { title: "Design & fixed quote", body: "A clear design and an itemized, no-surprises price." },
    { title: "Permits & prep", body: "We handle township permits and prep the site before the build." },
    { title: "Build by our crew", body: "Most decks go up in days, kept clean and tidy as we work." },
    { title: "Final walkthrough", body: "We walk the finished deck together and hand over your written warranty." },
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
    { name: "Steven K.", tag: "Cedar Deck · Newtown, PA", initials: "S", content: "Fair quote, no upsells, and the cedar work is gorgeous. The café lighting they added makes the whole backyard feel like a different place after dark. Highly recommend." },
  ],

  faqEyebrow: "Deck FAQ",
  faqIntroPrefix: "Still unsure about something?",
  faqs: [
    { q: "Composite or wood — which is better for our climate?", a: "Composite handles Pennsylvania freeze-thaw cycles with almost no upkeep, while hardwoods give classic warmth but need periodic sealing. We'll walk you through the trade-offs for your budget and how you'll use the deck." },
    { q: "How much does a new deck cost?", a: "It depends on size, materials and features like railings or lighting. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does a deck build take?", a: "Most standard decks are built in a few days once permits are approved. Larger multi-level or covered builds take longer — we give you a firm schedule before we start." },
    { q: "Do you handle permits and inspections?", a: "Yes. We pull the township permits, schedule inspections and make sure everything is built to code — it's all included in your project." },
    { q: "What warranty do you offer?", a: "Our workmanship is guaranteed in writing, and composite materials carry manufacturer warranties up to 25 years against fading and staining." },
  ],

  formTitle: "Get your free deck estimate.",
  formSubhead: "Tell us a little about your project and we'll schedule a no-pressure on-site visit.",
  formSelectLabel: "Project type",
  formSelectOptions: [
    "New composite deck",
    "Hardwood deck",
    "Multi-level / custom",
    "Pergola / pavilion",
    "Deck repair / restoration",
    "Not sure yet",
  ],
  formTextareaPlaceholder: "Approx. size, materials you're considering, timeline…",
};

export const fencing: ServiceData = {
  slug: "fencing",
  activeNav: "outdoor",
  seoTitle: "Custom Fencing in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Wood, vinyl, aluminum and chain-link fencing installed by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free fencing estimates.",
  seoKeywords:
    "fence contractor Levittown PA, vinyl fence Bucks County, wood privacy fence, aluminum fence Philadelphia, chain link fence South Jersey",
  canonical: "https://aviexteriors.com/fencing",
  ogTitle: "Fencing | AVI Exteriors LLC",
  ogDescription:
    "Custom wood, vinyl and aluminum fencing for privacy, security and curb appeal. Free fencing estimates across Lower Bucks & South Jersey.",
  breadcrumbName: "Fencing",
  serviceType: "Fencing",
  serviceDescription:
    "Wood, vinyl, aluminum, split rail and chain-link fencing plus custom gates and entry systems.",

  breadcrumbLabel: "Fencing",
  serviceEyebrow: "Service 02 — Fencing",
  heroTitle: "Custom fencing for privacy, security and curb appeal.",
  heroSubhead:
    "Wood, vinyl, aluminum and chain-link fencing installed by our own crews across Levittown, Bucks County and South Jersey — posts set plumb, gates hung right, no subcontractors.",
  heroCtaPrimary: "Get a Free Fence Estimate",
  heroCtaSecondary: "See Fence Projects",
  heroBadges: ["Licensed & Insured", "Written Warranty", "Permits Handled"],
  heroPhotoLabel: "finished fence — hero photo",
  heroStat: { num: "500+", numLabel: "fences installed", sub: "Lifetime", subLabel: "vinyl warranties" },

  projectsEyebrow: "Recent fence projects",
  projectsTitle: "Fences we've installed across Bucks County & South Jersey.",
  projectsIntro: COMMON_PROJECT_INTRO,
  projects: [
    { location: "Levittown, PA", title: "Cedar Privacy Fence & Gate", tags: ["Cedar", "Privacy"] },
    { location: "Yardley, PA", title: "White Vinyl Privacy Fence", tags: ["Vinyl", "White"] },
    { location: "Newtown, PA", title: "Aluminum Ornamental Fence", tags: ["Aluminum", "Ornamental"] },
    { location: "Langhorne, PA", title: "Split Rail & Wire Mesh", tags: ["Split rail", "Wire"] },
    { location: "Bristol, PA", title: "Wood Stockade & Double Gate", tags: ["Wood", "Gates"] },
    { location: "Doylestown, PA", title: "Vinyl Picket & Arbor Gate", tags: ["Vinyl", "Picket"] },
  ],

  whyEyebrow: "Why AVI for your fence",
  whyTitle: "Posts set plumb, gates hung right, backed in writing.",
  whyNote:
    "Every fence we install is measured, dug and built by the same in-house team — no subcontractors, no guesswork.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your fence is the crew that installs it." },
    { title: "Written warranty", body: "Workmanship guaranteed in writing, plus manufacturer warranties up to lifetime on vinyl products." },
    { title: "Permits handled", body: "We pull township permits and assist with HOA submissions so your fence is fully code-compliant." },
    { title: "Quality materials", body: "Premium vinyl, grade-A cedar and powder-coated aluminum — materials built for PA winters and decades of use." },
  ],

  buildEyebrow: "What we build",
  buildTitle: "Every style of fence, installed right.",
  buildIntro:
    "From a simple boundary line to a full privacy fence with custom gates — pick a starting point or tell us what you need.",
  buildRows: [
    { title: "Wood Privacy Fencing", badge: "Most requested", body: "Cedar, pressure-treated and dog-ear privacy boards in 6 ft and 8 ft heights — installed on treated posts set in concrete. Available pre-stained or ready for your own finish." },
    { title: "Vinyl Fencing", body: "Low-maintenance vinyl panels and picket styles in white, tan and gray — no painting, no rotting, no warping. Lifetime color warranties on all major vinyl fence brands we carry." },
    { title: "Aluminum & Ornamental", body: "Powder-coated aluminum spear-top and flat-top panels in black, bronze and green — ideal for pool enclosures and front yards. Rust-proof, paint-free, code-compliant." },
    { title: "Split Rail & Post-and-Rail", body: "Locust and pressure-treated split rail in 2-rail and 3-rail configurations — with optional wire mesh backing for pet containment. A natural, open look ideal for larger lots." },
    { title: "Chain Link", body: "Galvanized and vinyl-coated chain link in residential and commercial gauges — the most durable, lowest-maintenance boundary fence. Black vinyl coating gives a cleaner look for residential yards." },
    { title: "Gates & Entry Systems", body: "Single and double swing gates, cantilever slide gates and driveway arches custom-built to match your fence — properly welded, hinged and latched to swing true for years." },
  ],

  processTitle: "From property line to finished fence.",
  processSteps: [
    { title: "Free consultation", body: "We walk the property, measure and discuss style, height and gate placement." },
    { title: "Fixed quote", body: "An itemized price with no surprises — material, labor and permit included." },
    { title: "Permits & HOA", body: "We pull permits and assist with HOA submissions before we break ground." },
    { title: "Install day", body: "Posts set in concrete, panels hung level, gates adjusted — most installs done in a day." },
    { title: "Final walkthrough", body: "We walk the fence together, test every gate and hand over your written warranty." },
  ],

  stats: [
    { value: "500+", label: "Fences installed" },
    { value: "Lifetime", label: "Vinyl warranties" },
    { value: "4.9★", label: "Homeowner rating" },
    { value: "100%", label: "In-house crews" },
  ],

  reviewsBadge: "4.9-Star Fence Reviews",
  reviewsTitle: "Trusted by homeowners across Bucks County.",
  reviewsSubhead:
    "Homeowners across Lower Bucks and South Jersey trust AVI with their fencing — hear it from them.",
  testimonials: [
    { name: "Brian & Lisa T.", tag: "Cedar Privacy Fence · Levittown, PA", initials: "B", content: "Beautiful cedar privacy fence — posts set perfectly straight and the stain work is flawless. The crew was done in two days and left everything spotless. Our neighbors keep complimenting it." },
    { name: "Rachel M.", tag: "Vinyl Fence · Yardley, PA", initials: "R", content: "We replaced an old chain-link with a white vinyl privacy fence and the transformation is incredible. AVI handled the HOA paperwork and permits — total stress-free experience." },
    { name: "Joe C.", tag: "Aluminum Fence · Newtown, PA", initials: "J", content: "Aluminum ornamental fence around the whole property. Solid install, great look, priced fair. They were professional from the first call to the final walkthrough." },
  ],

  faqEyebrow: "Fence FAQ",
  faqIntroPrefix: "Still unsure?",
  faqs: [
    { q: "What's the best fence material for privacy?", a: "Wood and vinyl are the top choices for privacy — wood offers natural warmth and can be custom-stained, while vinyl needs no maintenance and won't rot or warp. We'll match the right material to your budget and yard." },
    { q: "How much does a fence cost?", a: "It depends on linear footage, material and gate count. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does fence installation take?", a: "Most residential fences are installed in one to two days once permits are approved. We give you a firm schedule before we start." },
    { q: "Do you handle HOA approvals and permits?", a: "Yes — we pull any required permits and can assist with HOA documentation so your new fence is approved and fully code-compliant." },
    { q: "What fence warranty do you offer?", a: "Our workmanship is guaranteed in writing. Vinyl products carry lifetime warranties; wood is treated for rot and insect resistance backed for 15+ years depending on species and finish." },
  ],

  formTitle: "Get your free fence estimate.",
  formSubhead: "Tell us a little about your project and we'll schedule a no-pressure on-site visit.",
  formSelectLabel: "Fence type",
  formSelectOptions: [
    "Wood privacy fence",
    "Vinyl fence",
    "Aluminum ornamental",
    "Split rail / post-and-rail",
    "Chain link",
    "Gates & entry",
    "Not sure yet",
  ],
  formTextareaPlaceholder: "Approx. linear footage, height, number of gates, timeline…",
};

export const siding: ServiceData = {
  slug: "siding",
  activeNav: "exteriors",
  seoTitle: "Siding & Exteriors in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Vinyl, insulated and James Hardie fiber-cement siding installed clean and square by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free siding estimates.",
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
  serviceEyebrow: "Service 03 — Siding",
  heroTitle: "Siding that lifts curb appeal and cuts energy bills.",
  heroSubhead:
    "Vinyl, insulated and fiber-cement siding installed clean and square by our own crews across Levittown, Bucks County, Northeast Philadelphia and South Jersey — fresh curb appeal and lower energy bills, trim and wrap included.",
  heroCtaPrimary: "Get a Free Siding Estimate",
  heroCtaSecondary: "See Siding Projects",
  heroBadges: ["Licensed & Insured", "Written Warranty", "Permits Handled"],
  heroPhotoLabel: "new siding — hero photo",
  heroStat: { num: "700+", numLabel: "homes sided", sub: "30-yr", subLabel: "siding warranties" },

  projectsEyebrow: "Recent siding projects",
  projectsTitle: "Homes we've re-sided across Bucks County & South Jersey.",
  projectsIntro:
    "Each project below gets its own page with before/after photos, materials and the full story — tap any to read it.",
  projects: [
    { location: "Levittown, PA", title: "Full-Home Vinyl Re-Side", tags: ["Vinyl", "Full home"] },
    { location: "Yardley, PA", title: "James Hardie Fiber-Cement Refresh", tags: ["Fiber-cement", "James Hardie"] },
    { location: "Newtown, PA", title: "Insulated Siding & Trim", tags: ["Insulated", "Trim"] },
    { location: "Langhorne, PA", title: "Two-Tone Siding & Stone", tags: ["Two-tone", "Stone accent"] },
    { location: "Bristol, PA", title: "Siding + Seamless Gutters", tags: ["Vinyl", "Gutters"] },
    { location: "Doylestown, PA", title: "Storm-Damage Siding Replacement", tags: ["Repair", "Storm"] },
  ],

  whyEyebrow: "Why AVI for your siding",
  whyTitle: "Installed clean and square, backed in writing.",
  whyNote:
    "Premium materials, in-house install, zero subcontractors — your home's exterior is in the right hands.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your siding is the crew that installs it." },
    { title: "Written warranty", body: "Workmanship guaranteed in writing, on top of manufacturer material warranties up to 30 years." },
    { title: "Clean job site", body: "We protect landscaping, manage tear-off and dispose of old siding so your property stays clean." },
    { title: "Premium products", body: "CertainTeed, Mastic and James Hardie products only — engineered to hold color for decades." },
  ],

  buildEyebrow: "What we build",
  buildTitle: "Every kind of siding, installed right.",
  buildIntro:
    "From a single wall to a full-home re-side — pick a starting point or tell us what your home needs.",
  buildRows: [
    { title: "Vinyl Siding", badge: "Most requested", body: "CertainTeed Monogram and Mastic vinyl panels — double-4 and Dutch lap profiles in 40+ colors, backed by lifetime transferable warranties. Zero maintenance, no painting, holds up through PA winters without warping or fading." },
    { title: "Insulated Siding", body: "Foam-contoured insulated panels add up to R-4 to exterior walls, reduce outside noise and resist dents — Levittown and Bucks County homeowners see a noticeable drop in heating bills every winter." },
    { title: "Fiber-Cement (James Hardie)", body: "HardiePlank and HardieShingle installed by James Hardie-trained crews — fire-resistant, impact-tested and color-through for the warmth of wood without the rot, repainting or pest damage." },
    { title: "Trim, Soffit & Fascia", body: "Custom-bent aluminum fascia capping, ventilated vinyl soffit panels and matching J-channel — factory colors that hold for decades and protect your eaves from moisture, rot and pest intrusion." },
    { title: "Gutters & Wrap", body: "Seamless K-style aluminum gutters formed on-site with matching downspouts and proper slope — paired with aluminum coil wrap around windows and doors for a fully sealed, finished exterior." },
    { title: "Siding Repair & Replacement", body: "Panel-by-panel matching and replacement after storm, impact or moisture damage — color-matched to existing siding or used as the starting point for a full-home update across Bucks County and South Jersey." },
  ],

  processTitle: "From tired exterior to fresh curb appeal.",
  processSteps: [
    { title: "Free consultation", body: "We measure, review color options and assess the existing walls." },
    { title: "Design & fixed quote", body: "Color and profile choices with an itemized, no-surprises price." },
    { title: "Permits & prep", body: "We protect landscaping and remove the old siding cleanly." },
    { title: "Build by our crew", body: "Most homes are re-sided in a few days, kept tidy as we work." },
    { title: "Final walkthrough", body: "We walk the finished exterior together and hand over your written warranty." },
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
  ],

  faqEyebrow: "Siding FAQ",
  faqIntroPrefix: "Still unsure about something?",
  faqs: [
    { q: "Vinyl, insulated or fiber-cement — which should I choose?", a: "Vinyl is the most affordable and low-maintenance, insulated adds energy savings and dent resistance, and fiber-cement gives the most premium, durable look. We'll match the right product to your home and budget." },
    { q: "How much does new siding cost?", a: "It depends on home size, material choice and any repairs to the walls beneath. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does a siding job take?", a: "Most homes are re-sided in a few days depending on size and trim detail. We give you a firm schedule before we start." },
    { q: "Will new siding lower my energy bills?", a: "Insulated siding adds a continuous layer of insulation that reduces drafts and can noticeably lower heating and cooling costs, especially on older homes." },
    { q: "What warranty do you offer?", a: "Our workmanship is guaranteed in writing, and siding materials carry manufacturer warranties up to 30 years against fading and defects." },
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
    "Energy-efficient vinyl windows and insulated entry doors installed by our own crews across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty.",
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
  serviceEyebrow: "Service 04 — Windows & Doors",
  heroTitle: "New windows and doors that cut drafts, lower bills and last decades.",
  heroSubhead:
    "Energy-efficient vinyl windows and insulated entry doors installed by our own crews across Levittown, Bucks County and South Jersey — properly flashed, sealed and warrantied.",
  heroCtaPrimary: "Get a Free Window Estimate",
  heroCtaSecondary: "See Projects",
  heroBadges: ["Energy Star Certified", "Written Warranty", "Clean Install"],
  heroPhotoLabel: "window install — hero photo",
  heroStat: { num: "1,200+", numLabel: "windows installed", sub: "Energy", subLabel: "Star certified" },

  projectsEyebrow: "Recent projects",
  projectsTitle: "Windows & doors we've installed across Bucks County & South Jersey.",
  projectsIntro: COMMON_PROJECT_INTRO,
  projects: [
    { location: "Levittown, PA", title: "Full-Home Window Replacement", tags: ["Vinyl", "Double-hung"] },
    { location: "Yardley, PA", title: "Bay Window & Casement Install", tags: ["Bay", "Casement"] },
    { location: "Newtown, PA", title: "Steel Entry Door & Sidelights", tags: ["Entry door", "Steel"] },
    { location: "Langhorne, PA", title: "Sliding Patio Door Replacement", tags: ["Sliding", "Patio"] },
    { location: "Bristol, PA", title: "Casement Windows Renovation", tags: ["Casement", "Energy Star"] },
    { location: "Doylestown, PA", title: "Storm Door Addition", tags: ["Storm door", "Screen"] },
  ],

  whyEyebrow: "Why AVI for your windows",
  whyTitle: "Properly flashed, sealed and backed in writing.",
  whyNote:
    "Every window and door we install is measured, flashed and finished by the same in-house team — no subcontractors.",
  whyCards: [
    { title: "In-house crews", body: "No subcontractor guesswork. The crew that quotes your windows is the crew that installs them." },
    { title: "Written warranty", body: "Workmanship guaranteed in writing, plus manufacturer warranties up to lifetime on frames and glass." },
    { title: "Energy Star certified", body: "All windows carry Energy Star certification — independently verified to reduce heating and cooling costs." },
    { title: "Clean install", body: "We protect floors, furniture and trim — every install is done with drop cloths in and clean on exit." },
  ],

  buildEyebrow: "What we install",
  buildTitle: "Every window and door type, done right.",
  buildIntro:
    "From a single replacement to a whole-home overhaul — pick a starting point or tell us what you need.",
  buildRows: [
    { title: "Double-Hung Windows", badge: "Most requested", body: "Vinyl double-hung replacement windows with tilt-in sashes for easy cleaning — Energy Star certified, triple-weather-stripped and available in Low-E glass packages that block UV while maintaining light." },
    { title: "Casement & Awning", body: "Crank-out casement and top-hinged awning windows that seal tighter than double-hungs — ideal for areas needing maximum ventilation or over kitchen sinks and counters where reach is limited." },
    { title: "Bay, Bow & Picture", body: "Projecting bay and bow windows that add architectural interest and expand the feel of a room — framed, insulated and trimmed to match your existing exterior profile exactly." },
    { title: "Entry Doors & Sidelights", body: "Steel, fiberglass and wood composite entry doors with multipoint locking, foam-core insulation and matching sidelights or transoms — installed level, plumb and sealed against PA weather." },
    { title: "Storm & Screen Doors", body: "Full-view and ventilating storm doors in aluminum and steel — a fast, affordable upgrade that adds a layer of insulation and weather protection to any existing entry door." },
    { title: "Sliding & Patio Doors", body: "Vinyl and aluminum sliding patio doors with Low-E glass, multi-point locking and smooth-rolling hardware — properly sized, flashed and sealed to prevent the air and water infiltration common in older patio door frames." },
  ],

  processTitle: "From drafty old windows to warm, quiet rooms.",
  processSteps: [
    { title: "Free consultation", body: "We assess existing windows and doors, discuss styles and energy goals." },
    { title: "Fixed quote", body: "An itemized price with product specs — no surprises when the order arrives." },
    { title: "Precise measurements", body: "We measure every opening to the fraction so windows arrive ready to fit." },
    { title: "Clean install", body: "Drop cloths in, old windows out, new ones shimmed, flashed and caulked — same day." },
    { title: "Final walkthrough", body: "We demo operation, check every seal and hand over your written warranty." },
  ],

  stats: [
    { value: "1,200+", label: "Windows installed" },
    { value: "Energy", label: "Star certified" },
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
  ],

  faqEyebrow: "Windows & Doors FAQ",
  faqIntroPrefix: "Still unsure?",
  faqs: [
    { q: "Single, double or triple pane — which do I need?", a: "Double-pane is the standard for most PA homes — a great balance of energy efficiency and cost. Triple-pane is worth it for rooms facing prevailing winds or north-facing walls where heat loss is highest." },
    { q: "How much does window replacement cost?", a: "It depends on window count, style and glass package. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does window installation take?", a: "Most full-home replacements are done in one to two days. Individual windows or doors often finish in a single morning with no disruption to your schedule." },
    { q: "Will new windows lower my energy bills?", a: "Yes — Energy Star certified windows reduce heat transfer significantly. Most homeowners in Lower Bucks County see a noticeable reduction in heating and cooling costs within the first winter." },
    { q: "What warranty comes with new windows?", a: "Our workmanship is guaranteed in writing. Windows carry manufacturer warranties up to lifetime on frames and glass packages — we'll walk you through the specific coverage before you sign." },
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
  fencing,
  siding,
  windows,
};
