import type { Faq } from "./types";

/**
 * Sub-service (SEO) pages: each item in a hub page's "What we build" list
 * (lib/services.ts -> buildRows) gets its own keyword-targeted landing page at
 * /<hub>/<slug>. They share components/SubServicePage.tsx for layout and the
 * data below for copy. Add a new entry + wire the matching buildRow `href`.
 */

export interface SubIncludeCard {
  title: string;
  body: string;
}

export interface SubService {
  // routing
  hub: "decks" | "siding" | "windows";
  slug: string; // url segment under the hub
  activeNav: "outdoor" | "exteriors";

  // SEO / metadata
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  serviceType: string;
  serviceDescription: string;

  // breadcrumb
  hubLabel: string;
  hubHref: string;
  breadcrumbName: string;

  // hero
  eyebrow: string;
  heroTitle: string;
  heroSubhead: string;
  heroPhotoLabel: string;
  heroBadges: [string, string, string];
  heroStat: { num: string; numLabel: string; sub: string; subLabel: string };

  // overview prose (SEO body copy)
  overviewEyebrow: string;
  overviewTitle: string;
  overviewParagraphs: string[];

  // what's included
  includesEyebrow: string;
  includesTitle: string;
  includesIntro: string;
  includes: SubIncludeCard[];

  // process
  processTitle: string;
  processSteps: { title: string; body: string }[];

  // faq
  faqEyebrow: string;
  /** Keyword-rich FAQ heading; falls back to "Good questions, answered." */
  faqTitle?: string;
  faqIntroPrefix: string;
  faqs: Faq[];

  // related siblings on the same hub
  relatedTitle: string;
  related: { label: string; href: string }[];

  // closing call-to-action (links to the hub estimate form + phone).
  // Optional — components/SubServicePage.tsx falls back to generic copy.
  ctaTitle?: string;
  ctaText?: string;
}

export const deckRepair: SubService = {
  hub: "decks",
  slug: "deck-repair-restoration",
  activeNav: "outdoor",

  seoTitle:
    "Deck Repair & Restoration in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Deck repair and restoration across Levittown, Bucks County & South Jersey — structural joist and post repair, board replacement, re-decking, sanding, re-staining and composite overlays. Licensed, insured, quality workmanship. Free deck inspections.",
  seoKeywords:
    "deck repair Levittown PA, deck restoration Bucks County, deck board replacement, rotted deck joist repair, deck re-staining Philadelphia, deck resurfacing South Jersey, fix wobbly deck, deck inspection Levittown",
  canonical: "https://aviexteriors.com/decks/deck-repair-restoration",
  ogTitle: "Deck Repair & Restoration | AVI Exteriors LLC",
  ogDescription:
    "Bring your aging deck back to safe, like-new condition — structural repairs, board replacement, re-staining and composite overlays. Free inspections across Lower Bucks & South Jersey.",
  serviceType: "Deck Repair & Restoration",
  serviceDescription:
    "Deck inspection, structural joist, beam and post repair, board and railing replacement, re-decking, sanding, re-staining, sealing and composite overlays for residential decks.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Deck Repair & Restoration",

  eyebrow: "Deck Services — Repair & Restoration",
  heroTitle: "Deck repair & restoration that brings your deck back to life.",
  heroSubhead:
    "Loose boards, soft spots, wobbly railings or grey, weathered wood — our in-house crews inspect, repair and restore aging decks across Levittown, Bucks County and South Jersey to safe, code-compliant, like-new condition, often for a fraction of a full rebuild.",
  heroPhotoLabel: "restored deck — before / after",
  heroBadges: ["Free Deck Inspection", "Licensed & Insured", "Quality Workmanship"],
  heroStat: { num: "300+", numLabel: "decks serviced", sub: "Same", subLabel: "in-house crew" },

  overviewEyebrow: "Repair or restore?",
  overviewTitle: "Most decks don't need replacing — they need the right fix.",
  overviewParagraphs: [
    "Pennsylvania weather is hard on a deck. Years of freeze-thaw, summer sun and rain loosen fasteners, rot framing, splinter boards and fade even the best stains. Long before a deck is beyond saving, it can start to feel spongy underfoot, wobble at the railing or simply look tired — and a full tear-off isn't always the answer.",
    "AVI starts every job with a free, board-by-board inspection. We check the ledger, joists, beams and posts for rot and movement, test the railings and stairs to code, and tell you honestly what needs structural repair, what can be refreshed, and what's still solid. You get a clear, itemized plan — repair, restore or, only if it's truly warranted, rebuild.",
    "Because the same in-house crew that builds our new decks does the repairs, your restored deck is held to the same standard: fasteners and flashing done right, framing brought back to code, and a finish built to last through Bucks County, Northeast Philadelphia and South Jersey winters. Most deck restorations cost a fraction of a full replacement and add years of safe use to a deck you already love.",
  ],

  includesEyebrow: "What we do",
  includesTitle: "Everything that goes into a proper deck restoration.",
  includesIntro:
    "From a quick safety fix to a full strip-and-refinish, we handle the whole job with one crew — no subcontractors.",
  includes: [
    {
      title: "Structural & joist repair",
      body: "Rotted or cracked joists, beams, posts and ledger boards repaired or replaced, with proper flashing and code-compliant connections so your deck is solid and safe underfoot again.",
    },
    {
      title: "Board replacement & re-decking",
      body: "Split, cupped or rotted boards swapped out and color-matched — or a full re-deck over sound framing in fresh wood or low-maintenance composite.",
    },
    {
      title: "Railing & stair repair",
      body: "Wobbly railings re-secured or rebuilt to current height and load code, plus repair of sagging stairs, stringers and loose treads for safe, confident footing.",
    },
    {
      title: "Sanding, re-staining & sealing",
      body: "Weathered grey wood sanded smooth, cleaned and brightened, then sealed or re-stained in the color you choose to protect it from PA moisture and UV for years.",
    },
    {
      title: "Composite overlay & resurfacing",
      body: "Sound framing kept, worn deck boards and railings replaced with capped composite — a low-maintenance, like-new surface without the cost of a full rebuild.",
    },
    {
      title: "Fastener & flashing fixes",
      body: "Popped nails and screws, failed hangers and missing ledger flashing corrected — the small, hidden issues that cause the biggest long-term deck failures.",
    },
  ],

  processTitle: "From a tired, unsafe deck to ready for summer.",
  processSteps: [
    { title: "Free deck inspection", body: "We assess framing, boards, railings and stairs and flag every safety and wear issue." },
    { title: "Honest, fixed quote", body: "An itemized plan — repair, restore or rebuild — with a clear, no-surprises price." },
    { title: "Repair & rebuild", body: "Structural fixes first, then boards, railings and stairs brought back to code." },
    { title: "Sand, stain & seal", body: "Surfaces sanded, cleaned and refinished or overlaid for a lasting, like-new look." },
    { title: "Final safety walkthrough", body: "We walk the finished deck with you and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Deck Repair FAQ",
  faqTitle: "Deck repair questions, answered.",
  faqIntroPrefix: "Not sure if it's worth repairing?",
  faqs: [
    { q: "Should I repair or replace my deck?", a: "It depends on the framing. If the joists, beams and posts are sound and only boards, railings or the finish are worn, repair or restoration is usually far cheaper and just as safe. If the structure is widely rotted or undersized for code, a rebuild can be the smarter long-term value. Our free inspection tells you exactly which camp your deck is in — honestly." },
    { q: "How much does deck repair cost?", a: "It ranges widely depending on whether you need structural work, board replacement, or just a refinish. After a free on-site inspection you get an itemized, fixed quote with no surprises — most restorations cost a fraction of a full replacement." },
    { q: "Can you fix a wobbly or bouncy deck?", a: "Yes. Bounce and wobble usually trace back to loose connections, undersized or rotted joists, or a poorly attached ledger. We diagnose the cause and bring the structure back to code so the deck feels solid again." },
    { q: "Can you restore a weathered, grey deck?", a: "In most cases, yes. We clean, sand and brighten the wood, replace any boards too far gone, and re-stain or seal it in the color you choose. For decks you'd rather never refinish again, we can resurface with low-maintenance composite over sound framing." },
    { q: "Do you repair composite decks too?", a: "Yes — we replace damaged composite boards, re-secure railings and fix the framing underneath. Composite resists rot but the wood structure below it still needs inspection and upkeep, which we handle." },
    { q: "How long does a deck repair take?", a: "Most repairs and restorations are completed in a few days once scheduled, depending on the scope. We give you a firm timeline with your quote before any work begins." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Book your free deck inspection.",
  ctaText:
    "Tell us what's going on with your deck and we'll schedule a no-pressure on-site inspection and honest quote.",
};

export const compositeDecking: SubService = {
  hub: "decks",
  slug: "composite-decking",
  activeNav: "outdoor",

  seoTitle:
    "Composite Decking in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Trex & TimberTech AZEK composite deck builder serving Levittown, Bucks County & South Jersey — capped, low-maintenance boards with 25-year fade & stain warranties, hidden fasteners and matching railings. Licensed, insured. Free estimates.",
  seoKeywords:
    "composite deck builder Levittown PA, Trex deck Bucks County, TimberTech AZEK installer, capped composite decking, low-maintenance deck South Jersey, composite deck contractor Philadelphia",
  canonical: "https://aviexteriors.com/decks/composite-decking",
  ogTitle: "Composite Decking — Trex & TimberTech | AVI Exteriors LLC",
  ogDescription:
    "Low-maintenance Trex & TimberTech AZEK decks built by our own crews. 25-year warranties and free estimates across Lower Bucks & South Jersey.",
  serviceType: "Composite Decking",
  serviceDescription:
    "Capped composite deck construction in Trex Transcend and TimberTech AZEK, with hidden fasteners, composite railings, fascia and multi-color borders.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Composite Decking",

  eyebrow: "Deck Services — Composite Decking",
  heroTitle: "Composite decking built to outlast Pennsylvania weather.",
  heroSubhead:
    "Trex Transcend and TimberTech AZEK decks — capped composite boards that shrug off freeze-thaw, fading and stains without ever needing sanding, sealing or paint. Designed and built by our own crews across Levittown, Bucks County and South Jersey, with hidden fasteners and matching railings.",
  heroPhotoLabel: "composite deck — finished build",
  heroBadges: ["25-Year Warranty", "Licensed & Insured", "Hidden Fasteners"],
  heroStat: { num: "25-yr", numLabel: "fade & stain warranty", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why composite",
  overviewTitle: "All the look of wood, almost none of the upkeep.",
  overviewParagraphs: [
    "A composite deck gives you the warmth and grain of real wood without the yearly cycle of sanding, staining and sealing. Capped composite boards from Trex and TimberTech wrap a dense core in a protective polymer shell, so they resist fading, scratching, mold and the freeze-thaw splitting that grey out wood decks across Bucks County and South Jersey.",
    "We build with Trex Transcend and TimberTech AZEK because they hold their color and footing for decades and carry 25-year fade-and-stain warranties as standard. Hidden fasteners keep the surface clean and splinter-free, and matching composite railings, fascia and stair treads tie the whole deck together with no exposed screws.",
    "Every composite deck is engineered and installed by the same in-house crew — proper footings, code framing, correct board spacing for drainage and expansion, and a finish that's ready for bare feet and cookouts the day we hand it over. Most homeowners never sand or seal it again; a rinse with soap and water is the entire maintenance routine.",
  ],

  includesEyebrow: "What we build",
  includesTitle: "Everything that goes into a lasting composite deck.",
  includesIntro:
    "From the framing up to the final board, one crew handles your whole composite build — no subcontractors.",
  includes: [
    { title: "Trex Transcend decking", body: "Capped Trex Transcend boards in tropical and earth-tone palettes — high scratch and stain resistance with a 25-year fade-and-stain warranty for the busiest backyards." },
    { title: "TimberTech AZEK decking", body: "Fully capped polymer AZEK boards — the most heat-, moisture- and stain-resistant option, with realistic wood grain and a 30-year fade-and-stain warranty." },
    { title: "Hidden fastener systems", body: "Concealed clip systems that leave a clean, screw-free surface that's smoother underfoot and far less prone to splinters and pop-ups than face-screwed boards." },
    { title: "Composite railings", body: "Matching composite, aluminum and cable railing systems — code-height, low-maintenance and color-matched to your deck for a finished, cohesive look." },
    { title: "Borders, inlays & fascia", body: "Picture-frame borders, contrasting inlays and wrapped fascia that hide framing and give your composite deck a custom, built-in finish." },
    { title: "Engineered framing & footings", body: "Pressure-treated or steel framing on properly poured footings, spaced and flashed for drainage and expansion so your composite surface stays flat for decades." },
  ],

  processTitle: "From design to a deck that never needs refinishing.",
  processSteps: [
    { title: "Free consultation", body: "We measure, talk through how you'll use the deck and review board and color options." },
    { title: "Design & fixed quote", body: "A clear layout and an itemized, no-surprises price with your chosen composite line." },
    { title: "Permits & framing", body: "We pull township permits, set footings and build code-compliant framing." },
    { title: "Decking & railings", body: "Boards laid with hidden fasteners, borders and matching railings installed clean." },
    { title: "Final walkthrough", body: "We walk the finished deck together and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Composite Decking FAQ",
  faqTitle: "Composite deck questions, answered.",
  faqIntroPrefix: "Weighing composite against wood?",
  faqs: [
    { q: "Trex or TimberTech AZEK — which should I choose?", a: "Both are excellent capped composites. Trex Transcend offers a great balance of value and durability with a 25-year warranty, while TimberTech AZEK is fully polymer (no wood core), stays cooler underfoot and carries a 30-year warranty. We'll show you samples and match the right line to your budget and sun exposure." },
    { q: "Does composite decking really need no maintenance?", a: "There's no sanding, staining or sealing — ever. The only upkeep is an occasional wash with soap and water to remove pollen and dirt, which keeps the warranty intact and the boards looking new." },
    { q: "Is composite decking hot in the summer?", a: "Capped composites are heat-managed and lighter colors stay noticeably cooler. AZEK in particular is engineered to reflect heat. For sunny, south-facing yards we'll steer you toward the coolest-rated colors." },
    { q: "How much more does composite cost than wood?", a: "Composite costs more up front than pressure-treated wood, but with zero refinishing costs and a 25–30 year lifespan it usually wins on total cost of ownership. After a free on-site visit you get an itemized, fixed quote — and we offer financing." },
    { q: "How long does a composite deck take to build?", a: "Most composite decks are built in a few days once permits are approved. We give you a firm schedule with your quote before any work begins." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Get your free composite deck estimate.",
  ctaText:
    "Tell us about your yard and we'll schedule a free, no-pressure on-site visit with Trex and TimberTech samples in hand.",
};

export const customDeckBuilding: SubService = {
  hub: "decks",
  slug: "custom-deck-building",
  activeNav: "outdoor",

  seoTitle:
    "Custom Deck Building in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Custom deck builder serving Levittown, Bucks County & South Jersey — design, township permits and construction in pressure-treated lumber, cedar, Trex, TimberTech and AZEK by our own crews. Licensed, insured, quality workmanship. Free design consultations.",
  seoKeywords:
    "custom deck builder Levittown PA, custom deck design Bucks County, new deck construction Philadelphia, deck contractor South Jersey, sloped yard deck builder, built-in deck features",
  canonical: "https://aviexteriors.com/decks/custom-deck-building",
  ogTitle: "Custom Deck Building | AVI Exteriors LLC",
  ogDescription:
    "Custom decks designed around your home and yard, permitted and built by our own crews. Free design consultations across Lower Bucks & South Jersey.",
  serviceType: "Custom Deck Building",
  serviceDescription:
    "Custom deck design and construction in pressure-treated lumber, cedar and composite, including framing, footings, permits, stairs and built-in features.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Custom Deck Building",

  eyebrow: "Deck Services — Custom Deck Building",
  heroTitle: "Custom decks designed around your home and how you live outside.",
  heroSubhead:
    "From the first sketch to the final railing, we design, permit and build custom decks for the way you actually use your yard — in pressure-treated lumber, cedar, Trex, TimberTech or AZEK, by the same in-house crew across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "custom deck — design to build",
  heroBadges: ["Free Design Consult", "Permits Handled", "Quality Workmanship"],
  heroStat: { num: "Free", numLabel: "design & quote", sub: "Permits", subLabel: "handled" },

  overviewEyebrow: "Designed for you",
  overviewTitle: "A deck shaped by your yard, not a catalog template.",
  overviewParagraphs: [
    "No two backyards are the same, and your deck shouldn't be either. We start by understanding how you want to use the space — dining, lounging, a hot tub, a grill station — then design around your home's footprint, your grade and the way the sun moves across the yard. Sloped, narrow and awkward lots across Lower Bucks are exactly where custom design pays off.",
    "You get a clear plan and an itemized, fixed quote before anything is built — including material options (pressure-treated lumber, cedar, or capped composite like Trex and TimberTech), stair and railing layouts, and any built-in features. We pull the township permits and schedule inspections, so the whole build stays code-compliant and on you-don't-have-to-think-about-it autopilot.",
    "Because the crew that designs your deck is the crew that builds it, the details carry through: proper footings sized for our frost depth, code framing and connections, clean board layout, and built-in benches, planters, lighting-ready posts or privacy screens worked in from the start rather than bolted on later.",
  ],

  includesEyebrow: "What we build",
  includesTitle: "Everything a custom deck build includes.",
  includesIntro:
    "Design, permits, framing and finish — handled end to end by one in-house crew.",
  includes: [
    { title: "Design & layout", body: "We design around your home, grade and how you'll use the space — with a clear plan and material options before a single board is cut." },
    { title: "Footings & framing", body: "Footings sized for Pennsylvania frost depth and code-compliant framing and connections — the structure that determines how solid your deck feels for decades." },
    { title: "Material choices", body: "Pressure-treated lumber, kiln-dried cedar or capped composite (Trex, TimberTech, AZEK) — matched to your budget, look and maintenance preferences." },
    { title: "Stairs & landings", body: "Code-compliant stairs, stringers and landings laid out for safe, comfortable rises and clean sightlines from yard to deck." },
    { title: "Built-in features", body: "Benches, planters, privacy screens, skirting and lighting-ready posts designed in from the start for a finished, integrated look." },
    { title: "Permits & inspections", body: "We pull township permits and schedule every required inspection so your finished deck is fully legal and code-compliant." },
  ],

  processTitle: "From first sketch to your first cookout.",
  processSteps: [
    { title: "Free consultation", body: "We visit, measure and talk through how you'll use the space." },
    { title: "Design & fixed quote", body: "A custom layout, material options and an itemized, no-surprises price." },
    { title: "Permits & prep", body: "We pull township permits and prep the site before the build." },
    { title: "Build by our crew", body: "Footings, framing, decking, stairs and features installed clean and tidy." },
    { title: "Final walkthrough", body: "We walk the finished deck together and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Custom Deck FAQ",
  faqTitle: "Custom deck building questions, answered.",
  faqIntroPrefix: "Picturing a specific deck?",
  faqs: [
    { q: "How much does a custom deck cost?", a: "It depends on size, materials, height and features like stairs, railings or built-ins. After a free on-site design consultation you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "Can you build on a sloped or difficult yard?", a: "Yes — sloped, narrow and irregular lots are where custom design matters most. We engineer the framing and footings for your grade so the finished deck is level, solid and safe." },
    { q: "What materials can I choose from?", a: "Pressure-treated lumber for value, kiln-dried cedar for natural character, or capped composite (Trex, TimberTech, AZEK) for near-zero maintenance. We'll walk you through the trade-offs for your budget and how you'll use the deck." },
    { q: "Do you handle the design and permits?", a: "Both. We design the deck around your home and yard, then pull the township permits and schedule inspections so the whole project stays code-compliant — it's all included." },
    { q: "How long does a custom deck take to build?", a: "Most custom decks go up in a few days to a couple of weeks depending on size, height and features. We give you a firm schedule before we start." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Pergolas & Covered Decks", href: "/decks/pergolas-covered-decks" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Start your custom deck design.",
  ctaText:
    "Tell us how you want to use your yard and we'll schedule a free, no-pressure design consultation and itemized quote.",
};

export const deckStaining: SubService = {
  hub: "decks",
  slug: "deck-staining-sealing",
  activeNav: "outdoor",

  seoTitle:
    "Deck Staining & Sealing in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Deck staining, sealing and refinishing across Levittown, Bucks County & South Jersey — power washing, sanding and professional-grade oil stains and sealers rated for Pennsylvania freeze-thaw. Licensed, insured. Free deck assessments.",
  seoKeywords:
    "deck staining Levittown PA, deck sealing Bucks County, deck refinishing Philadelphia, power washing deck, restain deck South Jersey, deck waterproofing, wood deck restoration",
  canonical: "https://aviexteriors.com/decks/deck-staining-sealing",
  ogTitle: "Deck Staining & Sealing | AVI Exteriors LLC",
  ogDescription:
    "Power wash, sand, stain and seal — finishes rated for PA freeze-thaw that keep your deck protected and looking new. Free assessments across Lower Bucks & South Jersey.",
  serviceType: "Deck Staining & Sealing",
  serviceDescription:
    "Deck cleaning, power washing, sanding, brightening, and application of penetrating oil stains, semi-transparent and solid stains and waterproof sealers.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Deck Staining & Sealing",

  eyebrow: "Deck Services — Staining & Sealing",
  heroTitle: "Deck staining & sealing that stands up to PA freeze-thaw.",
  heroSubhead:
    "Power washing, sanding and professional-grade stains and sealers — applied right so your wood deck sheds water, holds its color and resists the cracking and greying our Pennsylvania winters cause. Serving Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "deck staining — before / after",
  heroBadges: ["Free Deck Assessment", "PA-Rated Finishes", "Licensed & Insured"],
  heroStat: { num: "Free", numLabel: "deck assessment", sub: "PA-rated", subLabel: "finishes" },

  overviewEyebrow: "Protect the wood",
  overviewTitle: "A good finish is what keeps a wood deck alive.",
  overviewParagraphs: [
    "Stain isn't just about looks — it's the barrier that keeps water, UV and mildew from breaking your deck down. Once a finish wears thin, boards drink up moisture, swell and freeze, then crack and grey. Refinishing on the right schedule is the single cheapest thing you can do to add years to a wood or cedar deck in Bucks County and South Jersey.",
    "The result lives or dies on prep. We power wash off the old finish, dirt and mildew, sand down rough grain and splinters, and brighten the wood to an even tone before any stain goes on. Skipping that prep is why so many DIY and bargain stain jobs peel within a season — and why ours don't.",
    "Then we apply professional-grade penetrating oil stains or film-forming finishes rated for Pennsylvania's freeze-thaw cycles, in the opacity you want — from natural semi-transparent to a solid, like-paint color — and seal it to shed water. You get an even, durable finish that protects the deck and looks the way you pictured it.",
  ],

  includesEyebrow: "What we do",
  includesTitle: "Everything that goes into a finish that lasts.",
  includesIntro:
    "Prep is most of the job — we do it properly so the stain bonds and stays.",
  includes: [
    { title: "Power washing", body: "Low-and-correct-pressure washing that strips old finish, ground-in dirt, pollen and mildew without gouging the wood grain." },
    { title: "Sanding & prep", body: "Sanding down raised grain, splinters and rough spots, plus setting popped fasteners — the difference between a finish that bonds and one that peels." },
    { title: "Wood brightening", body: "Neutralizing and brightening greyed, weathered boards back to an even, natural tone so the new stain takes uniformly." },
    { title: "Penetrating oil stains", body: "Professional penetrating oil stains that soak in to protect from the inside out — ideal for cedar and natural-look finishes." },
    { title: "Semi-transparent to solid", body: "Your choice of opacity, from natural semi-transparent tones to a solid, like-paint color that hides age — all in PA-rated formulas." },
    { title: "Sealing & waterproofing", body: "A waterproof topcoat that beads water and blocks UV, sealing the deck against the freeze-thaw cracking that ruins unprotected wood." },
  ],

  processTitle: "From grey and weathered to rich and protected.",
  processSteps: [
    { title: "Free deck assessment", body: "We check the wood, existing finish and any boards that need repair first." },
    { title: "Fixed quote & color", body: "An itemized price with your chosen stain type and opacity — no surprises." },
    { title: "Wash & prep", body: "Power wash, sand and brighten the wood to an even, bondable surface." },
    { title: "Stain & seal", body: "Even, professional application of PA-rated stain and a waterproof sealer." },
    { title: "Final walkthrough", body: "We walk the finished deck with you and share simple upkeep tips." },
  ],

  faqEyebrow: "Deck Staining FAQ",
  faqTitle: "Deck staining & sealing questions, answered.",
  faqIntroPrefix: "Wondering if it's time to refinish?",
  faqs: [
    { q: "How often should a deck be re-stained?", a: "In our climate most wood decks need refinishing every 2–4 years, sooner for high-sun or high-traffic areas. A quick test: if water no longer beads on the surface, the finish has worn through and it's time." },
    { q: "Do you sand the deck before staining?", a: "Yes. We power wash, sand raised grain and splinters, and brighten the wood before any stain goes on. That prep is exactly why our finishes bond and last instead of peeling within a season." },
    { q: "Semi-transparent or solid stain — which is better?", a: "Semi-transparent shows the wood grain and is easier to refresh later; solid stain hides age and weathering and lasts longer between coats. We'll match the opacity to your deck's condition and the look you want." },
    { q: "Can you stain a brand-new deck?", a: "New pressure-treated lumber usually needs to dry out for a few weeks to months before it will accept stain. We'll tell you when yours is ready and can schedule accordingly." },
    { q: "Can you fix damaged boards before staining?", a: "Yes — we replace rotted or split boards and reset popped fasteners as part of prep, or as a separate deck repair. A finish only looks as good as the wood underneath it." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Get your free deck refinishing quote.",
  ctaText:
    "Tell us about your deck and we'll schedule a free, no-pressure assessment and itemized staining and sealing quote.",
};

export const deckRailing: SubService = {
  hub: "decks",
  slug: "deck-railing-installation",
  activeNav: "outdoor",

  seoTitle:
    "Deck Railing Installation in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Deck railing installation across Levittown, Bucks County & South Jersey — aluminum, stainless cable, glass-panel, composite and wood railings, measured and built on-site to current height and load code. Licensed, insured. Free estimates.",
  seoKeywords:
    "deck railing installation Levittown PA, cable railing Bucks County, aluminum deck railing, glass deck railing Philadelphia, code-compliant deck railing, deck balusters South Jersey",
  canonical: "https://aviexteriors.com/decks/deck-railing-installation",
  ogTitle: "Deck Railing Installation | AVI Exteriors LLC",
  ogDescription:
    "Aluminum, cable, glass and composite deck railings measured and built on-site to code. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Deck Railing Installation",
  serviceDescription:
    "Installation of aluminum, stainless cable, glass-panel, composite and wood deck railing systems, including stair railings, built to code on-site.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Deck Railing Installation",

  eyebrow: "Deck Services — Railing Installation",
  heroTitle: "Deck railings built to code and built to last.",
  heroSubhead:
    "Aluminum, stainless cable, glass-panel, composite and wood railing systems — measured and built on-site to current height and load code for safe, clean lines around your deck. Installed by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "deck railing — finished install",
  heroBadges: ["Code-Compliant", "Measured On-Site", "Licensed & Insured"],
  heroStat: { num: "Code", numLabel: "compliant builds", sub: "On-site", subLabel: "measured" },

  overviewEyebrow: "Safety meets style",
  overviewTitle: "The detail that makes a deck feel finished — and safe.",
  overviewParagraphs: [
    "Railings are the first thing people touch and the part building inspectors look at hardest. They have to meet code for height, baluster spacing and load — and they're also the single biggest style statement on the deck. We install systems that nail both: solid and code-compliant, with the sightlines and finish you actually want.",
    "Whether you're replacing a tired wood railing, opening up a view with cable or glass, or finishing a new build, we measure and build on-site so everything lines up to your deck's real-world dimensions — no gaps, no lean, no wobble. Posts are anchored properly, runs are level, and gates and stair railings tie in cleanly.",
    "From low-maintenance aluminum and composite to nearly invisible stainless cable and frameless glass, we match the railing to your deck, your view and your budget across Lower Bucks and South Jersey — with careful, quality workmanship throughout.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Every deck railing style, built to code.",
  includesIntro:
    "One crew measures, fabricates and installs your railing on-site for a precise, solid fit.",
  includes: [
    { title: "Aluminum railings", body: "Powder-coated aluminum railing systems — rust-proof, low-maintenance and available in clean black, bronze and white profiles that suit any deck." },
    { title: "Stainless cable railings", body: "Horizontal stainless steel cable infill that all but disappears — maximum view, modern lines, tensioned and spaced to code." },
    { title: "Glass-panel railings", body: "Framed and frameless tempered glass panels for an unobstructed view and a premium, wind-blocking finish — ideal for elevated or scenic decks." },
    { title: "Composite & wood railings", body: "Composite railings color-matched to your deck, or classic wood railings built and finished on-site — both built to current height and load code." },
    { title: "Stair & landing railings", body: "Continuous, graspable stair railings and landing guards laid out for safe, comfortable footing and a seamless transition from deck to yard." },
    { title: "Code & permit compliance", body: "Every railing built to current height, spacing and load requirements and ready for inspection — the part that keeps your deck legal and safe." },
  ],

  processTitle: "From open edge to a railing that fits like it was made for it.",
  processSteps: [
    { title: "Free consultation", body: "We review your deck, your view and the railing styles that fit it." },
    { title: "Fixed quote", body: "An itemized price for your chosen system — no surprises." },
    { title: "On-site measure", body: "We measure to your deck's real dimensions so every run lines up." },
    { title: "Build & install", body: "Posts anchored, runs leveled and infill installed plumb and to code." },
    { title: "Final walkthrough", body: "We check every section and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Deck Railing FAQ",
  faqTitle: "Deck railing questions, answered.",
  faqIntroPrefix: "Choosing a railing style?",
  faqs: [
    { q: "What height does a deck railing have to be?", a: "In most Pennsylvania jurisdictions, deck guards must be at least 36 inches high (often 42 inches for higher decks), with baluster spacing tight enough that a 4-inch sphere can't pass through. We build every railing to your township's current code and ready for inspection." },
    { q: "Cable, glass or aluminum — which should I pick?", a: "Aluminum is the low-maintenance all-rounder; stainless cable gives a nearly invisible, modern view; glass blocks wind and maximizes the view at a premium. We'll match the system to your deck height, view and budget." },
    { q: "Can you replace just the railing on my existing deck?", a: "Yes. If your deck surface and framing are sound, we can replace only the railing — a fast, high-impact upgrade. If we spot structural issues at the posts, we'll flag them before we start." },
    { q: "Are cable and glass railings code-compliant?", a: "Yes, when engineered and installed correctly. Cable must be properly tensioned and spaced, and glass must be tempered and framed to load — both of which we handle to code so they pass inspection." },
    { q: "How long does a railing install take?", a: "Most railing replacements and new installs are completed in one to a few days depending on the length and system. We give you a firm timeline with your quote." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Get your free deck railing estimate.",
  ctaText:
    "Tell us about your deck and the look you want, and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const pergolas: SubService = {
  hub: "decks",
  slug: "pergolas-covered-decks",
  activeNav: "outdoor",

  seoTitle:
    "Pergolas & Covered Decks in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Pergolas and covered decks across Levittown, Bucks County & South Jersey — cedar, aluminum and louvered-roof shade structures with optional canopies, fans and lighting. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "pergola builder Levittown PA, covered deck Bucks County, louvered pergola Philadelphia, patio cover South Jersey, outdoor shade structure, aluminum pergola, cedar pergola",
  canonical: "https://aviexteriors.com/decks/pergolas-covered-decks",
  ogTitle: "Pergolas & Covered Decks | AVI Exteriors LLC",
  ogDescription:
    "Cedar, aluminum and louvered-roof shade structures that extend your outdoor season. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Pergolas & Covered Decks",
  serviceDescription:
    "Design and construction of cedar, aluminum and vinyl pergolas, louvered-roof systems and covered/roofed decks, with optional canopies, fans and lighting.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Pergolas & Covered Decks",

  eyebrow: "Deck Services — Pergolas & Covered Decks",
  heroTitle: "Pergolas & covered decks that extend your outdoor season.",
  heroSubhead:
    "Cedar, aluminum and louvered-roof shade structures engineered for the Pennsylvania climate — with optional retractable canopies, ceiling fans and café lighting to keep your deck usable from early spring through late fall. Built by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "pergola — finished structure",
  heroBadges: ["3-Season Living", "Custom Engineered", "Quality Workmanship"],
  heroStat: { num: "3-season", numLabel: "outdoor living", sub: "Custom", subLabel: "engineered" },

  overviewEyebrow: "Shade & shelter",
  overviewTitle: "Turn a sunny deck into a space you'll actually use.",
  overviewParagraphs: [
    "A bare deck bakes in July and sits empty in a passing shower. A pergola or covered deck fixes both — adding shade, structure and a sense of room that makes the space feel finished and doubles how often you use it. For Bucks County and South Jersey homeowners, it's the upgrade that turns a deck into an outdoor living room.",
    "We build freestanding and attached structures in cedar, aluminum and vinyl, sized and engineered for our snow and wind loads — not flat-pack kits that sag in a season. Want adjustable sun? A motorized louvered roof opens for light and closes against rain. Want full cover? We build roofed decks that tie into your home's roofline and keep you dry through the whole season.",
    "Because we build the deck and the structure together, everything is integrated: posts anchored into proper footings, wiring run for ceiling fans and café lighting, and optional retractable canopies or privacy screens worked into the design from the start — all finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we build",
  includesTitle: "Shade structures engineered for the long haul.",
  includesIntro:
    "From an open cedar pergola to a fully roofed deck, one crew designs and builds it to load.",
  includes: [
    { title: "Cedar pergolas", body: "Classic kiln-dried cedar pergolas with the natural warmth and grain that age beautifully — built to our snow and wind loads, not a flat-pack kit." },
    { title: "Aluminum pergolas", body: "Powder-coated aluminum structures — rust-proof, low-maintenance and clean-lined, ideal for modern decks and bigger spans." },
    { title: "Louvered-roof systems", body: "Motorized adjustable-louver roofs that open for sun and close against rain at the touch of a button — the most flexible shade you can build." },
    { title: "Covered & roofed decks", body: "Full roof structures tied into your home's roofline for true rain cover, keeping the deck dry and usable through the whole season." },
    { title: "Canopies & privacy screens", body: "Retractable fabric canopies and side privacy screens that add shade and seclusion exactly where the sun and neighbors are." },
    { title: "Lighting & ceiling fans", body: "Integrated wiring for café lighting, recessed fixtures and outdoor-rated ceiling fans — comfort and ambience built in, not added on." },
  ],

  processTitle: "From sun-baked deck to all-season outdoor room.",
  processSteps: [
    { title: "Free consultation", body: "We look at your deck, sun exposure and how you want to use the shade." },
    { title: "Design & fixed quote", body: "A structure designed to your deck and our loads, with an itemized price." },
    { title: "Permits & footings", body: "We pull permits and set footings sized to carry the structure safely." },
    { title: "Build & integrate", body: "Frame, roof or louvers installed, with wiring for fans and lighting run in." },
    { title: "Final walkthrough", body: "We demo any motorized features and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Pergola FAQ",
  faqTitle: "Pergola & covered deck questions, answered.",
  faqIntroPrefix: "Deciding between a pergola and a full cover?",
  faqs: [
    { q: "Pergola, louvered roof or full cover — what's the difference?", a: "An open pergola gives partial shade and structure; a louvered roof adjusts from open sky to full rain cover at the touch of a button; a covered/roofed deck gives permanent, full shelter tied into your home. We'll match it to how much sun and rain protection you want." },
    { q: "Will a pergola hold up to snow and wind here?", a: "Ours will — we engineer and footing every structure for Pennsylvania snow and wind loads, unlike big-box kits. That's the difference between a structure that lasts decades and one that sags in a season." },
    { q: "Can you add a pergola to my existing deck?", a: "Usually, yes — if the deck framing can carry the added load or can be reinforced. We inspect the structure first and anchor the posts into proper footings so it's solid and safe." },
    { q: "Can you add lighting and a ceiling fan?", a: "Yes. We run outdoor-rated wiring during the build for café lighting, recessed fixtures and ceiling fans, so the comfort and ambience are integrated rather than tacked on later." },
    { q: "Do I need a permit for a pergola or covered deck?", a: "Most townships require a permit for attached and roofed structures, and often for freestanding ones. We pull the permits and schedule inspections so everything is code-compliant — it's included." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Fencing & Gates", href: "/decks/fencing-gates" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Get your free pergola or cover estimate.",
  ctaText:
    "Tell us about your deck and how you want to use it, and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const fencing: SubService = {
  hub: "decks",
  slug: "fencing-gates",
  activeNav: "outdoor",

  seoTitle:
    "Fence Installation & Gates in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Fence contractor serving Levittown, Bucks County & South Jersey — vinyl, wood privacy, aluminum and chain-link fencing plus custom gates, posts set plumb in concrete. Licensed, insured, quality workmanship. Free fence estimates.",
  seoKeywords:
    "fence contractor Levittown PA, vinyl fence Bucks County, wood privacy fence Philadelphia, aluminum fence South Jersey, chain link fence installation, custom gates, fence company near me",
  canonical: "https://aviexteriors.com/decks/fencing-gates",
  ogTitle: "Fencing & Gates | AVI Exteriors LLC",
  ogDescription:
    "Vinyl, wood, aluminum and chain-link fencing plus custom gates, installed plumb by our own crews. Free fence estimates across Lower Bucks & South Jersey.",
  serviceType: "Fencing & Gates",
  serviceDescription:
    "Installation of vinyl, wood privacy, aluminum and chain-link fencing and custom swing and slide gates, with posts set plumb in concrete.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Fencing & Gates",

  eyebrow: "Outdoor Services — Fencing & Gates",
  heroTitle: "Fencing & gates installed straight, plumb and built to last.",
  heroSubhead:
    "Vinyl, wood privacy, aluminum and chain-link fencing plus custom swing and slide gates — posts set plumb in concrete, gates hung to swing true. Privacy, security and curb appeal, installed by the same in-house crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "new fence — finished install",
  heroBadges: ["Posts Set in Concrete", "Licensed & Insured", "Quality Workmanship"],
  heroStat: { num: "Free", numLabel: "fence estimate", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Privacy & curb appeal",
  overviewTitle: "A fence is only as good as the posts behind it.",
  overviewParagraphs: [
    "A good fence defines your yard, keeps kids and pets safe, blocks wind and prying eyes, and lifts the whole look of the property. A bad one leans, gaps and sags within a year. The difference is almost always in the groundwork — post depth, concrete and spacing — which is exactly where our in-house crews don't cut corners.",
    "We install vinyl, wood, aluminum and chain-link fencing across Lower Bucks and South Jersey, setting every post plumb in concrete below frost depth so the line stays straight through freeze-thaw seasons. Gates are a craft of their own: we hang custom swing and slide gates that latch cleanly and keep swinging true years later, not dragging by spring.",
    "Before we dig, we help you handle property lines and locate utilities, and we build to your township's height and setback rules. The result is a fence that's private, secure and square — installed by the same crew that builds our decks, and finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Every fence type, set to last.",
  includesIntro:
    "One in-house crew sets your posts, hangs your gates and squares the whole line.",
  includes: [
    { title: "Vinyl fencing", body: "Low-maintenance PVC vinyl in privacy, semi-privacy and picket styles — never needs paint, won't rot or fade, and wipes clean for decades." },
    { title: "Wood privacy fencing", body: "Cedar and pressure-treated wood privacy fence — classic looks, full seclusion and the option to stain or seal to match your home and deck." },
    { title: "Aluminum fencing", body: "Powder-coated ornamental aluminum — rust-proof, elegant and ideal for pools and front yards where you want security without blocking the view." },
    { title: "Chain-link fencing", body: "Galvanized and vinyl-coated chain-link — the most economical way to secure a yard, pet area or property line, installed tight and true." },
    { title: "Custom gates", body: "Swing and slide gates built and hung to swing true and latch cleanly — with optional self-closing hinges and hardware for pool-code compliance." },
    { title: "Posts set in concrete", body: "Every post set plumb in concrete below frost depth and spaced correctly — the groundwork that keeps your fence from leaning and sagging." },
  ],

  processTitle: "From open yard to a fence line that stays square.",
  processSteps: [
    { title: "Free consultation", body: "We walk the property, discuss styles, height and where the line goes." },
    { title: "Fixed quote", body: "An itemized price for your chosen material and gates — no surprises." },
    { title: "Layout & permits", body: "We confirm lines, locate utilities and handle township permits and setbacks." },
    { title: "Set & build", body: "Posts set plumb in concrete, panels squared and gates hung to swing true." },
    { title: "Final walkthrough", body: "We check the line and every gate and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Fencing FAQ",
  faqTitle: "Fence installation questions, answered.",
  faqIntroPrefix: "Planning a new fence line?",
  faqs: [
    { q: "Vinyl, wood, aluminum or chain-link — which should I choose?", a: "Vinyl is low-maintenance privacy, wood gives classic full seclusion, aluminum offers security with a view (great around pools), and chain-link is the most economical for securing a yard. We'll match the material to your goals, style and budget." },
    { q: "How much does a new fence cost?", a: "It depends on material, height, length and the number of gates. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "Do you handle permits and property lines?", a: "Yes. We help confirm your property lines, locate utilities before digging, and pull township permits while building to local height and setback rules — it's all part of the project." },
    { q: "How deep do you set fence posts?", a: "We set posts plumb in concrete below our local frost depth so the line won't heave or lean through freeze-thaw seasons. Proper post depth is the single biggest factor in how long a fence stays straight." },
    { q: "How long does a fence installation take?", a: "Most residential fences are installed in one to three days depending on length, material and gates. We give you a firm schedule with your quote before we start." },
  ],

  relatedTitle: "Explore more deck & outdoor services",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Pergolas & Covered Decks", href: "/decks/pergolas-covered-decks" },
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  ctaTitle: "Get your free fence estimate.",
  ctaText:
    "Tell us about your yard and the fence you have in mind, and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

/* ------------------------------------------------------------------ */
/* Siding & Exteriors sub-services                                     */
/* ------------------------------------------------------------------ */

export const vinylSiding: SubService = {
  hub: "siding",
  slug: "vinyl-siding",
  activeNav: "exteriors",

  seoTitle:
    "Vinyl Siding Installation in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Vinyl siding installation and replacement across Levittown, Bucks County & South Jersey — durable, low-maintenance panels in dozens of colors and profiles, installed clean and square by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "vinyl siding Levittown PA, vinyl siding installation Bucks County, vinyl siding replacement Philadelphia, low-maintenance siding South Jersey, vinyl siding contractor near me, double-4 Dutch lap siding",
  canonical: "https://aviexteriors.com/siding/vinyl-siding",
  ogTitle: "Vinyl Siding Installation | AVI Exteriors LLC",
  ogDescription:
    "Low-maintenance vinyl siding in dozens of colors and profiles, installed clean and square by our own crews. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Vinyl Siding",
  serviceDescription:
    "Installation and replacement of vinyl siding in lap, Dutch lap and shake profiles, with matching trim, J-channel and house wrap.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Vinyl Siding",

  eyebrow: "Siding Services — Vinyl Siding",
  heroTitle: "Vinyl siding that lifts curb appeal and shrugs off maintenance.",
  heroSubhead:
    "Durable, low-maintenance vinyl panels in dozens of colors and profiles — installed clean, square and fully wrapped by our own crews across Levittown, Bucks County and South Jersey. No painting, no rot, just fresh curb appeal that lasts.",
  heroPhotoLabel: "vinyl siding — finished install",
  heroBadges: ["Low-Maintenance", "Licensed & Insured", "Quality Workmanship"],
  heroStat: { num: "40+", numLabel: "colors & profiles", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why vinyl",
  overviewTitle: "The most popular siding for a reason.",
  overviewParagraphs: [
    "Vinyl is the workhorse of residential siding across Lower Bucks and South Jersey — and for good reason. It costs less than fiber-cement or insulated panels, never needs painting, won't rot or attract pests, and holds its color through Pennsylvania's hot summers and freeze-thaw winters. A quick rinse once a year is the entire maintenance routine.",
    "Modern vinyl is a long way from the thin, brittle panels of decades past. Today's thicker profiles lock together for a straight, solid wall, resist wind and impact, and come in dozens of factory colors and grain textures — from classic double-4 and Dutch lap to cedar-look shake accents for gables and entryways. The color runs all the way through, so scratches don't show the way they do on painted surfaces.",
    "What separates a siding job that looks great for decades from one that buckles and gaps is the install. Our in-house crews hang panels with the right room to expand and contract, flash windows and doors properly, and finish the trim, J-channel and house wrap so water stays out and the lines stay clean — careful, quality workmanship on top of the manufacturer's panel warranty.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into a clean vinyl re-side.",
  includesIntro:
    "From tear-off to the final trim, one in-house crew handles the whole job — no subcontractors.",
  includes: [
    { title: "Lap & Dutch lap panels", body: "Classic horizontal vinyl profiles in double-4, double-5 and Dutch lap — the most popular looks for Bucks County homes, in dozens of factory colors that never need painting." },
    { title: "Shake & accent siding", body: "Cedar-look vinyl shake and scallop panels for gables, dormers and entryways — the texture and contrast that give a flat wall character." },
    { title: "House wrap & moisture barrier", body: "A continuous weather-resistive barrier behind the siding that blocks drafts and keeps wind-driven rain off the sheathing." },
    { title: "Trim, J-channel & corners", body: "Color-matched J-channel, corner posts and trim that frame windows and doors cleanly and seal the edges where water tries to get in." },
    { title: "Proper expansion install", body: "Panels hung with the correct room to expand and contract through PA temperature swings — the detail that keeps vinyl from buckling or gapping." },
    { title: "Tear-off & disposal", body: "Old siding removed, sheathing checked for damage, and all debris hauled away so your property is left clean." },
  ],

  processTitle: "From tired walls to fresh, low-maintenance curb appeal.",
  processSteps: [
    { title: "Free consultation", body: "We measure the home and review color and profile options on real samples." },
    { title: "Fixed quote", body: "An itemized, no-surprises price for your chosen panel and trim." },
    { title: "Tear-off & prep", body: "Old siding removed, sheathing inspected and house wrap applied." },
    { title: "Install by our crew", body: "Panels hung square with proper expansion, trim and corners finished clean." },
    { title: "Final walkthrough", body: "We walk the finished exterior together and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Vinyl Siding FAQ",
  faqTitle: "Vinyl siding questions, answered.",
  faqIntroPrefix: "Comparing siding options?",
  faqs: [
    { q: "How long does vinyl siding last?", a: "Quality vinyl siding typically lasts 30–40 years or more in our climate, and most carries a manufacturer warranty to match. Holding up that long comes down to the install — proper expansion gaps, flashing and trim — which is where our in-house crews focus." },
    { q: "Does vinyl siding need painting or much upkeep?", a: "No. The color runs through the panel, so there's no painting, staining or sealing. The only upkeep is an occasional rinse with a garden hose or soft wash to remove dirt and pollen." },
    { q: "Can you put new vinyl siding over old siding?", a: "Sometimes, but we usually recommend a full tear-off so we can inspect the sheathing, add a fresh moisture barrier and get the straightest result. We'll tell you honestly what your walls need after we look." },
    { q: "How much does vinyl siding cost?", a: "It depends on home size, panel grade, trim detail and any repairs to the walls underneath. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "Vinyl or insulated siding — which is better?", a: "Standard vinyl is the most affordable and low-maintenance choice. Insulated vinyl adds a foam backing for energy savings and a more solid feel. We'll walk you through the trade-offs for your home and budget." },
    { q: "How long does a vinyl siding job take?", a: "Most homes are re-sided in a few days depending on size and trim detail. We give you a firm schedule before we start." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Insulated Siding", href: "/siding/insulated-siding" },
    { label: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding" },
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free vinyl siding estimate.",
  ctaText:
    "Tell us about your home and we'll schedule a free, no-pressure on-site visit with color samples in hand.",
};

export const insulatedSiding: SubService = {
  hub: "siding",
  slug: "insulated-siding",
  activeNav: "exteriors",

  seoTitle:
    "Insulated Siding Installation in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Insulated vinyl siding across Levittown, Bucks County & South Jersey — foam-backed panels that add wall insulation, dampen noise and resist dents, installed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "insulated siding Levittown PA, insulated vinyl siding Bucks County, energy efficient siding Philadelphia, foam backed siding South Jersey, insulated siding contractor",
  canonical: "https://aviexteriors.com/siding/insulated-siding",
  ogTitle: "Insulated Siding | AVI Exteriors LLC",
  ogDescription:
    "Foam-backed insulated siding that adds insulation, cuts noise and resists dents. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Insulated Siding",
  serviceDescription:
    "Installation of foam-backed insulated vinyl siding with continuous exterior insulation, matching trim and house wrap.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Insulated Siding",

  eyebrow: "Siding Services — Insulated Siding",
  heroTitle: "Insulated siding that cuts drafts and quiets the house.",
  heroSubhead:
    "Foam-contoured vinyl panels that add a continuous layer of insulation to your walls, dampen outside noise and resist dents — installed clean and square by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "insulated siding — finished install",
  heroBadges: ["Energy Efficient", "Dent Resistant", "Quality Workmanship"],
  heroStat: { num: "Up to R-4", numLabel: "added insulation", sub: "Quieter", subLabel: "& solid" },

  overviewEyebrow: "Why insulated",
  overviewTitle: "Vinyl siding with a built-in energy upgrade.",
  overviewParagraphs: [
    "Insulated siding is vinyl with a contoured foam backing permanently fused to the panel. That foam fills the gap between the siding and the wall, adding a continuous layer of insulation that ordinary siding leaves out — which means fewer drafts, more even indoor temperatures and a noticeable difference on older Levittown and Bucks County homes that were built with little wall insulation.",
    "The foam does more than save energy. It backs the panel so the siding feels solid, lies flatter against the wall and resists the dents and flex that thinner vinyl can show after a stray ball or hailstorm. It also dampens outside noise — traffic, mowers, neighbors — for a quieter house.",
    "Like all our siding, the payoff is in the install. Our in-house crews wrap the home, flash the openings and hang the insulated panels with proper expansion so the wall stays straight and sealed. You get the energy and comfort benefits with the same near-zero maintenance as standard vinyl, finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into an insulated re-side.",
  includesIntro:
    "From wrap to trim, one in-house crew handles the whole job — no subcontractors.",
  includes: [
    { title: "Foam-backed panels", body: "Contoured insulated vinyl that adds up to roughly R-4 of continuous wall insulation while giving the siding a solid, flat, high-end look." },
    { title: "Continuous insulation", body: "Insulation that wraps the whole wall instead of stopping at the studs, reducing the thermal bridging that drives up heating and cooling bills." },
    { title: "Noise dampening", body: "The foam backing absorbs outside sound, noticeably quieting traffic, equipment and neighborhood noise inside the home." },
    { title: "Dent & impact resistance", body: "Backed panels resist the dents, flex and warping that thinner siding can show, holding a flat, clean wall for decades." },
    { title: "House wrap & flashing", body: "A weather-resistive barrier and properly flashed openings behind the panels keep wind-driven rain off the sheathing." },
    { title: "Trim & finish", body: "Color-matched trim, corners and J-channel that frame the openings and seal the edges for a finished, watertight exterior." },
  ],

  processTitle: "From drafty walls to a warmer, quieter home.",
  processSteps: [
    { title: "Free consultation", body: "We assess the existing walls and review insulated panel colors and profiles." },
    { title: "Fixed quote", body: "An itemized, no-surprises price for your chosen insulated siding." },
    { title: "Tear-off & wrap", body: "Old siding removed, sheathing checked and a fresh moisture barrier applied." },
    { title: "Install by our crew", body: "Insulated panels hung square with proper expansion and finished trim." },
    { title: "Final walkthrough", body: "We walk the finished exterior and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Insulated Siding FAQ",
  faqTitle: "Insulated siding questions, answered.",
  faqIntroPrefix: "Wondering if insulated is worth it?",
  faqs: [
    { q: "Will insulated siding actually lower my energy bills?", a: "It adds a continuous layer of insulation across the whole wall, which reduces drafts and thermal bridging. Homeowners with older, under-insulated homes tend to see the biggest improvement in comfort and heating costs. It's not a furnace replacement, but it's a meaningful, lasting upgrade." },
    { q: "How much more does insulated siding cost than regular vinyl?", a: "It costs somewhat more up front than standard vinyl because of the foam backing and added labor. Many homeowners feel the difference is worth it for the energy savings, quieter interior and more solid look. After a free visit you get an itemized, fixed quote." },
    { q: "Is insulated siding more durable than standard vinyl?", a: "Yes — the foam backing supports the panel, so it resists dents, flex and warping better than hollow vinyl and lies flatter against the wall." },
    { q: "Does it really make the house quieter?", a: "Noticeably, yes. The foam absorbs outside sound, so traffic, mowers and neighborhood noise are muffled compared to standard siding." },
    { q: "How long does an insulated siding job take?", a: "Most homes are completed in a few days depending on size and trim detail. We give you a firm schedule before we start." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding" },
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free insulated siding estimate.",
  ctaText:
    "Tell us about your home and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const fiberCementSiding: SubService = {
  hub: "siding",
  slug: "fiber-cement-siding",
  activeNav: "exteriors",

  seoTitle:
    "Fiber-Cement Siding in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Fiber-cement siding installation across Levittown, Bucks County & South Jersey — durable, fire-resistant boards (including James Hardie products) with the look of wood and none of the rot. Installed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "fiber cement siding Levittown PA, James Hardie siding Bucks County, HardiePlank installer Philadelphia, fiber cement siding South Jersey, durable siding contractor",
  canonical: "https://aviexteriors.com/siding/fiber-cement-siding",
  ogTitle: "Fiber-Cement Siding | AVI Exteriors LLC",
  ogDescription:
    "Durable, fire-resistant fiber-cement siding with the warmth of wood and none of the rot. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Fiber-Cement Siding",
  serviceDescription:
    "Installation of fiber-cement lap and shingle siding, including products such as James Hardie, with matching trim and proper flashing.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Fiber-Cement Siding",

  eyebrow: "Siding Services — Fiber-Cement",
  heroTitle: "Fiber-cement siding with the warmth of wood and none of the rot.",
  heroSubhead:
    "Dense, durable fiber-cement boards — including James Hardie products — that resist fire, impact and pests while holding their color for decades. Installed clean and square by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "fiber-cement siding — finished install",
  heroBadges: ["Fire-Resistant", "Licensed & Insured", "Quality Workmanship"],
  heroStat: { num: "30-yr", numLabel: "material warranties", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why fiber-cement",
  overviewTitle: "The most durable siding you can put on a house.",
  overviewParagraphs: [
    "Fiber-cement is a blend of cement, sand and cellulose fiber engineered into thick, dense boards that look like painted wood but behave nothing like it. It doesn't rot, won't feed termites, and is highly resistant to fire and impact — a premium, long-lived exterior for homeowners across Bucks County and South Jersey who want the classic look without the upkeep of real wood.",
    "Brands like James Hardie offer fiber-cement in lap, shingle and panel profiles with deep, baked-in color that holds for decades and stands up to our freeze-thaw swings without cracking or fading the way painted wood does. It's heavier and more exacting to install than vinyl, which is exactly why the crew matters.",
    "Our in-house crews handle fiber-cement the way it's meant to be done — correct fastening, gapping and flashing, proper clearances at the ground and roofline, and clean trim details around every opening. The result is a solid, sealed, high-end exterior backed by the manufacturer's material warranty and our careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into a fiber-cement exterior.",
  includesIntro:
    "From tear-off to trim, one in-house crew handles the whole job — no subcontractors.",
  includes: [
    { title: "Lap siding boards", body: "Fiber-cement lap boards with the look of painted wood clapboard — the classic profile, in baked-in colors that resist fading for decades." },
    { title: "Shingle & shake panels", body: "Fiber-cement shingle and shake panels for gables, dormers and full walls — texture and character without the rot or pests of real cedar." },
    { title: "Baked-in color finishes", body: "Factory-applied color that runs deep and holds through PA sun and freeze-thaw, so there's no repainting on a wood-siding schedule." },
    { title: "Trim & accents", body: "Matching fiber-cement and composite trim around windows, doors, corners and bands for a crisp, finished look." },
    { title: "Proper flashing & clearance", body: "Correct flashing, gapping and ground and roofline clearances — the details that keep moisture out and the boards performing as intended." },
    { title: "Tear-off & disposal", body: "Old siding removed, sheathing inspected and all debris hauled away for a clean job site." },
  ],

  processTitle: "From dated exterior to a premium, lasting finish.",
  processSteps: [
    { title: "Free consultation", body: "We assess the walls and review fiber-cement profiles and colors on samples." },
    { title: "Fixed quote", body: "An itemized, no-surprises price for your chosen boards and trim." },
    { title: "Tear-off & prep", body: "Old siding removed, sheathing checked and house wrap applied." },
    { title: "Install by our crew", body: "Boards fastened, gapped and flashed correctly with clean trim detail." },
    { title: "Final walkthrough", body: "We walk the finished exterior and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Fiber-Cement FAQ",
  faqTitle: "Fiber-cement siding questions, answered.",
  faqIntroPrefix: "Comparing fiber-cement to vinyl or wood?",
  faqs: [
    { q: "Is fiber-cement siding worth the extra cost?", a: "For many homeowners, yes. It costs more than vinyl up front but is far more durable, fire-resistant and premium-looking, with baked-in color that lasts decades. If you want the look of painted wood without the rot and repainting, it's often the best long-term value. We'll lay out the trade-offs honestly." },
    { q: "Do you install James Hardie siding?", a: "Yes — we install James Hardie and other quality fiber-cement products. We'll show you the available profiles and colors and recommend the right line for your home and budget." },
    { q: "How long does fiber-cement siding last?", a: "Properly installed fiber-cement commonly lasts 40–50 years, and the boards typically carry manufacturer warranties up to 30 years against defects. Longevity depends heavily on correct fastening, flashing and clearances, which is where our crews focus." },
    { q: "Does fiber-cement need to be repainted?", a: "Far less often than wood. Factory color finishes hold for many years; if you ever want a new color, fiber-cement takes paint well. There's no rot or pest damage to chase in the meantime." },
    { q: "How much does fiber-cement siding cost?", a: "It depends on home size, profile, trim detail and any wall repairs. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does the job take?", a: "Fiber-cement is heavier and more detailed to install than vinyl, so it can take a bit longer — typically several days to a week depending on home size. We give you a firm schedule before we start." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Insulated Siding", href: "/siding/insulated-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free fiber-cement siding estimate.",
  ctaText:
    "Tell us about your home and we'll schedule a free, no-pressure on-site visit with fiber-cement samples in hand.",
};

export const soffitFasciaTrim: SubService = {
  hub: "siding",
  slug: "soffit-fascia-trim",
  activeNav: "exteriors",

  seoTitle:
    "Soffit, Fascia & Trim in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Soffit, fascia and exterior trim across Levittown, Bucks County & South Jersey — ventilated soffit, aluminum-wrapped fascia and color-matched trim that protect your eaves from moisture, rot and pests. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "soffit and fascia Levittown PA, fascia replacement Bucks County, aluminum fascia wrap Philadelphia, vinyl soffit South Jersey, exterior trim contractor, rotted fascia repair",
  canonical: "https://aviexteriors.com/siding/soffit-fascia-trim",
  ogTitle: "Soffit, Fascia & Trim | AVI Exteriors LLC",
  ogDescription:
    "Ventilated soffit, wrapped fascia and color-matched trim that protect your eaves and finish the exterior. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Soffit, Fascia & Trim",
  serviceDescription:
    "Installation and replacement of vinyl and aluminum soffit, fascia capping and exterior trim, with attic ventilation and rot repair.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Soffit, Fascia & Trim",

  eyebrow: "Siding Services — Soffit, Fascia & Trim",
  heroTitle: "Soffit, fascia and trim that protect the edges of your home.",
  heroSubhead:
    "Ventilated soffit, aluminum-wrapped fascia and color-matched trim — the details that keep moisture, rot and pests out of your eaves and tie the whole exterior together. Installed by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "soffit & fascia — finished install",
  heroBadges: ["Ventilated Soffit", "Rot Protection", "Quality Workmanship"],
  heroStat: { num: "Maint.", numLabel: "free finish", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "The finishing details",
  overviewTitle: "The least glamorous part of your exterior — and one of the most important.",
  overviewParagraphs: [
    "Soffit and fascia live under the roofline, where most people never look — until water gets in. The fascia is the board your gutters hang from; the soffit is the underside of the overhang. Together they seal the gap between your roof and walls, and when they rot or sag, moisture and pests follow them straight into the attic and eaves.",
    "We replace and cap these with low-maintenance materials: ventilated vinyl or aluminum soffit panels that let the attic breathe, and custom-bent aluminum capping that wraps wood fascia so it never needs painting and won't rot again. Proper soffit ventilation also helps your attic shed heat and moisture, which protects the roof above and the insulation below.",
    "Done as part of a siding project or on their own, these details are what make an exterior look truly finished — crisp, color-matched lines around the eaves with no exposed, peeling wood. Our in-house crews handle any rot repair first, then wrap and trim it clean, finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that closes in and protects your eaves.",
  includesIntro:
    "One in-house crew repairs, wraps and finishes the whole roofline — no subcontractors.",
  includes: [
    { title: "Ventilated soffit panels", body: "Vinyl and aluminum soffit in vented and solid profiles that let the attic breathe while sealing out birds, insects and weather." },
    { title: "Aluminum fascia capping", body: "Custom-bent aluminum wrapped over fascia boards so the trim never needs painting and is sealed against rot and moisture." },
    { title: "Fascia board replacement", body: "Rotted or sagging fascia boards replaced with sound lumber before capping, so your gutters have a solid, straight surface to hang from." },
    { title: "Attic ventilation", body: "Correct intake ventilation at the soffit that helps the attic shed heat and moisture, protecting the roof deck and insulation." },
    { title: "Rot & pest repair", body: "Water-damaged wood at the eaves removed and replaced, and entry points sealed so birds and pests stay out." },
    { title: "Color-matched trim", body: "J-channel, frieze and accent trim matched to your siding for a crisp, finished line around the whole roofline." },
  ],

  processTitle: "From peeling, rotted eaves to a clean, sealed roofline.",
  processSteps: [
    { title: "Free inspection", body: "We check the soffit, fascia and eaves for rot, sagging and ventilation issues." },
    { title: "Fixed quote", body: "An itemized, no-surprises price for the repair and finish materials." },
    { title: "Repair & replace", body: "Rotted wood removed and replaced, the surface made sound and straight." },
    { title: "Wrap & ventilate", body: "Soffit and fascia capped and vented, trim finished color-matched and clean." },
    { title: "Final walkthrough", body: "We walk the finished eaves and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Soffit & Fascia FAQ",
  faqTitle: "Soffit, fascia & trim questions, answered.",
  faqIntroPrefix: "Noticed peeling paint or sagging at the eaves?",
  faqs: [
    { q: "What's the difference between soffit and fascia?", a: "Fascia is the vertical board running along the edge of the roof, where the gutters attach. Soffit is the horizontal underside of the roof overhang. Together they close in and protect the eaves; both are common spots for rot and pest entry." },
    { q: "Do I need to replace soffit and fascia, or can it be repaired?", a: "It depends on the extent of the damage. Isolated rot can be repaired and capped; widespread water damage is usually better fully replaced. Our free inspection tells you honestly which makes sense." },
    { q: "Why does soffit need to be vented?", a: "Soffit vents are the intake side of your attic ventilation. They let cool air in at the eaves so heat and moisture can escape higher up, which protects your roof, insulation and energy bills. We make sure ventilation is correct, not just sealed up." },
    { q: "Can you cap the fascia so it never needs painting again?", a: "Yes. We wrap wood fascia in custom-bent aluminum capping color-matched to your trim, so it's sealed against weather and never needs repainting." },
    { q: "Can you do this without re-siding the whole house?", a: "Absolutely — soffit, fascia and trim can be done on their own, or bundled with a siding or gutter project. We'll quote it either way." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Seamless Gutters", href: "/siding/seamless-gutters" },
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free soffit & fascia estimate.",
  ctaText:
    "Tell us what's going on at your eaves and we'll schedule a free, no-pressure inspection and itemized quote.",
};

export const seamlessGutters: SubService = {
  hub: "siding",
  slug: "seamless-gutters",
  activeNav: "exteriors",

  seoTitle:
    "Seamless Gutters in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Seamless aluminum gutters across Levittown, Bucks County & South Jersey — formed on-site for a leak-resistant fit, with matching downspouts, proper slope and optional guards. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "seamless gutters Levittown PA, gutter installation Bucks County, aluminum gutters Philadelphia, gutter replacement South Jersey, gutter guards, downspout installation",
  canonical: "https://aviexteriors.com/siding/seamless-gutters",
  ogTitle: "Seamless Gutters | AVI Exteriors LLC",
  ogDescription:
    "Seamless aluminum gutters formed on-site with matching downspouts and proper slope. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Seamless Gutters",
  serviceDescription:
    "On-site formed seamless K-style aluminum gutters, downspouts, gutter guards and proper drainage slope for residential homes.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Seamless Gutters",

  eyebrow: "Siding Services — Seamless Gutters",
  heroTitle: "Seamless gutters that move water where it belongs.",
  heroSubhead:
    "K-style aluminum gutters formed on-site to your home's exact runs — fewer seams, fewer leaks, with matching downspouts, correct slope and optional guards. Installed by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "seamless gutters — finished install",
  heroBadges: ["Formed On-Site", "Leak-Resistant", "Quality Workmanship"],
  heroStat: { num: "Seamless", numLabel: "single runs", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why seamless",
  overviewTitle: "The fewer the seams, the fewer the leaks.",
  overviewParagraphs: [
    "Sectional gutters from a store are joined every few feet, and every joint is a future leak. Seamless gutters are formed from a single coil of aluminum on-site, cut to the exact length of each run, so the only seams are at the corners and downspouts. That alone eliminates the most common cause of gutter failure and the water damage that follows.",
    "Gutters that don't work right are more than a nuisance — overflowing or leaking water rots fascia, soaks foundations and finds its way into basements. We size the gutters and downspouts to your roof's runoff, set the correct slope so water actually drains, and place downspouts to carry it well away from the house.",
    "We form and hang seamless K-style aluminum gutters in colors matched to your trim, with the option to add guards that keep leaves and debris out so you're not up a ladder every fall. It's a natural pairing with siding, soffit and fascia work, and it's all finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into gutters that actually drain.",
  includesIntro:
    "One in-house crew forms, hangs and slopes the whole system on-site — no subcontractors.",
  includes: [
    { title: "Seamless K-style gutters", body: "Aluminum gutters formed on-site in single runs, with seams only at corners and outlets for a leak-resistant fit." },
    { title: "Custom on-site forming", body: "Gutters rolled to your home's exact measurements from a continuous coil, so they fit the runs precisely with no patched-together sections." },
    { title: "Matching downspouts", body: "Downspouts sized and placed to carry water well away from the foundation, color-matched to the gutters and trim." },
    { title: "Proper slope & drainage", body: "Each run pitched correctly so water flows to the outlets instead of pooling — the difference between gutters that work and gutters that overflow." },
    { title: "Gutter guards", body: "Optional leaf and debris guards that keep the gutters flowing and cut down on seasonal cleaning." },
    { title: "Color-matched finish", body: "A range of baked-on aluminum colors matched to your fascia and trim for a clean, finished roofline." },
  ],

  processTitle: "From overflowing, leaking gutters to clean drainage.",
  processSteps: [
    { title: "Free consultation", body: "We assess the roofline, runoff and any fascia damage behind the old gutters." },
    { title: "Fixed quote", body: "An itemized, no-surprises price for gutters, downspouts and any guards." },
    { title: "Form on-site", body: "We roll the seamless gutters to your exact runs from a continuous coil." },
    { title: "Hang & slope", body: "Gutters hung with correct pitch, downspouts placed to drain away from the house." },
    { title: "Final walkthrough", body: "We check the flow and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Seamless Gutters FAQ",
  faqTitle: "Seamless gutter questions, answered.",
  faqIntroPrefix: "Tired of clogged, leaking gutters?",
  faqs: [
    { q: "Why choose seamless over sectional gutters?", a: "Seamless gutters are formed in one continuous piece per run, so there are no mid-run joints to leak, clog or pull apart. They're stronger, cleaner-looking and far less likely to fail than the sectional gutters sold in pieces." },
    { q: "Are gutter guards worth it?", a: "If you have trees nearby, usually yes. Good guards keep leaves and debris out so the gutters keep flowing and you spend a lot less time cleaning them. We'll recommend a guard suited to your roof and budget." },
    { q: "Can you match the gutters to my house?", a: "Yes — seamless aluminum comes in a wide range of baked-on colors. We match them to your fascia, trim or siding for a clean, finished look." },
    { q: "How much do seamless gutters cost?", a: "It depends on the total length, number of downspouts, stories and whether you add guards. After a free on-site visit you get an itemized, fixed quote with no surprises." },
    { q: "Do you replace rotted fascia behind old gutters?", a: "We do — we'll flag any rotted fascia when we assess the job and can replace and cap it before hanging the new gutters so they have a solid surface to mount to." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free seamless gutter estimate.",
  ctaText:
    "Tell us about your home and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const sidingRepair: SubService = {
  hub: "siding",
  slug: "siding-repair-replacement",
  activeNav: "exteriors",

  seoTitle:
    "Siding Repair & Replacement in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Siding repair and replacement across Levittown, Bucks County & South Jersey — storm, impact and moisture damage fixed, panels color-matched, or a full re-side by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "siding repair Levittown PA, siding replacement Bucks County, storm damage siding Philadelphia, siding panel replacement South Jersey, fix damaged siding, vinyl siding repair",
  canonical: "https://aviexteriors.com/siding/siding-repair-replacement",
  ogTitle: "Siding Repair & Replacement | AVI Exteriors LLC",
  ogDescription:
    "Storm, impact and moisture damage repaired and color-matched, or a full re-side by our own crews. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Siding Repair & Replacement",
  serviceDescription:
    "Repair and replacement of damaged vinyl, insulated and fiber-cement siding, including storm and moisture damage, panel matching and full re-siding.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Siding Repair & Replacement",

  eyebrow: "Siding Services — Repair & Replacement",
  heroTitle: "Siding repair and replacement that makes the damage disappear.",
  heroSubhead:
    "Cracked, loose, faded or storm-damaged siding repaired and color-matched — or fully replaced where it's past saving — by our own crews across Levittown, Bucks County and South Jersey. We fix what's failing and seal what's exposed.",
  heroPhotoLabel: "siding repair — before / after",
  heroBadges: ["Storm Damage", "Color Matching", "Licensed & Insured"],
  heroStat: { num: "Free", numLabel: "siding assessment", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Repair or replace?",
  overviewTitle: "Not every damaged wall needs a full re-side.",
  overviewParagraphs: [
    "A few cracked or blown-off panels after a storm, a section dented by a ladder, or moisture creeping in behind loose siding — these don't always mean re-siding the whole house. Often the right fix is targeted: replace the damaged panels, reseal the openings and get the wall watertight again before the damage spreads to the sheathing underneath.",
    "The catch with repairs is matching. Siding fades over the years, and discontinued colors and profiles can be hard to source. We do our best to color-match existing panels and blend repairs so they disappear into the wall — and we'll tell you honestly when a wall has faded or aged to the point that a full replacement is the smarter, better-looking call.",
    "Whether it's a single elevation or the whole home, our in-house crews handle storm, impact and moisture damage, check the sheathing and wrap behind the siding while it's open, with careful, quality workmanship throughout. If you're filing an insurance claim for storm damage, we can document the damage to support it.",
  ],

  includesEyebrow: "What we do",
  includesTitle: "Everything that goes into a lasting siding repair.",
  includesIntro:
    "From a few panels to a full elevation, one in-house crew handles it — no subcontractors.",
  includes: [
    { title: "Storm & wind damage", body: "Cracked, loose or blown-off panels after a storm replaced and resecured, with the wall sealed watertight again." },
    { title: "Panel color matching", body: "Replacement panels matched as closely as possible to your existing siding's color and profile so repairs blend in." },
    { title: "Impact & dent repair", body: "Sections damaged by ladders, equipment or debris swapped out for clean, sound panels." },
    { title: "Moisture & rot checks", body: "Sheathing and house wrap behind damaged siding inspected and repaired so hidden water damage doesn't spread." },
    { title: "Full re-side option", body: "When siding is too faded or widely damaged to patch, a clean full replacement by the same crew — often the better long-term value." },
    { title: "Insurance documentation", body: "Clear documentation of storm or impact damage to support a homeowner's insurance claim where applicable." },
  ],

  processTitle: "From damaged, leaking walls back to sealed and clean.",
  processSteps: [
    { title: "Free assessment", body: "We inspect the damage, the sheathing behind it and the rest of the siding's condition." },
    { title: "Honest quote", body: "An itemized plan — repair or replace — with a clear, no-surprises price." },
    { title: "Repair & reseal", body: "Damaged panels replaced, openings flashed and the wall made watertight." },
    { title: "Match & blend", body: "Replacements color-matched and blended into the existing wall as closely as possible." },
    { title: "Final walkthrough", body: "We walk the finished work and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Siding Repair FAQ",
  faqTitle: "Siding repair & replacement questions, answered.",
  faqIntroPrefix: "Storm or impact damage to deal with?",
  faqs: [
    { q: "Can you match my existing siding?", a: "We do our best to color-match the panel and profile, and in many cases the repair blends in well. Older siding fades and some colors are discontinued, so an exact match isn't always possible — we'll be upfront about what to expect before we start." },
    { q: "Should I repair the siding or replace all of it?", a: "If the damage is isolated and the rest of the siding is sound, a repair is usually the cheaper, smarter fix. If the siding is widely damaged, faded or aging, a full re-side often looks better and costs less over time. Our free assessment tells you honestly which applies." },
    { q: "Do you handle storm damage and insurance claims?", a: "Yes. We repair storm and wind damage and can document it clearly to support a homeowner's insurance claim. We'll walk you through what we find." },
    { q: "Is loose or cracked siding a real problem?", a: "It can be. Once water gets behind the siding it reaches the sheathing and framing, where it causes rot and mold that's far costlier to fix. Sealing it up promptly protects the wall underneath." },
    { q: "How fast can you do a siding repair?", a: "Many repairs are completed in a day or two once scheduled and materials are matched. Larger replacements take longer — we give you a firm timeline with your quote." },
  ],

  relatedTitle: "Explore more siding & exterior services",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  ctaTitle: "Get your free siding repair quote.",
  ctaText:
    "Tell us what's damaged and we'll schedule a free, no-pressure assessment and honest, itemized quote.",
};

/* ------------------------------------------------------------------ */
/* Windows & Doors sub-services                                        */
/* ------------------------------------------------------------------ */

export const replacementWindows: SubService = {
  hub: "windows",
  slug: "replacement-windows",
  activeNav: "exteriors",

  seoTitle:
    "Replacement Windows in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Energy-efficient replacement windows across Levittown, Bucks County & South Jersey — vinyl double-hung, casement, awning and slider windows installed, flashed and sealed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "replacement windows Levittown PA, window replacement Bucks County, vinyl windows Philadelphia, double-hung windows South Jersey, energy efficient windows, casement windows installer",
  canonical: "https://aviexteriors.com/windows/replacement-windows",
  ogTitle: "Replacement Windows | AVI Exteriors LLC",
  ogDescription:
    "Energy-efficient vinyl replacement windows installed, flashed and sealed by our own crews. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Replacement Windows",
  serviceDescription:
    "Installation of vinyl replacement windows in double-hung, casement, awning, slider and picture styles, with Low-E glass and proper flashing.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Replacement Windows",

  eyebrow: "Window Services — Replacement Windows",
  heroTitle: "Replacement windows that cut drafts, lower bills and last decades.",
  heroSubhead:
    "Energy-efficient vinyl windows — double-hung, casement, awning and slider styles — measured, flashed and sealed by our own crews across Levittown, Bucks County and South Jersey. Warmer rooms, lower bills, less outside noise.",
  heroPhotoLabel: "replacement windows — finished install",
  heroBadges: ["Energy Efficient", "Quality Workmanship", "Clean Install"],
  heroStat: { num: "1,200+", numLabel: "windows installed", sub: "Low-E", subLabel: "glass options" },

  overviewEyebrow: "Why replace",
  overviewTitle: "Old windows are where your heating dollars escape.",
  overviewParagraphs: [
    "Single-pane and worn-out windows leak air around the sash and conduct heat straight through the glass — which is why drafty rooms and high winter bills so often trace back to them. Modern replacement windows use insulated double-pane glass, Low-E coatings and tight weatherstripping to keep conditioned air inside, so rooms hold their temperature and the furnace runs less.",
    "We install energy-efficient vinyl windows in every common style — double-hung with tilt-in sashes for easy cleaning, crank-out casements and awnings that seal tight, and smooth-gliding sliders — sized to your existing openings. Vinyl frames never need painting, won't rot or corrode, and come in finishes that suit any home across Bucks County and South Jersey.",
    "A window only performs as well as its install. Our in-house crews measure every opening precisely, set the window plumb and level, then flash, insulate and seal it against air and water — the steps that separate a window that lasts decades from one that leaks in a year. It's all backed by manufacturer glass and frame warranties plus our careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Every replacement window style, installed right.",
  includesIntro:
    "From a single opening to the whole home, one in-house crew handles it — no subcontractors.",
  includes: [
    { title: "Double-hung windows", body: "Vinyl double-hung windows with tilt-in sashes for easy cleaning — the most popular, versatile style for homes across Lower Bucks." },
    { title: "Casement & awning windows", body: "Crank-out casement and top-hinged awning windows that seal tighter than sliding styles — ideal over sinks, counters and for maximum ventilation." },
    { title: "Slider & picture windows", body: "Smooth-gliding horizontal sliders and fixed picture windows that bring in light and views with a clean, low-profile frame." },
    { title: "Low-E insulated glass", body: "Double-pane insulated glass with Low-E coatings that block UV and reduce heat transfer while keeping rooms bright." },
    { title: "Energy-efficient vinyl frames", body: "Insulated, maintenance-free vinyl frames that never need painting and won't rot, warp or corrode." },
    { title: "Proper flashing & sealing", body: "Every window shimmed plumb, insulated and flashed against air and water — the install details that make the difference long-term." },
  ],

  processTitle: "From drafty old windows to warm, quiet rooms.",
  processSteps: [
    { title: "Free consultation", body: "We assess your existing windows, discuss styles and your energy goals." },
    { title: "Precise measurements", body: "We measure every opening to the fraction so each window arrives ready to fit." },
    { title: "Fixed quote", body: "An itemized price with product specs — no surprises when the order arrives." },
    { title: "Clean install", body: "Drop cloths in, old windows out, new ones shimmed, flashed and sealed." },
    { title: "Final walkthrough", body: "We demo operation, check every seal and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Replacement Windows FAQ",
  faqTitle: "Replacement window questions, answered.",
  faqIntroPrefix: "Weighing a window replacement?",
  faqs: [
    { q: "Will new windows really lower my energy bills?", a: "Energy-efficient double-pane windows with Low-E glass significantly reduce drafts and heat transfer. Most homeowners replacing old single-pane windows notice a difference in comfort right away and lower heating and cooling costs over time. The exact savings depend on your home and what you're replacing." },
    { q: "Single, double or triple pane — which do I need?", a: "Double-pane is the standard for most Pennsylvania homes — a strong balance of efficiency and cost. Triple-pane is worth considering for rooms facing prevailing winds or for maximum noise reduction. We'll recommend what fits your home and budget." },
    { q: "How much does window replacement cost?", a: "It depends on the number of windows, styles and glass package. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing options." },
    { q: "How long does the installation take?", a: "Most full-home replacements are done in one to two days. A few windows often finish in a single morning with minimal disruption." },
    { q: "Do I have to replace every window at once?", a: "No. Many homeowners start with the worst rooms — the draftiest or most weathered — and do the rest in phases. We'll quote it whichever way you prefer." },
    { q: "What coverage comes with new windows?", a: "We stand behind our workmanship with careful, code-correct installation, and the windows carry manufacturer warranties on frames and glass — we'll walk you through the specific coverage before you sign." },
  ],

  relatedTitle: "Explore more windows & doors",
  related: [
    { label: "Bay & Bow Windows", href: "/windows/bay-bow-windows" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  ctaTitle: "Get your free window replacement estimate.",
  ctaText:
    "Tell us about your windows and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const bayBowWindows: SubService = {
  hub: "windows",
  slug: "bay-bow-windows",
  activeNav: "exteriors",

  seoTitle:
    "Bay & Bow Windows in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Bay and bow window installation across Levittown, Bucks County & South Jersey — projecting windows that add light, space and architectural character, framed and insulated by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "bay windows Levittown PA, bow windows Bucks County, bay window installation Philadelphia, garden window South Jersey, window replacement, projecting windows",
  canonical: "https://aviexteriors.com/windows/bay-bow-windows",
  ogTitle: "Bay & Bow Windows | AVI Exteriors LLC",
  ogDescription:
    "Projecting bay and bow windows that add light, space and character, framed and insulated by our own crews. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Bay & Bow Windows",
  serviceDescription:
    "Installation of projecting bay, bow and garden windows, including framing, insulation, roofing and trim to match the home's exterior.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Bay & Bow Windows",

  eyebrow: "Window Services — Bay & Bow",
  heroTitle: "Bay & bow windows that add light, space and character.",
  heroSubhead:
    "Projecting bay and bow windows that open up a room, pull in daylight from three angles and add real architectural interest — framed, insulated and trimmed to match your home by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "bay window — finished install",
  heroBadges: ["Custom Framed", "Energy Efficient", "Quality Workmanship"],
  heroStat: { num: "3-angle", numLabel: "light & views", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why bay & bow",
  overviewTitle: "A window that makes a room feel bigger.",
  overviewParagraphs: [
    "Bay and bow windows do something a flat window can't: they project out from the wall, drawing in light and views from multiple angles and creating a pocket of space inside — a window seat, a reading nook, a sunlit spot for plants. They're the upgrade that changes how a whole room feels, and they add real curb appeal and resale value from the outside.",
    "A bay window is typically three windows angled out, often with a fixed picture window flanked by operable double-hungs or casements; a bow window curves more gently across four or more units for a softer, rounded projection. We'll help you choose the configuration, glass and operability that fit the room and the wall.",
    "These windows live or die on the install, because they carry their own small roof and structure. Our in-house crews build and insulate the seat and head, flash and roof the projection so it sheds water, and trim it into your siding cleanly — so it's solid, watertight and energy-efficient, finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything a projecting window needs to last.",
  includesIntro:
    "One in-house crew frames, roofs, insulates and trims the whole projection — no subcontractors.",
  includes: [
    { title: "Bay windows", body: "Three-unit projecting windows — usually a fixed center flanked by operable double-hungs or casements — that create a window seat and pull in light." },
    { title: "Bow windows", body: "Gently curved windows of four or more units for a softer, rounded projection and a panoramic feel." },
    { title: "Garden windows", body: "Small projecting windows, often over a kitchen sink, with glass shelves and side vents — a sunny spot for herbs and plants." },
    { title: "Insulated seat & head", body: "The bench and head of the projection framed and insulated so the new space stays comfortable and energy-efficient year-round." },
    { title: "Roofing & flashing", body: "A properly built, flashed and roofed projection that sheds water and ties cleanly into the wall above." },
    { title: "Matching exterior trim", body: "Trim, soffit and siding wrapped around the projection to match your home's existing exterior exactly." },
  ],

  processTitle: "From a flat wall to a bright, projecting feature.",
  processSteps: [
    { title: "Free consultation", body: "We look at the room and wall and review bay, bow and garden configurations." },
    { title: "Precise measurements", body: "We measure the opening and plan the framing, seat and roof of the projection." },
    { title: "Fixed quote", body: "An itemized price with your chosen units and glass — no surprises." },
    { title: "Build & install", body: "We frame, insulate, roof, flash and trim the window in clean and watertight." },
    { title: "Final walkthrough", body: "We demo operation, check every seal and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Bay & Bow FAQ",
  faqTitle: "Bay & bow window questions, answered.",
  faqIntroPrefix: "Picturing more light and space?",
  faqs: [
    { q: "What's the difference between a bay and a bow window?", a: "A bay window is usually three units set at sharp angles, often with a large fixed center window — it projects boldly and creates a defined seat. A bow window curves gently across four or more equal units for a softer, rounded look. We'll help you pick the right one for the room and wall." },
    { q: "Can I replace a flat window with a bay or bow?", a: "In most cases, yes — though it involves more than a like-for-like swap because the projection needs framing, a small roof and flashing. We'll assess the wall and opening and tell you what's involved before you commit." },
    { q: "Are bay and bow windows energy-efficient?", a: "They are when built right. We insulate the seat and head and use Low-E insulated glass, so a well-installed projection performs like the rest of your windows. Poorly installed ones are a common source of drafts — which is why the install matters." },
    { q: "Do they need their own roof?", a: "Yes — the projection has a small roof cap that has to be flashed and tied into the wall to stay watertight. We build and finish it as part of the install so water can't get in." },
    { q: "How much do bay and bow windows cost?", a: "They cost more than a standard flat window because of the units, framing and roofing involved. After a free on-site visit you get an itemized, fixed quote — and we offer financing options." },
  ],

  relatedTitle: "Explore more windows & doors",
  related: [
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  ctaTitle: "Get your free bay or bow window estimate.",
  ctaText:
    "Tell us about the room and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const entryDoors: SubService = {
  hub: "windows",
  slug: "entry-doors",
  activeNav: "exteriors",

  seoTitle:
    "Entry Door Installation in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Entry door installation across Levittown, Bucks County & South Jersey — steel, fiberglass and composite front doors with sidelights and secure locking, installed level and sealed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "entry door installation Levittown PA, front door replacement Bucks County, fiberglass entry door Philadelphia, steel door South Jersey, exterior door installer, door with sidelights",
  canonical: "https://aviexteriors.com/windows/entry-doors",
  ogTitle: "Entry Doors | AVI Exteriors LLC",
  ogDescription:
    "Steel, fiberglass and composite entry doors with sidelights and secure locking, installed level and sealed. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Entry Doors",
  serviceDescription:
    "Installation of steel, fiberglass and composite entry doors with sidelights, transoms, multipoint locking and weather sealing.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Entry Doors",

  eyebrow: "Door Services — Entry Doors",
  heroTitle: "Entry doors that boost curb appeal, security and comfort.",
  heroSubhead:
    "Steel, fiberglass and composite front doors with insulated cores, secure locking and matching sidelights — installed level, plumb and sealed against the weather by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "entry door — finished install",
  heroBadges: ["Insulated Core", "Secure Locking", "Quality Workmanship"],
  heroStat: { num: "Energy", numLabel: "efficient cores", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why replace",
  overviewTitle: "Your front door does more than open and close.",
  overviewParagraphs: [
    "The front door is the first thing visitors see and one of the biggest single statements your home's exterior makes — but an old, drafty door is also a security weak point and an energy leak. A new insulated entry door upgrades all three at once: curb appeal, comfort and the confidence of solid, modern locking.",
    "We install steel, fiberglass and composite doors, each with a foam-insulated core that stops the drafts a hollow or worn door lets through. Steel is tough and budget-friendly; fiberglass resists dents and can mimic real wood grain; composite blends strength and looks. Add sidelights, a transom or decorative glass and the whole entry changes character.",
    "A door that sticks, drafts or doesn't latch right is almost always an install problem, not a door problem. Our in-house crews set every door level and plumb in a properly prepped opening, adjust the strike and multipoint hardware, and seal and weatherstrip it tight — so it swings true, locks solid and keeps the weather out, finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into a solid entry.",
  includesIntro:
    "One in-house crew sets, seals and tunes the whole door — no subcontractors.",
  includes: [
    { title: "Steel entry doors", body: "Tough, budget-friendly insulated steel doors with secure cores — a strong, energy-efficient upgrade for any home." },
    { title: "Fiberglass entry doors", body: "Dent- and weather-resistant fiberglass doors that can mimic real wood grain without the warping, cracking or repainting." },
    { title: "Composite & wood-look doors", body: "Composite doors that blend the strength of steel with the warmth of wood for a premium, low-maintenance entry." },
    { title: "Sidelights & transoms", body: "Glass sidelights and transoms that flood the entry with light and give the front of the home a finished, custom look." },
    { title: "Multipoint & secure locking", body: "Modern deadbolts and multipoint locking hardware set and aligned for solid, secure operation." },
    { title: "Sealing & weatherstripping", body: "Doors set level and plumb, then sealed and weatherstripped against drafts and water for tight, quiet operation." },
  ],

  processTitle: "From a drafty old door to a solid, secure entry.",
  processSteps: [
    { title: "Free consultation", body: "We review your entry, door styles, glass and hardware options." },
    { title: "Precise measurements", body: "We measure the opening so the new door and frame fit correctly." },
    { title: "Fixed quote", body: "An itemized price for your chosen door and hardware — no surprises." },
    { title: "Clean install", body: "Old door out, new one set level and plumb, sealed, weatherstripped and adjusted." },
    { title: "Final walkthrough", body: "We demo operation and locking and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Entry Doors FAQ",
  faqTitle: "Entry door questions, answered.",
  faqIntroPrefix: "Thinking about a new front door?",
  faqs: [
    { q: "Steel, fiberglass or composite — which is best?", a: "Steel is the toughest for the money and very secure; fiberglass resists dents and weather and can look like real wood; composite blends strength and warmth at a premium. We'll match the door to your priorities — security, looks, budget — and your home's style." },
    { q: "Will a new entry door help with drafts and energy bills?", a: "Yes. Modern doors have insulated cores and tight weatherstripping that stop the air leaks common around old doors, so the entry is more comfortable and your heating and cooling work less." },
    { q: "Can you add sidelights or glass to my entry?", a: "If the opening allows, yes — sidelights, transoms and decorative glass are popular ways to add light and character. We'll measure and tell you what fits your wall." },
    { q: "How secure are the new doors?", a: "Very — we install solid insulated doors with modern deadbolts and multipoint locking, properly aligned to the strike. A correctly hung, well-locked door is far more secure than a worn one in a loose frame." },
    { q: "How long does an entry door installation take?", a: "Most entry doors are installed in a single day. Larger units with sidelights or transoms can take a bit longer — we give you a firm timeline with your quote." },
  ],

  relatedTitle: "Explore more windows & doors",
  related: [
    { label: "Storm Doors", href: "/windows/storm-doors" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  ctaTitle: "Get your free entry door estimate.",
  ctaText:
    "Tell us about your entry and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const patioSlidingDoors: SubService = {
  hub: "windows",
  slug: "patio-sliding-doors",
  activeNav: "exteriors",

  seoTitle:
    "Patio & Sliding Doors in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Patio and sliding door installation across Levittown, Bucks County & South Jersey — energy-efficient sliding and French patio doors with Low-E glass and secure locking, installed and sealed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "patio doors Levittown PA, sliding glass door Bucks County, French doors Philadelphia, patio door replacement South Jersey, sliding patio door installer, energy efficient patio door",
  canonical: "https://aviexteriors.com/windows/patio-sliding-doors",
  ogTitle: "Patio & Sliding Doors | AVI Exteriors LLC",
  ogDescription:
    "Energy-efficient sliding and French patio doors with Low-E glass and secure locking, installed and sealed by our own crews. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Patio & Sliding Doors",
  serviceDescription:
    "Installation of sliding glass and French patio doors with Low-E insulated glass, multipoint locking and proper flashing and sealing.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Patio & Sliding Doors",

  eyebrow: "Door Services — Patio & Sliding Doors",
  heroTitle: "Patio doors that open your home to the backyard.",
  heroSubhead:
    "Energy-efficient sliding and French patio doors with Low-E insulated glass, smooth hardware and secure locking — sized, flashed and sealed by our own crews across Levittown, Bucks County and South Jersey to stop the drafts old patio doors let in.",
  heroPhotoLabel: "patio door — finished install",
  heroBadges: ["Low-E Glass", "Smooth & Secure", "Quality Workmanship"],
  heroStat: { num: "Low-E", numLabel: "insulated glass", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why replace",
  overviewTitle: "The biggest piece of glass in the house should seal tight.",
  overviewParagraphs: [
    "A patio door is a wall of glass that slides or swings — which makes it one of the best features in a house and, when it's old, one of the worst air leaks. Worn rollers, failed seals and single-pane glass turn an old patio door into a draft you feel across the whole family room every winter. A new one fixes the comfort and the curb-to-yard connection at the same time.",
    "We install sliding patio doors with smooth-gliding, low-maintenance hardware and French patio doors that swing for a more classic look — both with Low-E insulated glass that cuts heat transfer and UV. Vinyl and aluminum frames hold up to weather without warping, and modern multipoint locking makes a big glass door genuinely secure.",
    "Patio doors are large and heavy, so the install is everything: the opening has to be square, the door set plumb, and the sill flashed so water drains out, not in. Our in-house crews size, set and seal the door correctly — no sticking, no drafts, no leaks — with careful, quality workmanship throughout.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Everything that goes into a tight, smooth patio door.",
  includesIntro:
    "One in-house crew sizes, sets, flashes and seals the whole door — no subcontractors.",
  includes: [
    { title: "Sliding patio doors", body: "Smooth-gliding sliding glass doors with low-maintenance rollers and a low-profile track — the space-saving classic for backyard access." },
    { title: "French patio doors", body: "Hinged, swing-open French doors for a more traditional look, with multipoint locking and the option of an active or fixed panel." },
    { title: "Low-E insulated glass", body: "Double-pane glass with Low-E coatings that block UV and reduce heat transfer across the largest pane in the room." },
    { title: "Smooth, secure hardware", body: "Quality rollers, handles and multipoint locking that glide easily and lock solidly for everyday use and security." },
    { title: "Proper sill flashing", body: "The sill and opening flashed so water drains away from the house — the detail that stops the leaks common in old patio doors." },
    { title: "Screens & finishes", body: "Matching gliding or retractable screens and frame finishes that suit the room and the exterior." },
  ],

  processTitle: "From a leaky old slider to a tight, smooth door.",
  processSteps: [
    { title: "Free consultation", body: "We assess the existing door and opening and review sliding vs French options." },
    { title: "Precise measurements", body: "We measure the opening so the new door fits square and seals correctly." },
    { title: "Fixed quote", body: "An itemized price for your chosen door and glass — no surprises." },
    { title: "Clean install", body: "Old door out, new one set plumb, flashed at the sill and sealed tight." },
    { title: "Final walkthrough", body: "We demo operation and locking and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Patio Doors FAQ",
  faqTitle: "Patio & sliding door questions, answered.",
  faqIntroPrefix: "Feeling a draft from the patio door?",
  faqs: [
    { q: "Sliding or French patio door — which should I pick?", a: "Sliding doors save space since nothing swings into the room and they're easy to operate — great for tight spots. French doors swing open for a wider, more traditional look and a bigger clear opening. We'll match it to your room and how you use the space." },
    { q: "Will a new patio door stop the draft?", a: "Yes — old patio doors leak around worn seals and rollers and through single-pane glass. A new door with Low-E insulated glass, fresh weatherstripping and a properly flashed install seals the opening and stops the draft." },
    { q: "Are big sliding glass doors secure?", a: "Modern patio doors use multipoint locking and tempered or laminated glass options that make them far more secure than older single-latch doors. We align the hardware properly so it locks solid." },
    { q: "How much does a patio door cost?", a: "It depends on the type, size, glass package and any opening changes. After a free on-site visit you get an itemized, fixed quote with no surprises — and we offer financing." },
    { q: "How long does it take to install?", a: "Most patio door replacements are completed in a day. We give you a firm schedule with your quote." },
  ],

  relatedTitle: "Explore more windows & doors",
  related: [
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Storm Doors", href: "/windows/storm-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  ctaTitle: "Get your free patio door estimate.",
  ctaText:
    "Tell us about your space and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const stormDoors: SubService = {
  hub: "windows",
  slug: "storm-doors",
  activeNav: "exteriors",

  seoTitle:
    "Storm Door Installation in Levittown & Bucks County, PA | AVI Exteriors",
  seoDescription:
    "Storm door installation across Levittown, Bucks County & South Jersey — full-view, ventilating and retractable-screen storm doors that add insulation and protect your entry. Installed by our own crews. Licensed, insured, quality workmanship. Free estimates.",
  seoKeywords:
    "storm door installation Levittown PA, storm door Bucks County, screen door Philadelphia, full view storm door South Jersey, retractable screen door, storm door installer",
  canonical: "https://aviexteriors.com/windows/storm-doors",
  ogTitle: "Storm Doors | AVI Exteriors LLC",
  ogDescription:
    "Full-view, ventilating and retractable-screen storm doors that add insulation and protect your entry. Free estimates across Lower Bucks & South Jersey.",
  serviceType: "Storm Doors",
  serviceDescription:
    "Installation of full-view, ventilating and retractable-screen storm and screen doors in aluminum and steel, fitted to existing entry doors.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Storm Doors",

  eyebrow: "Door Services — Storm Doors",
  heroTitle: "Storm doors that protect your entry and let the breeze in.",
  heroSubhead:
    "Full-view, ventilating and retractable-screen storm doors in aluminum and steel — a fast, affordable upgrade that adds a layer of insulation, protects your entry door and lets you open up for fresh air. Installed by our own crews across Levittown, Bucks County and South Jersey.",
  heroPhotoLabel: "storm door — finished install",
  heroBadges: ["Added Insulation", "Fresh-Air Ventilation", "Quality Workmanship"],
  heroStat: { num: "Fast", numLabel: "1-day upgrade", sub: "In-house", subLabel: "crews" },

  overviewEyebrow: "Why a storm door",
  overviewTitle: "The small upgrade that does a lot of jobs.",
  overviewParagraphs: [
    "A storm door is one of the highest-value, lowest-cost exterior upgrades there is. It adds an insulating air gap in front of your entry door to cut drafts in winter, swaps to a screen so you can pull in a breeze in summer, and shields your expensive entry door from sun, rain and wear — all for a fraction of the cost of a new front door.",
    "We install full-view doors that show off the entry door behind them, ventilating doors with sliding or retractable screens for airflow, and heavier-duty models for high-traffic entries. Aluminum and steel frames in a range of finishes match the door and trim, with self-closers, secure latches and pet-friendly options available.",
    "The fit is what makes a storm door feel solid instead of flimsy. Our in-house crews size the door to the opening, hang it square so it closes flush and latches cleanly, and adjust the closer so it doesn't slam or drift — a small job done right, finished with careful, quality workmanship.",
  ],

  includesEyebrow: "What we install",
  includesTitle: "Every storm door style, fitted square.",
  includesIntro:
    "One in-house crew sizes, hangs and tunes the door to your opening — no subcontractors.",
  includes: [
    { title: "Full-view storm doors", body: "Glass-forward doors that showcase the entry door behind them, often with interchangeable or retractable screen panels." },
    { title: "Ventilating storm doors", body: "Doors with sliding or self-storing screens so you can open the glass for fresh air without swapping panels by season." },
    { title: "Retractable-screen doors", body: "Screens that roll away out of sight when you want the glass, and deploy when you want the breeze — clean and convenient." },
    { title: "Aluminum & steel frames", body: "Durable, low-maintenance frames in finishes matched to your entry door and trim for a coordinated look." },
    { title: "Self-closers & secure latches", body: "Adjustable closers that shut the door gently and secure latches and deadbolts for everyday convenience and security." },
    { title: "Precise, square fit", body: "Doors sized and hung square to the opening so they close flush, latch cleanly and don't drag or gap." },
  ],

  processTitle: "From an exposed entry to a protected, breezy doorway.",
  processSteps: [
    { title: "Free consultation", body: "We look at your entry and review full-view, ventilating and screen options." },
    { title: "Precise measurements", body: "We measure the opening so the storm door fits square and closes flush." },
    { title: "Fixed quote", body: "An itemized price for your chosen door and hardware — no surprises." },
    { title: "Clean install", body: "Door hung square, closer and latch adjusted, sealed to the opening." },
    { title: "Final walkthrough", body: "We demo operation and make sure the finished work meets your expectations." },
  ],

  faqEyebrow: "Storm Doors FAQ",
  faqTitle: "Storm door questions, answered.",
  faqIntroPrefix: "Thinking about adding a storm door?",
  faqs: [
    { q: "Does a storm door actually save energy?", a: "It helps. A storm door adds an insulating pocket of air in front of your entry door, which reduces drafts and heat loss in winter and heat gain in summer. It also protects the entry door itself, extending its life." },
    { q: "Full-view or ventilating — what's the difference?", a: "A full-view door is mostly glass to show off the entry door, with screens you swap in seasonally or retract. A ventilating door has built-in sliding or self-storing screens so you can switch between glass and screen any time without storing panels. We'll match it to how you'll use it." },
    { q: "Can a storm door work with my existing entry door?", a: "In almost all cases, yes — storm doors mount to the existing door frame and come in standard sizes we fit to your opening. We measure to make sure it closes flush and latches cleanly." },
    { q: "Will it slam or get blown open in wind?", a: "Not when it's installed right. We fit an adjustable closer and, where helpful, a wind chain or hold-open so the door shuts gently and resists gusts." },
    { q: "How long does it take to install a storm door?", a: "Most storm doors are installed in a single visit, often within a few hours. We give you a firm schedule with your quote." },
  ],

  relatedTitle: "Explore more windows & doors",
  related: [
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  ctaTitle: "Get your free storm door estimate.",
  ctaText:
    "Tell us about your entry and we'll schedule a free, no-pressure on-site visit and itemized quote.",
};

export const allSubServices: Record<string, SubService> = {
  [compositeDecking.slug]: compositeDecking,
  [customDeckBuilding.slug]: customDeckBuilding,
  [deckRepair.slug]: deckRepair,
  [deckStaining.slug]: deckStaining,
  [deckRailing.slug]: deckRailing,
  [pergolas.slug]: pergolas,
  [fencing.slug]: fencing,
  [vinylSiding.slug]: vinylSiding,
  [insulatedSiding.slug]: insulatedSiding,
  [fiberCementSiding.slug]: fiberCementSiding,
  [soffitFasciaTrim.slug]: soffitFasciaTrim,
  [seamlessGutters.slug]: seamlessGutters,
  [sidingRepair.slug]: sidingRepair,
  [replacementWindows.slug]: replacementWindows,
  [bayBowWindows.slug]: bayBowWindows,
  [entryDoors.slug]: entryDoors,
  [patioSlidingDoors.slug]: patioSlidingDoors,
  [stormDoors.slug]: stormDoors,
};
