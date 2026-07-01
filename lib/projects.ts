import type { Testimonial } from "./types";

/**
 * Project case-study (SEO) pages: each project card in a hub page's "Recent
 * projects" grid (lib/services.ts -> projects) can get its own keyword-targeted
 * case-study page at /<hub>/projects/<slug>. They share
 * components/ProjectPage.tsx for layout and the data below for copy.
 *
 * To publish a project page: add an entry here and set the matching project's
 * `slug` in lib/services.ts (the hub card then links to it automatically).
 */

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectData {
  // routing
  hub: "decks" | "siding" | "windows";
  slug: string; // url segment under /<hub>/projects/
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
  eyebrow: string; // e.g. "Siding project"
  location: string; // "Levittown, PA"
  title: string; // h1
  heroSubhead: string;
  tags: string[];
  heroPhotoLabel: string;
  heroStat: { num: string; numLabel: string; sub: string; subLabel: string };

  // quick facts (sidebar)
  factsTitle: string;
  facts: ProjectFact[];

  // story prose
  overviewEyebrow: string;
  overviewTitle: string;
  challengeTitle: string;
  challengeBody: string;
  solutionTitle: string;
  solutionBody: string;
  resultTitle: string;
  resultBody: string;

  // before / after gallery
  galleryEyebrow: string;
  galleryTitle: string;
  galleryIntro: string;
  gallery: { label: string; tag: string; caption: string; src?: string }[];

  // materials & scope
  materialsEyebrow: string;
  materialsTitle: string;
  materialsIntro: string;
  materials: { title: string; body: string }[];

  // location / service-area SEO prose
  areaTitle: string;
  areaParagraphs: string[];

  // testimonial
  testimonial: Testimonial;

  // related internal links (existing sibling pages on the same hub)
  relatedTitle: string;
  related: { label: string; href: string }[];

  // closing CTA (links to the hub estimate form)
  formTitle: string;
  formSubhead: string;
}

export const fullHomeVinylReSide: ProjectData = {
  hub: "siding",
  slug: "full-home-vinyl-re-side",
  activeNav: "exteriors",

  seoTitle:
    "Full-Home Vinyl Siding Replacement in Levittown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors re-sided a Levittown, PA home in CertainTeed double-4 vinyl in three days — tear-off, house wrap, new trim and seamless gutters. Photos, materials and the full story. Free siding estimates across Bucks County.",
  seoKeywords:
    "vinyl siding Levittown PA, full home re-side Bucks County, CertainTeed vinyl siding installer, house re-siding project Levittown, vinyl siding replacement Bucks County PA",
  canonical: "https://aviexteriors.com/siding/projects/full-home-vinyl-re-side",
  ogTitle: "Full-Home Vinyl Re-Side · Levittown, PA | AVI Exteriors",
  ogDescription:
    "A tired 1950s Levittown home re-sided clean and square in CertainTeed double-4 vinyl — see the before/after, materials and three-day timeline.",
  serviceType: "Vinyl Siding Installation",
  serviceDescription:
    "Full-home vinyl siding replacement with tear-off, house wrap, custom-bent trim and seamless gutters in Levittown and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Full-Home Vinyl Re-Side · Levittown",

  eyebrow: "Siding project",
  location: "Levittown, PA",
  title: "Full-home vinyl re-side that took a tired Levittown rancher back to new.",
  heroSubhead:
    "A 1950s Levittown home with faded, brittle 30-year-old siding got a complete exterior reset — full tear-off down to the sheathing, fresh house wrap, CertainTeed double-4 vinyl, custom-bent trim and matching seamless gutters. Start to finish in three working days, by our own crew.",
  tags: ["Vinyl", "Full home", "Tear-off", "Seamless gutters"],
  heroPhotoLabel: "after — full-home vinyl re-side",
  heroStat: { num: "3 days", numLabel: "start to finish", sub: "30-yr", subLabel: "material warranty" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Levittown, PA 19054" },
    { label: "Home type", value: "1950s single-story Levittowner" },
    { label: "Scope", value: "Full-home re-side + trim + gutters" },
    { label: "Siding", value: "CertainTeed Monogram double-4, Dutch lap" },
    { label: "Color", value: "Granite Gray with white trim" },
    { label: "Underlayment", value: "House wrap + foam backerboard" },
    { label: "Timeline", value: "3 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From brittle, faded panels to a crisp, weather-tight exterior.",
  challengeTitle: "The challenge",
  challengeBody:
    "The original aluminum-and-early-vinyl siding had chalked, cracked and pulled loose in spots after three decades of Bucks County winters. Behind it the crew found tired house wrap, gaps around windows and two areas of soft sheathing where moisture had been getting in. The homeowners wanted a clean, modern look that would hold its color — and they wanted the work done without their yard and landscaping getting torn up.",
  solutionTitle: "What we did",
  solutionBody:
    "We stripped the home to the sheathing, replaced the two soft sections of plywood, then wrapped the whole house in fresh weather-resistant barrier and taped every seam. New CertainTeed Monogram double-4 Dutch-lap vinyl went up clean and square in Granite Gray, with foam backerboard behind it for a flatter face and a little extra insulation. We custom-bent fresh aluminum trim around every window and door, wrapped the fascia, installed ventilated soffit, and finished with color-matched seamless K-style gutters and downspouts.",
  resultTitle: "The result",
  resultBody:
    "A 1950s rancher that now reads as a fully refreshed, low-maintenance home — no painting, no rot, color guaranteed for 30 years. The homeowners reported a noticeably quieter, less drafty interior, and the property was left spotless: landscaping protected throughout, every nail and offcut hauled away the same day.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Tear-off, house wrap, new vinyl and finished trim — the same Levittown home through each stage of the re-side.",
  gallery: [
    { src: "/siding/1 siding/1.webp", label: "after — full-home vinyl re-side", tag: "After", caption: "New CertainTeed double-4 vinyl in Granite Gray with crisp white trim." },
    { src: "/siding/1 siding/2.webp", label: "after — front elevation", tag: "After", caption: "Clean, square lines down every run — no waves, no gaps." },
    { src: "/siding/1 siding/3.webp", label: "detail — window trim & wrap", tag: "Detail", caption: "Custom-bent aluminum trim wrapped tight around every window." },
    { src: "/siding/1 siding/4.webp", label: "detail — seamless gutters", tag: "Detail", caption: "Color-matched seamless K-style gutters and downspouts." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this re-side.",
  materialsIntro:
    "Premium, color-through products installed over a properly prepped wall — the part you don't see is what makes the part you do see last.",
  materials: [
    { title: "CertainTeed Monogram vinyl", body: "Double-4 Dutch-lap panels in Granite Gray — thick, rigid and color-through, backed by a lifetime-limited manufacturer warranty against fading and cracking." },
    { title: "House wrap + foam backer", body: "Full weather-resistant barrier with taped seams, plus contoured foam backerboard for a flatter face, quieter walls and a small R-value bump." },
    { title: "Custom-bent aluminum trim", body: "Fresh fascia capping, J-channel and window wraps bent on-site to match — factory colors that hold for decades and seal out moisture." },
    { title: "Seamless K-style gutters", body: "On-site formed seamless gutters with matching downspouts and proper slope — fewer seams, fewer leaks, color-matched to the new trim." },
  ],

  areaTitle: "Vinyl siding replacement in Levittown & Lower Bucks County",
  areaParagraphs: [
    "Levittown's mid-century Bucks County homes were built fast and similar, which means a lot of them are hitting the same wall at the same time: original or first-replacement siding that's now brittle, faded and letting drafts in. A full-home vinyl re-side is one of the highest-return exterior upgrades you can make here — it resets curb appeal, cuts drafts and ends the painting and patching cycle for good.",
    "AVI Exteriors is based in Levittown and re-sides homes across Lower Bucks County and South Jersey — Bristol, Fairless Hills, Yardley, Newtown, Langhorne, Bensalem and beyond. Every job is run by our own crews, with permits handled, landscaping protected and a written workmanship warranty on top of the manufacturer coverage. If your home looks like the one in this story, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Megan R.",
    tag: "Full Re-Side · Levittown, PA",
    initials: "M",
    content:
      "Our house looks brand new. The crew tore off the old siding, found a couple of soft spots we didn't know about and fixed them, and had everything back up in three days. The yard was spotless every single evening — couldn't have asked for a better experience.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "Seamless Gutters", href: "/siding/seamless-gutters" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Want a re-side like this on your home?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const jamesHardieFiberCementRefresh: ProjectData = {
  hub: "siding",
  slug: "james-hardie-fiber-cement-refresh",
  activeNav: "exteriors",

  seoTitle:
    "James Hardie Fiber-Cement Siding in Yardley, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors refreshed a Yardley, PA home with James Hardie fiber-cement lap siding — fire-resistant, color-through HardiePlank with custom trim. Photos, materials and the full story. Free siding estimates across Bucks County.",
  seoKeywords:
    "James Hardie siding Yardley PA, fiber-cement siding Bucks County, HardiePlank installer PA, fiber cement siding replacement Yardley, James Hardie contractor Bucks County",
  canonical:
    "https://aviexteriors.com/siding/projects/james-hardie-fiber-cement-refresh",
  ogTitle: "James Hardie Fiber-Cement Refresh · Yardley, PA | AVI Exteriors",
  ogDescription:
    "A center-hall colonial in Yardley refreshed in color-through James Hardie HardiePlank — see the before/after, materials and timeline.",
  serviceType: "Fiber-Cement Siding Installation",
  serviceDescription:
    "James Hardie fiber-cement lap siding with tear-off, house wrap, custom-bent trim and color-matched finishes in Yardley and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "James Hardie Fiber-Cement Refresh · Yardley",

  eyebrow: "Siding project",
  location: "Yardley, PA",
  title: "A James Hardie refresh that gave a Yardley colonial the warmth of wood — without the upkeep.",
  heroSubhead:
    "A center-hall colonial with chipped, peeling painted siding got a full reset in James Hardie HardiePlank fiber-cement — color-through boards that won't rot, burn or need repainting, finished with custom aluminum trim and a clean, classic reveal. Installed by our own crew.",
  tags: ["Fiber-cement", "James Hardie", "Tear-off", "Custom trim"],
  heroPhotoLabel: "after — James Hardie fiber-cement refresh",
  heroStat: { num: "4 days", numLabel: "start to finish", sub: "Class A", subLabel: "fire rating" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Yardley, PA 19067" },
    { label: "Home type", value: "Two-story center-hall colonial" },
    { label: "Scope", value: "Full-home re-side + trim" },
    { label: "Siding", value: "James Hardie HardiePlank lap, Cedarmill" },
    { label: "Color", value: "Arctic White with charcoal accents" },
    { label: "Underlayment", value: "House wrap + flashing detail" },
    { label: "Timeline", value: "4 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From peeling paint to a fire-resistant, color-through exterior.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home's painted wood siding had reached the end of its repaint cycle — chipping along the south wall, soft trim at the rakes and a homeowner tired of scraping and repainting every few years. They wanted the look of crisp wood lap siding permanently, plus the durability to stand up to PA storms and the occasional errant baseball.",
  solutionTitle: "What we did",
  solutionBody:
    "We removed the old wood siding and damaged trim, inspected and dried in the sheathing, and wrapped the home in a fresh weather-resistant barrier with proper flashing at every window and door. We then installed James Hardie HardiePlank lap siding in a Cedarmill texture, set to a consistent reveal with blind-nailed courses for a clean face. Custom-bent aluminum trim wrapped the windows, rakes and fascia, with charcoal accents to frame the Arctic White boards.",
  resultTitle: "The result",
  resultBody:
    "A classic colonial that now carries a maintenance-free, fire-resistant exterior with the warmth of real wood lap — color baked through the board, backed by a 15-year finish warranty and 30-year substrate warranty. No more scraping, no more repainting, and a noticeably crisper, more current look from the curb.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Tear-off, dry-in, new HardiePlank and finished trim — the same Yardley colonial through each stage of the refresh.",
  gallery: [
    { src: "/siding/2 siding/1.webp", label: "after — James Hardie fiber-cement refresh", tag: "After", caption: "James Hardie HardiePlank in Arctic White with crisp charcoal trim accents." },
    { src: "/siding/2 siding/2.webp", label: "after — side elevation", tag: "After", caption: "Consistent reveal down every course — straight, square and built to last." },
    { src: "/siding/2 siding/3.webp", label: "detail — Cedarmill texture & trim", tag: "Detail", caption: "Color-through Cedarmill boards with crisp custom trim — the warmth of wood with none of the upkeep." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this refresh.",
  materialsIntro:
    "Fire-resistant, color-through fiber-cement installed over a properly flashed wall — engineered to outlast paint cycles by decades.",
  materials: [
    { title: "James Hardie HardiePlank", body: "Cedarmill-texture fiber-cement lap siding — fire-resistant, impact-tested and color-through, backed by James Hardie's ColorPlus and substrate warranties." },
    { title: "House wrap + flashing", body: "Full weather-resistant barrier with taped seams and proper head, sill and corner flashing so water always finds its way out, not in." },
    { title: "Custom-bent aluminum trim", body: "Fresh fascia capping, rake trim and window wraps bent on-site in charcoal — factory colors that hold and seal out moisture." },
    { title: "Blind-nailed install", body: "Boards set to a consistent reveal and blind-nailed for a clean, fastener-free face that lays flat and straight down every run." },
  ],

  areaTitle: "Fiber-cement siding in Yardley & Lower Bucks County",
  areaParagraphs: [
    "Yardley's older colonials and farmhouses were largely built with painted wood siding — beautiful, but a standing commitment to scraping and repainting every few years. James Hardie fiber-cement gives you that same classic lap look permanently: color-through boards that resist fire, rot, impact and pests, with a finish warrantied for 15 years. For a lot of Bucks County homeowners it's the last siding they'll ever buy.",
    "AVI Exteriors is based in Levittown and installs James Hardie and other fiber-cement products across Lower Bucks County and South Jersey — Yardley, Newtown, Washington Crossing, Langhorne, Morrisville and beyond. Every job is run by our own crews, with permits handled, landscaping protected and a written workmanship warranty on top of the manufacturer coverage. If your painted siding is due, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "David K.",
    tag: "Fiber-Cement Refresh · Yardley, PA",
    initials: "D",
    content:
      "We were done repainting every few years. AVI walked us through the Hardie options, handled the permit and had the whole house re-sided in four days. It looks like real wood lap but we'll never paint it again. Clean crew, fair price.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Want a fiber-cement refresh like this on your home?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const insulatedSidingTrim: ProjectData = {
  hub: "siding",
  slug: "insulated-siding-trim",
  activeNav: "exteriors",

  seoTitle:
    "Insulated Siding & Trim in Newtown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors re-sided a Newtown, PA home in foam-backed insulated vinyl with new trim — warmer, quieter walls and a flatter, dent-resistant face. Photos, materials and the full story. Free siding estimates across Bucks County.",
  seoKeywords:
    "insulated siding Newtown PA, foam-backed siding Bucks County, insulated vinyl siding installer PA, energy efficient siding Newtown, insulated siding replacement Bucks County",
  canonical: "https://aviexteriors.com/siding/projects/insulated-siding-trim",
  ogTitle: "Insulated Siding & Trim · Newtown, PA | AVI Exteriors",
  ogDescription:
    "A drafty Newtown two-story re-sided in foam-backed insulated vinyl with new trim — see the before/after, materials and timeline.",
  serviceType: "Insulated Siding Installation",
  serviceDescription:
    "Foam-backed insulated vinyl siding with tear-off, house wrap, custom-bent trim and energy-efficient detailing in Newtown and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Insulated Siding & Trim · Newtown",

  eyebrow: "Siding project",
  location: "Newtown, PA",
  title: "Insulated siding that took the draft out of a Newtown two-story.",
  heroSubhead:
    "A 1970s two-story with thin, faded vinyl and cold, drafty walls got a full re-side in foam-backed insulated panels — adding roughly R-4, quieting the rooms and laying a flatter, dent-resistant face, finished with fresh custom trim. Installed by our own crew.",
  tags: ["Insulated", "Trim", "Energy upgrade", "Tear-off"],
  heroPhotoLabel: "after — insulated siding & trim",
  heroStat: { num: "~R-4", numLabel: "added to walls", sub: "3 days", subLabel: "start to finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Newtown, PA 18940" },
    { label: "Home type", value: "1970s two-story" },
    { label: "Scope", value: "Full-home re-side + trim" },
    { label: "Siding", value: "Foam-backed insulated vinyl, double-4" },
    { label: "Color", value: "Sandstone with white trim" },
    { label: "R-value", value: "~R-4 contoured foam backing" },
    { label: "Timeline", value: "3 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From thin, drafty panels to warmer, quieter walls.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home's original builder-grade vinyl was thin, wavy and doing nothing for comfort — the homeowners noticed cold exterior walls in winter, road and wind noise, and a face full of dents and ripples. They wanted a re-side that actually improved how the house felt to live in, not just how it looked.",
  solutionTitle: "What we did",
  solutionBody:
    "We stripped the old vinyl, wrapped the home in a fresh weather-resistant barrier and installed foam-backed insulated double-4 panels in Sandstone. The contoured foam fills the gap behind each panel, adding roughly R-4 of continuous insulation, deadening outside noise and supporting the panel so it lays flat and resists dents. We custom-bent fresh white trim around every opening and finished the eaves with matching soffit and fascia.",
  resultTitle: "The result",
  resultBody:
    "Warmer, quieter walls and a crisp, flat exterior that finally looks its age — in the best way. The homeowners reported noticeably less draft along the exterior rooms and a quieter interior, with a low-maintenance face that won't fade, warp or need painting, backed by a long manufacturer warranty.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Tear-off, house wrap, insulated panels and new trim — the same Newtown two-story through each stage of the re-side.",
  gallery: [
    { src: "/siding/7 siding/1.webp", label: "after — insulated siding & trim", tag: "After", caption: "Insulated double-4 vinyl with crisp white trim — flat, dent-resistant courses down every run." },
    { src: "/siding/7 siding/2.webp", label: "after — side elevation", tag: "After", caption: "Straight, even courses wrapping the home — no waves, no gaps." },
    { src: "/siding/7 siding/3.webp", label: "detail — trim & corners", tag: "Detail", caption: "Custom-bent trim wrapping every window and corner clean." },
    { src: "/siding/7 siding/4.webp", label: "after — full elevation", tag: "After", caption: "A warmer, quieter, low-maintenance exterior front to back." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this re-side.",
  materialsIntro:
    "Insulated, color-through panels installed over a properly prepped wall — comfort and curb appeal in one upgrade.",
  materials: [
    { title: "Foam-backed insulated vinyl", body: "Double-4 panels with contoured EPS foam backing adding roughly R-4 — color-through, dent-resistant and backed by a lifetime-limited manufacturer warranty." },
    { title: "House wrap barrier", body: "Full weather-resistant barrier with taped seams behind the foam for a complete, drainable wall assembly." },
    { title: "Custom-bent aluminum trim", body: "Fresh fascia capping, J-channel and window wraps bent on-site in white — factory colors that hold for decades and seal out moisture." },
    { title: "Ventilated soffit & fascia", body: "Matching ventilated soffit and capped fascia to keep the eaves breathing and protected from moisture and pests." },
  ],

  areaTitle: "Insulated siding in Newtown & Lower Bucks County",
  areaParagraphs: [
    "A lot of Newtown and Bucks County homes from the '60s and '70s were sided in thin builder-grade vinyl over uninsulated walls — fine for looks at first, but cold, noisy and prone to denting over time. Foam-backed insulated siding is one of the few exterior upgrades that improves comfort and curb appeal at once: it adds continuous R-value, quiets the home and lays a flatter, more durable face that resists impacts and warping.",
    "AVI Exteriors is based in Levittown and installs insulated siding across Lower Bucks County and South Jersey — Newtown, Yardley, Langhorne, Richboro, Wrightstown and beyond. Every job is run by our own crews, with permits handled, landscaping protected and a written workmanship warranty on top of the manufacturer coverage. If your walls feel cold or your siding's seen better days, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Patricia L.",
    tag: "Insulated Siding · Newtown, PA",
    initials: "P",
    content:
      "The difference in the front rooms is real — they're warmer and a lot quieter than before. The new siding looks great too, nice and flat with no waves. AVI's crew was in and out in three days and left the place spotless.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Insulated Siding", href: "/siding/insulated-siding" },
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Want warmer, quieter walls like this?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const twoToneSidingStone: ProjectData = {
  hub: "siding",
  slug: "two-tone-siding-stone",
  activeNav: "exteriors",

  seoTitle:
    "Two-Tone Siding & Stone Accent in Langhorne, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors gave a Langhorne, PA home custom curb appeal with two-tone vinyl siding and a manufactured stone accent. Photos, materials and the full story. Free siding estimates across Bucks County.",
  seoKeywords:
    "two-tone siding Langhorne PA, stone accent siding Bucks County, manufactured stone veneer installer PA, two color siding Langhorne, siding with stone accent Bucks County",
  canonical: "https://aviexteriors.com/siding/projects/two-tone-siding-stone",
  ogTitle: "Two-Tone Siding & Stone · Langhorne, PA | AVI Exteriors",
  ogDescription:
    "A flat-faced Langhorne ranch given depth and character with two-tone siding and a stone accent — see the before/after, materials and timeline.",
  serviceType: "Two-Tone Siding & Stone Veneer Installation",
  serviceDescription:
    "Two-tone vinyl siding with a manufactured stone accent, custom trim and color-matched detailing in Langhorne and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Two-Tone Siding & Stone · Langhorne",

  eyebrow: "Siding project",
  location: "Langhorne, PA",
  title: "Two-tone siding and a stone accent that gave a flat Langhorne ranch real character.",
  heroSubhead:
    "A single-story ranch with one flat color and no curb appeal got a designed exterior — a darker body, lighter gables and a manufactured stone wainscot wrapping the entry, tied together with custom trim. Installed clean and square by our own crew.",
  tags: ["Two-tone", "Stone accent", "Custom trim", "Curb appeal"],
  heroPhotoLabel: "after — two-tone siding & stone accent",
  heroStat: { num: "2 tones", numLabel: "+ stone wainscot", sub: "4 days", subLabel: "start to finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Langhorne, PA 19047" },
    { label: "Home type", value: "Single-story ranch" },
    { label: "Scope", value: "Full re-side + stone accent + trim" },
    { label: "Siding", value: "Double-4 vinyl, two complementary colors" },
    { label: "Accent", value: "Manufactured stone veneer wainscot" },
    { label: "Color", value: "Pewter body / Linen gables / gray stone" },
    { label: "Timeline", value: "4 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From flat and forgettable to a designed, layered exterior.",
  challengeTitle: "The challenge",
  challengeBody:
    "The ranch read as one long flat plane — a single faded color, no contrast, nothing to draw the eye to the entry. The homeowners wanted real curb appeal and a bit of architecture, but on a sensible budget, without changing the footprint of the house.",
  solutionTitle: "What we did",
  solutionBody:
    "We planned a two-tone scheme — a deeper Pewter on the main body with lighter Linen on the gables to add height and contrast — then re-sided the whole home in double-4 vinyl over fresh house wrap. To anchor the entry, we installed a manufactured stone veneer wainscot across the front, set on a proper moisture barrier and metal lath with weep detailing. Custom-bent trim framed the windows, columns and rooflines to tie the two colors and the stone together.",
  resultTitle: "The result",
  resultBody:
    "A ranch that now looks designed rather than builder-default — depth from the two-tone body, a stronger, more welcoming entry from the stone, and crisp trim lines holding it all together. Low-maintenance, color-through and warrantied, with curb appeal that punches well above what the project cost.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "One flat color to a two-tone body with a stone accent — the same Langhorne ranch through each stage.",
  gallery: [
    { src: "/siding/4 siding/1.webp", label: "after — two-tone siding & stone accent", tag: "After", caption: "Pewter body, Linen gables and a gray stone wainscot anchoring the entry." },
    { src: "/siding/4 siding/2.webp", label: "detail — stone & trim", tag: "Detail", caption: "Stone meeting crisp custom trim — clean lines, proper flashing, a stronger entry." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this exterior.",
  materialsIntro:
    "Color-through siding and real manufactured stone over properly detailed walls — designed curb appeal built to last.",
  materials: [
    { title: "Two-tone double-4 vinyl", body: "Color-through vinyl in two complementary colors — Pewter body, Linen gables — backed by a lifetime-limited manufacturer warranty against fading and cracking." },
    { title: "Manufactured stone veneer", body: "Lightweight molded stone set on a moisture barrier and metal lath with weep screed and flashing — the look of natural stone with a reliable, drainable detail." },
    { title: "House wrap barrier", body: "Full weather-resistant barrier with taped seams behind both siding and stone for a complete, drainable wall assembly." },
    { title: "Custom-bent aluminum trim", body: "Window wraps, column trim and rooflines bent on-site to frame both colors and the stone, sealing out moisture at every transition." },
  ],

  areaTitle: "Two-tone siding & stone accents in Langhorne & Lower Bucks County",
  areaParagraphs: [
    "A lot of Bucks County ranches and split-levels share the same problem: a flat front and a single dated color with nothing to anchor the entry. A two-tone siding scheme plus a manufactured stone accent is one of the highest-impact, best-value ways to fix that — it adds depth, contrast and a designed focal point without touching the home's structure, and it's all low-maintenance and warrantied.",
    "AVI Exteriors is based in Levittown and designs and installs two-tone siding and stone accents across Lower Bucks County and South Jersey — Langhorne, Newtown, Levittown, Feasterville, Richboro and beyond. Every job is run by our own crews, with permits handled, landscaping protected and a written workmanship warranty on top of the manufacturer coverage. If your home's front is falling flat, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Anthony G.",
    tag: "Two-Tone & Stone · Langhorne, PA",
    initials: "A",
    content:
      "AVI actually helped us pick the colors and where the stone should go, and it made all the difference — our house finally has some character. The stone around the entry looks fantastic. Crew was professional and the lines are dead straight.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "Fiber-Cement Siding", href: "/siding/fiber-cement-siding" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Want a designed exterior like this?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const sidingSeamlessGutters: ProjectData = {
  hub: "siding",
  slug: "siding-seamless-gutters",
  activeNav: "exteriors",

  seoTitle:
    "Vinyl Siding & Seamless Gutters in Bristol, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors paired a Bristol, PA vinyl re-side with new color-matched seamless K-style gutters and downspouts. Photos, materials and the full story. Free siding and gutter estimates across Bucks County.",
  seoKeywords:
    "siding and gutters Bristol PA, seamless gutters Bucks County, vinyl siding gutter replacement PA, K-style gutters installer Bristol, siding with seamless gutters Bucks County",
  canonical: "https://aviexteriors.com/siding/projects/siding-seamless-gutters",
  ogTitle: "Siding + Seamless Gutters · Bristol, PA | AVI Exteriors",
  ogDescription:
    "A Bristol home re-sided in vinyl and finished with on-site-formed seamless gutters — see the before/after, materials and timeline.",
  serviceType: "Vinyl Siding & Seamless Gutter Installation",
  serviceDescription:
    "Vinyl siding paired with on-site-formed seamless K-style gutters, custom trim and color-matched detailing in Bristol and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Siding + Seamless Gutters · Bristol",

  eyebrow: "Siding project",
  location: "Bristol, PA",
  title: "A Bristol re-side finished right — new vinyl and seamless gutters in one clean pass.",
  heroSubhead:
    "A Bristol home with tired siding and leaky, sectional gutters got the full treatment — a fresh double-4 vinyl re-side plus on-site-formed seamless K-style gutters and downspouts, color-matched to the new trim. One crew, one timeline, one warranty.",
  tags: ["Vinyl", "Seamless gutters", "Tear-off", "Color-matched"],
  heroPhotoLabel: "after — siding & seamless gutters",
  heroStat: { num: "0 seams", numLabel: "in the gutter runs", sub: "3 days", subLabel: "start to finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Bristol, PA 19007" },
    { label: "Home type", value: "Two-story single-family" },
    { label: "Scope", value: "Full re-side + seamless gutters + trim" },
    { label: "Siding", value: "Double-4 vinyl, Dutch lap" },
    { label: "Gutters", value: "5\" seamless K-style aluminum" },
    { label: "Color", value: "Clay body with matching gutters" },
    { label: "Timeline", value: "3 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From leaky sectional gutters to a clean, watertight exterior.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home's siding was faded and the old sectional gutters were the bigger problem — leaking at every joint, sagging in spots and dumping water against the foundation. The homeowners wanted both handled together so the new siding wasn't immediately stained by overflow and they only had one crew on site once.",
  solutionTitle: "What we did",
  solutionBody:
    "We re-sided the home in double-4 Dutch-lap vinyl over fresh house wrap, then formed new 5-inch seamless K-style gutters on-site — a single continuous run per side with no leak-prone joints. We set proper slope to the downspouts, added new color-matched downspouts routed away from the foundation, and capped the fascia so the whole eave line reads clean. Custom trim tied the gutters, siding and downspouts to one color story.",
  resultTitle: "The result",
  resultBody:
    "A watertight, finished exterior where the siding and the water management actually work together — no more leaking joints, no overflow staining the new walls, and water carried cleanly away from the foundation. Low-maintenance, color-matched and warrantied, done in a single three-day pass.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "New vinyl and on-site-formed seamless gutters — the same Bristol home through each stage.",
  gallery: [
    { src: "/siding/6 siding/1.webp", label: "after — siding & seamless gutters", tag: "After", caption: "New double-4 vinyl with color-matched seamless gutters and crisp trim." },
    { src: "/siding/6 siding/2.webp", label: "after — finished elevation", tag: "After", caption: "Clean, square courses with a capped eave line — no joints, no sag." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this project.",
  materialsIntro:
    "Color-through siding and on-site-formed seamless gutters — the exterior and its water management finished as one system.",
  materials: [
    { title: "Double-4 vinyl siding", body: "Color-through Dutch-lap vinyl in Clay — durable, low-maintenance and backed by a lifetime-limited manufacturer warranty against fading and cracking." },
    { title: "Seamless K-style gutters", body: "5-inch aluminum gutters formed on-site into single continuous runs — no sectional joints to leak, sized and sloped to actually carry PA downpours." },
    { title: "Color-matched downspouts", body: "New downspouts matched to the gutters and trim, routed and extended to move water well away from the foundation." },
    { title: "House wrap + custom trim", body: "Full weather-resistant barrier behind the siding plus custom-bent aluminum fascia capping and window wraps that tie the whole exterior together." },
  ],

  areaTitle: "Siding & seamless gutters in Bristol & Lower Bucks County",
  areaParagraphs: [
    "Re-siding a home is the right time to deal with the gutters — new siding stained by overflow from old leaking sectional gutters is a common, avoidable mistake. Doing both together means one crew, one trip and a system where the water management protects the new exterior from day one. Seamless gutters formed on-site have no joints down the run, so there's far less to leak or clog over the years.",
    "AVI Exteriors is based in Levittown and installs siding and seamless gutters across Lower Bucks County and South Jersey — Bristol, Croydon, Levittown, Bensalem, Fairless Hills and beyond. Every job is run by our own crews, with permits handled, landscaping protected and a written workmanship warranty on top of the manufacturer coverage. If your siding and gutters are both due, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Robert M.",
    tag: "Siding & Gutters · Bristol, PA",
    initials: "R",
    content:
      "Getting the siding and gutters done by the same crew at the same time just made sense, and AVI nailed it. The old gutters leaked everywhere — the new seamless ones are perfect and match the siding. Three days, clean work, no surprises on the price.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Seamless Gutters", href: "/siding/seamless-gutters" },
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Want your siding and gutters done together?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const stormDamageSidingReplacement: ProjectData = {
  hub: "siding",
  slug: "storm-damage-siding-replacement",
  activeNav: "exteriors",

  seoTitle:
    "Storm-Damage Siding Replacement in Doylestown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors handled storm-damaged siding in Doylestown, PA — fast tarp-up, insurance documentation and a color-matched replacement. Photos, materials and the full story. Free siding estimates across Bucks County.",
  seoKeywords:
    "storm damage siding Doylestown PA, siding repair Bucks County, insurance siding replacement PA, wind damage siding Doylestown, emergency siding repair Bucks County",
  canonical:
    "https://aviexteriors.com/siding/projects/storm-damage-siding-replacement",
  ogTitle: "Storm-Damage Siding Replacement · Doylestown, PA | AVI Exteriors",
  ogDescription:
    "Wind-torn siding on a Doylestown home documented, replaced and color-matched — see the before/after, materials and timeline.",
  serviceType: "Storm-Damage Siding Replacement",
  serviceDescription:
    "Storm and wind-damage siding repair and replacement with insurance documentation, color-matched panels and custom trim in Doylestown and across Bucks County, PA.",

  hubLabel: "Siding & Exteriors",
  hubHref: "/siding",
  breadcrumbName: "Storm-Damage Siding Replacement · Doylestown",

  eyebrow: "Siding project",
  location: "Doylestown, PA",
  title: "Storm-torn siding on a Doylestown home — documented, replaced and matched clean.",
  heroSubhead:
    "A line of summer storms tore panels off the windward wall of a Doylestown home and drove water behind the rest. We tarped it up the same day, documented everything for the insurance claim, then replaced the damaged sections color-matched to the existing siding — back to weather-tight fast, by our own crew.",
  tags: ["Repair", "Storm", "Insurance", "Color-matched"],
  heroPhotoLabel: "after — storm-damage siding replacement",
  heroStat: { num: "Same day", numLabel: "tarp & secure", sub: "Insured", subLabel: "claim documented" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Doylestown, PA 18901" },
    { label: "Home type", value: "Two-story colonial" },
    { label: "Scope", value: "Windward wall + repairs, color-matched" },
    { label: "Cause", value: "High-wind summer storm" },
    { label: "Siding", value: "Double-4 vinyl, matched to existing" },
    { label: "Insurance", value: "Photo-documented for the claim" },
    { label: "Timeline", value: "Same-day secure, 2-day repair" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From wind-torn and exposed to weather-tight and matched.",
  challengeTitle: "The challenge",
  challengeBody:
    "High winds had ripped a section of siding clean off the windward wall and cracked panels across two other elevations, leaving the house wrap exposed and water getting behind the adjacent runs. The homeowners needed it secured immediately, documented properly for their insurance claim, and repaired so the new panels didn't stand out against the weathered existing siding.",
  solutionTitle: "What we did",
  solutionBody:
    "We secured and tarped the exposed wall the same day to stop further water intrusion, then photographed and documented the full extent of the damage for the insurance adjuster. Once the claim was approved, we replaced the torn and cracked sections in double-4 vinyl matched as closely as possible to the existing color and profile, re-flashed the affected windows, repaired the underlying house wrap and blended the new courses into the old so the repair reads as one continuous wall.",
  resultTitle: "The result",
  resultBody:
    "A weather-tight home again, with the damage handled start to finish — fast emergency securing, clean insurance documentation that made the claim straightforward, and a color-matched repair that disappears into the existing siding. No exposed walls, no mismatched patch, no lingering water path.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Storm damage, same-day securing and a color-matched repair — the same Doylestown home through each stage.",
  gallery: [
    { src: "/siding/10 siding/1.webp", label: "after — storm-damage siding replacement", tag: "After", caption: "New double-4 vinyl matched to the existing color and profile — repaired courses blended into one continuous, weather-tight wall." },
    { src: "/siding/10 siding/2.webp", label: "after — finished elevation", tag: "After", caption: "Clean, square courses down every run — back to weather-tight with no visible patch." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this repair.",
  materialsIntro:
    "Fast securing, clean documentation and a matched repair over a properly dried-in wall — back to weather-tight without a visible patch.",
  materials: [
    { title: "Color-matched vinyl", body: "Double-4 panels matched as closely as possible to the existing color and profile so the repair blends into the surrounding wall." },
    { title: "Emergency tarp & secure", body: "Same-day securing of exposed walls to stop water intrusion and prevent the damage from spreading while the claim is processed." },
    { title: "Insurance documentation", body: "Full photo documentation of the damage and scope, prepared for the adjuster to keep the claim moving and accurate." },
    { title: "House wrap & flashing repair", body: "Damaged weather barrier repaired and affected windows re-flashed so water is sealed out behind the new panels, not just covered." },
  ],

  areaTitle: "Storm-damage siding repair in Doylestown & Lower Bucks County",
  areaParagraphs: [
    "Bucks County summer storms and winter wind events regularly tear or crack siding — and the real damage is often what the wind drives behind it. The priority is securing the wall fast to stop water intrusion, then documenting the damage properly so the insurance claim is accurate and smooth. A good repair matches the existing siding closely and fixes the weather barrier underneath, not just the visible panels.",
    "AVI Exteriors is based in Levittown and handles storm-damage siding repair across Lower Bucks County and South Jersey — Doylestown, New Britain, Chalfont, Warrington, Buckingham and beyond. We secure quickly, document for your insurer, and run every repair with our own crews and a written workmanship warranty. If a storm hit your siding, we'd be glad to take a look and help you through the claim.",
  ],

  testimonial: {
    name: "Susan T.",
    tag: "Storm Repair · Doylestown, PA",
    initials: "S",
    content:
      "After the storm took part of our siding off, AVI came out the same day and tarped everything, then handled all the photos for our insurance. The repair matches the rest of the house so well you can't even tell. They made a stressful situation easy.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Siding Repair & Replacement", href: "/siding/siding-repair-replacement" },
    { label: "Vinyl Siding", href: "/siding/vinyl-siding" },
    { label: "Soffit, Fascia & Trim", href: "/siding/soffit-fascia-trim" },
    { label: "All Siding & Exteriors", href: "/siding" },
  ],

  formTitle: "Storm damage to your siding?",
  formSubhead:
    "Tell us what happened and we'll come secure it, document it for your insurer and give you a fixed quote to put it right.",
};

/* ----------------------------- Decks & Outdoor Living ----------------------------- */

export const trexCompositeDeckPergola: ProjectData = {
  hub: "decks",
  slug: "trex-composite-deck-pergola",
  activeNav: "outdoor",

  seoTitle:
    "Gray Composite Deck & Vinyl Railing in Levittown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a low-maintenance gray composite deck with white vinyl railing in Levittown, PA — raised off a fenced backyard with clean stairs. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "composite deck Levittown PA, gray composite decking Bucks County, vinyl deck railing PA, composite deck builder Levittown, raised composite deck Bucks County",
  canonical:
    "https://aviexteriors.com/decks/projects/trex-composite-deck-pergola",
  ogTitle: "Gray Composite Deck & Vinyl Railing · Levittown, PA | AVI Exteriors",
  ogDescription:
    "A Levittown backyard finished with a low-maintenance gray composite deck and crisp white vinyl railing — see the build, materials and timeline.",
  serviceType: "Composite Deck Construction",
  serviceDescription:
    "Gray composite deck construction with white vinyl railing and stairs in Levittown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Gray Composite Deck & Vinyl Railing · Levittown",

  eyebrow: "Deck project",
  location: "Levittown, PA",
  title: "A gray composite deck and crisp white railing that gave a Levittown backyard a clean new floor.",
  heroSubhead:
    "A raised composite deck in a low-sheen gray, framed by white vinyl railing and stepping down to the yard with clean stairs — set against a fresh wood privacy fence. Low-maintenance, splinter-free and built square by our own crew.",
  tags: ["Composite", "Vinyl rail", "Raised deck", "Stairs"],
  heroPhotoLabel: "after — gray composite deck & vinyl railing",
  heroStat: { num: "25-yr", numLabel: "composite warranty", sub: "No staining", subLabel: "ever needed" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Levittown, PA 19055" },
    { label: "Home type", value: "Single-story Levittowner" },
    { label: "Scope", value: "Raised composite deck + railing + stairs" },
    { label: "Decking", value: "Capped composite, gray" },
    { label: "Railing", value: "White vinyl with square balusters" },
    { label: "Backdrop", value: "New wood privacy fence" },
    { label: "Timeline", value: "4 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a tired surface to a clean, low-maintenance gray deck.",
  challengeTitle: "The challenge",
  challengeBody:
    "The homeowners wanted a generous, usable deck off the back of the house that wouldn't turn into a weekend job every spring. They were done with graying, splintering wood and wanted a clean, modern color with bright railing — something that would read crisp against their new privacy fence and stay that way.",
  solutionTitle: "What we did",
  solutionBody:
    "We poured frost-depth footings and framed a level, code-built substructure, then laid capped composite boards in a low-sheen gray with a contrasting border picture-framing the field. White vinyl railing with square balusters wraps the perimeter, and a clean run of stairs steps down to the patio. Everything is fastened tight and square so the long board runs stay straight across the whole deck.",
  resultTitle: "The result",
  resultBody:
    "A large, low-maintenance deck that looks sharp against the fresh wood fence — gray composite that won't splinter, rot or need staining, framed by bright white railing that wipes clean. The homeowners got a usable outdoor floor with a 25-year composite warranty behind it and nothing to sand or seal each year.",

  galleryEyebrow: "Project photos",
  galleryTitle: "See the finished deck.",
  galleryIntro:
    "Gray composite boards, white vinyl railing and a clean step down to the yard — the finished Levittown deck.",
  gallery: [
    { src: "/deck/1 deck/1.webp", label: "after — gray composite deck & vinyl railing", tag: "After", caption: "Low-sheen gray composite picture-framed with a contrasting border, wrapped in crisp white vinyl railing against a new privacy fence." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Capped composite and low-maintenance vinyl over a properly built structure — the framing you don't see is what keeps the surface you do see solid for decades.",
  materials: [
    { title: "Gray capped composite", body: "Capped composite boards in a low-sheen gray that resist fading, staining and scratching — no sanding or staining, backed by a 25-year limited warranty." },
    { title: "Picture-frame border", body: "A contrasting border board wrapping the field for a finished edge that hides board ends and frames the surface cleanly." },
    { title: "White vinyl railing", body: "Vinyl railing with square balusters — bright, weather-proof and wipe-clean, with no rust and no repainting." },
    { title: "Code-built substructure", body: "Frost-depth concrete footings and a properly spanned, level frame — the part that makes a deck feel solid and last." },
  ],

  areaTitle: "Composite decks in Levittown & Lower Bucks County",
  areaParagraphs: [
    "Levittown's flat lots are made for outdoor living, but a plain wood deck means years of sanding and staining to keep it from graying and splintering. A capped composite deck ends that cycle entirely — it holds its color, resists scratches and stains, and stays splinter-free for bare feet. Paired with low-maintenance vinyl railing, it's an outdoor floor you clean with a hose, not a sander.",
    "AVI Exteriors is based in Levittown and builds composite decks across Lower Bucks County and South Jersey — Levittown, Fairless Hills, Bristol, Bensalem, Langhorne and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your backyard's sitting empty, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Karen S.",
    tag: "Composite Deck · Levittown, PA",
    initials: "K",
    content:
      "We use the deck every single evening now. The gray composite looks fantastic against the new fence and we love that there's nothing to stain or sand — just hose it off. AVI's crew was meticulous and the framing is rock solid.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want a composite deck like this in your yard?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const twoTierBackyardDeck: ProjectData = {
  hub: "decks",
  slug: "two-tier-backyard-deck",
  activeNav: "outdoor",

  seoTitle:
    "Composite Platform Deck & Wraparound Steps in Yardley, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a low composite platform deck with wraparound steps off a Yardley, PA sunroom — warm wood-tone boards over a fresh code-built frame. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "composite deck Yardley PA, platform deck Bucks County, low deck builder PA, wraparound deck steps Yardley, composite decking contractor Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/two-tier-backyard-deck",
  ogTitle: "Composite Platform Deck & Steps · Yardley, PA | AVI Exteriors",
  ogDescription:
    "A Yardley sunroom gets a low, warm wood-tone composite platform deck with wraparound steps onto the patio — see the framing, finish and timeline.",
  serviceType: "Composite Platform Deck Construction",
  serviceDescription:
    "Low composite platform deck construction with wraparound corner steps over a code-built frame in Yardley and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Composite Platform Deck & Steps · Yardley",

  eyebrow: "Deck project",
  location: "Yardley, PA",
  title: "A low composite platform deck and wraparound steps that opened a Yardley sunroom onto the patio.",
  heroSubhead:
    "A warm wood-tone composite platform deck built off the sunroom, sitting low and clean over a paver patio with wide steps wrapping the front corner. Picture-framed boards, a freshly engineered frame underneath, and no annual staining — built by our own crew.",
  tags: ["Composite", "Platform deck", "Wrap steps", "Picture-framed"],
  heroPhotoLabel: "after — composite platform deck & steps",
  heroStat: { num: "Low & wide", numLabel: "patio-level deck", sub: "No staining", subLabel: "ever needed" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Yardley, PA 19067" },
    { label: "Home type", value: "Single-story with sunroom" },
    { label: "Scope", value: "Low platform deck + wraparound steps" },
    { label: "Decking", value: "Warm wood-tone capped composite" },
    { label: "Edge", value: "Picture-framed border" },
    { label: "Steps", value: "Wide wraparound corner steps" },
    { label: "Timeline", value: "4 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a step-down off the sunroom to a clean, patio-level deck.",
  challengeTitle: "The challenge",
  challengeBody:
    "The sunroom opened onto an old paver patio with an awkward drop and nowhere comfortable to step out and stand. The homeowners wanted a low, generous deck that tied the sunroom to the patio and yard — warm-looking, easy underfoot, and without the upkeep of a wood deck going gray every season.",
  solutionTitle: "What we did",
  solutionBody:
    "We tore out the old surface, set frost-depth footings and framed a fresh, level, code-built platform low to the ground off the sunroom. On top we laid warm wood-tone capped composite, picture-framed with a border board so every edge reads finished. Wide steps wrap the front corner down onto the paver patio, making the deck easy to enter from two sides and giving the whole thing a designed, grounded look.",
  resultTitle: "The result",
  resultBody:
    "A low, inviting platform deck that connects the sunroom, patio and yard into one usable space — warm wood-tone composite that won't splinter or need staining, clean wraparound steps, and a properly engineered frame underneath. A simple footprint, executed crisp and square, that the family uses every day.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the build.",
  galleryIntro:
    "The fresh code-built frame and the finished warm composite platform with wraparound steps — the same Yardley sunroom deck through the build.",
  gallery: [
    { src: "/deck/2 deck/1.webp", label: "after — composite platform deck & steps", tag: "After", caption: "Warm wood-tone composite, picture-framed, with wide steps wrapping the front corner onto the paver patio." },
    { src: "/deck/2 deck/2.webp", label: "during — code-built platform frame", tag: "During", caption: "Frost-depth footings and a level, properly spanned frame going in before the composite boards." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Warm capped composite over a freshly engineered low frame — the structure you don't see is what keeps the surface you do see solid and square.",
  materials: [
    { title: "Wood-tone capped composite", body: "Fade- and stain-resistant composite boards in a warm wood tone — the look of timber with none of the sanding or staining, no staining ever." },
    { title: "Picture-frame border", body: "A border board wrapping the field so every edge and board end reads clean and finished, not cut-off." },
    { title: "Wraparound corner steps", body: "Wide steps wrapping the front corner down to the paver patio, giving easy access from two sides and a grounded, designed look." },
    { title: "Code-built low frame", body: "Frost-depth footings and a properly spanned, level frame built low to the ground — the part that makes a platform deck feel solid and last." },
  ],

  areaTitle: "Composite platform decks in Yardley & Lower Bucks County",
  areaParagraphs: [
    "Not every deck needs to be tall or tiered — a lot of Yardley and Bucks County homes just need a clean, low platform that ties a sunroom or back door to the patio and yard. Built low and picture-framed in capped composite, it reads as a finished outdoor floor rather than a raised structure, and it skips the gray-and-splinter cycle of a wood deck entirely.",
    "AVI Exteriors is based in Levittown and builds composite and platform decks across Lower Bucks County and South Jersey — Yardley, Newtown, Washington Crossing, Langhorne, New Hope and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your back door opens onto nothing comfortable, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Michael D.",
    tag: "Composite Platform Deck · Yardley, PA",
    initials: "M",
    content:
      "The step out of our sunroom was always awkward. AVI built a low composite deck with wraparound steps that connects everything — sunroom, patio, yard — and it looks great. Warm wood color, nothing to stain, and the whole thing feels rock solid underfoot.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want a clean platform deck like this?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const cedarDeckCafeLighting: ProjectData = {
  hub: "decks",
  slug: "cedar-deck-cafe-lighting",
  activeNav: "outdoor",

  seoTitle:
    "Cedar Deck Build & Seal in Newtown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built and sealed a natural cedar deck with white railing and a fresh staircase in Newtown, PA — warm, rich grain brought back from gray. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "cedar deck Newtown PA, deck staining and sealing Bucks County, cedar decking installer PA, deck stain Newtown, wood deck refinishing Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/cedar-deck-cafe-lighting",
  ogTitle: "Cedar Deck Build & Seal · Newtown, PA | AVI Exteriors",
  ogDescription:
    "A natural cedar deck in Newtown brought back from gray with a rich penetrating seal — white railing, fresh stairs and warm grain. See the work and timeline.",
  serviceType: "Cedar Deck Construction & Sealing",
  serviceDescription:
    "Natural cedar deck construction with white railing, a sealed staircase and a rich penetrating finish in Newtown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Cedar Deck Build & Seal · Newtown",

  eyebrow: "Deck project",
  location: "Newtown, PA",
  title: "A cedar deck brought back from gray with a rich seal — warm grain, white railing and fresh stairs.",
  heroSubhead:
    "Real cedar with the grain and warmth composite can't fake — sanded, cleaned and sealed with a penetrating finish that pulls the wood from weathered gray back to a deep, rich tone. Crisp white railing, a refinished staircase and a coat built to shed Pennsylvania weather, by our own crew.",
  tags: ["Cedar", "Stain & seal", "White rail", "Stairs"],
  heroPhotoLabel: "after — sealed cedar deck",
  heroStat: { num: "Gray → rich", numLabel: "cedar restored", sub: "Sealed", subLabel: "for PA weather" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Newtown, PA 18940" },
    { label: "Home type", value: "Two-story on a wooded lot" },
    { label: "Scope", value: "Cedar deck + staircase, sealed" },
    { label: "Decking", value: "Western red cedar" },
    { label: "Finish", value: "Penetrating rich-tone seal" },
    { label: "Railing", value: "White rail with square balusters" },
    { label: "Timeline", value: "4 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From weathered gray cedar to deep, sealed warmth.",
  challengeTitle: "The challenge",
  challengeBody:
    "The homeowners had real cedar — exactly the wood they wanted — but it had gone flat and gray, and the staircase down to the yard was dull and weathered with it. They didn't want to lose the natural wood and switch to composite; they wanted the grain and warmth brought back and protected so it would last.",
  solutionTitle: "What we did",
  solutionBody:
    "We washed and sanded the cedar deck and stairs back to clean wood, then sealed everything with a penetrating, breathable finish in a rich tone that soaks into the grain rather than sitting on top — so it won't peel or flake the way film finishes do. The white railing was cleaned and brightened to frame the warm boards, and the staircase got the same treatment so the whole run reads as one finished piece.",
  resultTitle: "The result",
  resultBody:
    "Cedar pulled all the way back from gray to a deep, glowing tone, with the grain showing through and the white railing crisp against it. The penetrating seal protects the wood and sheds water, on a simple refresh schedule, and the refinished staircase ties the deck cleanly down to the yard. Real wood, looking its best and built to stay that way.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Weathered gray cedar pulled back to a rich, sealed tone — the same Newtown deck and staircase, before and after.",
  gallery: [
    { src: "/deck/5 deck/1.webp", label: "after — sealed cedar deck", tag: "After", caption: "Cedar sealed to a deep, rich tone with the grain glowing through, framed by crisp white railing." },
    { src: "/deck/5 deck/3.webp", label: "after — sealed cedar staircase", tag: "After", caption: "The staircase refinished to match — warm, rich treads down to the yard." },
    { src: "/deck/5 deck/2.webp", label: "before — weathered gray deck", tag: "Before", caption: "Flat, weathered gray cedar that had lost its warmth and grain." },
    { src: "/deck/5 deck/4.webp", label: "before — weathered staircase", tag: "Before", caption: "The dull, gray staircase before sanding, cleaning and sealing." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Real cedar, sanded clean and protected with a breathable penetrating seal — natural wood warmth brought back and built to last.",
  materials: [
    { title: "Western red cedar", body: "Naturally rot- and insect-resistant cedar with the warmth, grain and softness underfoot that only real wood gives." },
    { title: "Penetrating rich-tone seal", body: "A breathable finish that soaks into the grain and holds a deep, warm tone — it won't peel or flake like a film finish, and refreshes on a simple schedule." },
    { title: "Sand & clean prep", body: "The deck and stairs washed and sanded back to clean wood before sealing — the prep that makes the finish bite and last." },
    { title: "Brightened white railing", body: "The white railing cleaned and brightened to frame the warm cedar with crisp, square balusters." },
  ],

  areaTitle: "Cedar decks & deck sealing in Newtown & Lower Bucks County",
  areaParagraphs: [
    "Plenty of Newtown and Bucks County homeowners still want a real wood deck — and cedar delivers a warmth, grain and softness underfoot that composite just imitates. The trade-off is upkeep: left alone, cedar goes gray and flat. The fix isn't replacement, it's proper prep and a penetrating seal that pulls the wood back to a rich tone and protects it through the freeze-thaw seasons.",
    "AVI Exteriors is based in Levittown and builds, stains and seals cedar and hardwood decks across Lower Bucks County and South Jersey — Newtown, Yardley, Washington Crossing, Richboro, New Hope and beyond. Every job is run by our own crews with a written workmanship warranty. If your cedar's gone gray, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Laura B.",
    tag: "Cedar Deck & Seal · Newtown, PA",
    initials: "L",
    content:
      "We didn't want to give up our cedar for composite — we just wanted it to look good again. AVI sanded it down and sealed it and the color is unreal, deep and warm, grain showing through. The stairs match perfectly now. Worth every penny.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want your cedar deck brought back like this?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const poolsideDeckResurface: ProjectData = {
  hub: "decks",
  slug: "poolside-deck-resurface",
  activeNav: "outdoor",

  seoTitle:
    "Ipe Hardwood Deck & Glass Railing in Langhorne, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built an elevated ipe hardwood deck with frameless glass railing in Langhorne, PA — rich dark wood, open views and a modern black exterior. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "ipe deck Langhorne PA, hardwood deck Bucks County, glass railing deck PA, ipe decking installer Langhorne, modern deck builder Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/poolside-deck-resurface",
  ogTitle: "Ipe Hardwood Deck & Glass Railing · Langhorne, PA | AVI Exteriors",
  ogDescription:
    "An elevated ipe hardwood deck in Langhorne with frameless glass railing and open wooded views — see the build, materials and timeline.",
  serviceType: "Ipe Hardwood Deck Construction",
  serviceDescription:
    "Elevated ipe hardwood deck construction with glass railing and a sealed rich finish in Langhorne and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Ipe Hardwood Deck & Glass Railing · Langhorne",

  eyebrow: "Deck project",
  location: "Langhorne, PA",
  title: "An ipe hardwood deck and glass railing that wrapped a modern Langhorne home in rich, dark wood.",
  heroSubhead:
    "Dense, rich ipe hardwood running the length of a black contemporary home, with frameless glass railing keeping the wooded views completely open. Dense tropical hardwood that ages like furniture, a sealed deep tone and a clean modern line — built by our own crew.",
  tags: ["Hardwood", "Ipe", "Glass rail", "Elevated"],
  heroPhotoLabel: "after — ipe hardwood deck & glass railing",
  heroStat: { num: "Ipe", numLabel: "tropical hardwood", sub: "Glass rail", subLabel: "open views" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Langhorne, PA 19047" },
    { label: "Home type", value: "Modern two-story, black exterior" },
    { label: "Scope", value: "Elevated hardwood deck + glass rail" },
    { label: "Decking", value: "Ipe tropical hardwood, sealed" },
    { label: "Railing", value: "Frameless glass, black posts" },
    { label: "Setting", value: "Wooded, elevated run" },
    { label: "Timeline", value: "6 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a flat back wall to a rich, modern hardwood run.",
  challengeTitle: "The challenge",
  challengeBody:
    "A sleek black contemporary home backing onto woods needed an outdoor space that matched its lines — nothing busy, nothing that walled off the trees. The homeowners wanted a premium, natural material with real depth and a railing that all but disappeared so the wooded view stayed front and center.",
  solutionTitle: "What we did",
  solutionBody:
    "We framed an elevated, code-built deck running the length of the back of the house and decked it in ipe — a dense tropical hardwood that's naturally rot- and insect-resistant and ages beautifully. The boards were laid tight and sealed to a deep, rich tone that plays off the black cladding and glass. For the railing we used frameless glass panels on slim black posts, so the barrier is there for safety but the wooded views read uninterrupted.",
  resultTitle: "The result",
  resultBody:
    "A long, low-glare run of rich ipe that looks like it grew out of the architecture — warm, dense hardwood against black walls, with frameless glass keeping the trees in full view from every angle. Built elevated and solid, sealed for the seasons, and finished to the standard a contemporary home like this asks for.",

  galleryEyebrow: "Project photos",
  galleryTitle: "See the finished deck.",
  galleryIntro:
    "Rich ipe hardwood and frameless glass railing along an elevated, wooded run — the finished Langhorne deck.",
  gallery: [
    { src: "/deck/4 deck/1.webp", label: "after — ipe hardwood deck & glass railing", tag: "After", caption: "Rich ipe running the length of the black contemporary home, with frameless glass railing keeping the wooded views open." },
    { src: "/deck/4 deck/2.webp", label: "after — elevated hardwood run", tag: "After", caption: "The elevated deck stretching along the back of the house, glass railing on slim black posts." },
    { src: "/deck/4 deck/3.webp", label: "detail — sealed ipe & glass", tag: "Detail", caption: "Dense, sealed ipe boards laid tight against frameless glass — deep tone, clean modern line." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Dense tropical hardwood and frameless glass over an elevated, code-built frame — a premium surface and a view-first railing, built to last.",
  materials: [
    { title: "Ipe tropical hardwood", body: "One of the densest, most durable decking woods there is — naturally rot- and insect-resistant, ages like furniture, and sealed to a deep, rich tone." },
    { title: "Frameless glass railing", body: "Tempered glass panels on slim black posts — code-compliant safety with an almost invisible barrier that keeps the wooded views wide open." },
    { title: "Elevated code-built frame", body: "A properly engineered, frost-depth-footed elevated structure running the length of the house — solid underfoot and built to carry the span." },
    { title: "Penetrating hardwood seal", body: "A finish matched to dense hardwood that holds the rich tone and protects the boards through Pennsylvania's freeze-thaw seasons." },
  ],

  areaTitle: "Ipe & hardwood decks in Langhorne & Lower Bucks County",
  areaParagraphs: [
    "For a modern home, the deck material does a lot of the design work — and ipe is about as good as it gets: a dense tropical hardwood that's harder and longer-lived than most decking, with a deep grain that pairs perfectly with black cladding and glass. Frameless glass railing finishes the look, holding the line on safety while keeping wooded or open views completely clear.",
    "AVI Exteriors is based in Levittown and builds hardwood and contemporary decks across Lower Bucks County and South Jersey — Langhorne, Newtown, Yardley, Bensalem, Feasterville and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty. If you want a premium hardwood deck and a view-first railing, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Greg P.",
    tag: "Ipe Deck & Glass Rail · Langhorne, PA",
    initials: "G",
    content:
      "The ipe is stunning — deep, rich, and it matches the house perfectly. The glass railing was exactly what we wanted; you barely see it and the trees are right there. AVI's crew clearly knew how to work hardwood. Feels solid as anything.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want a hardwood deck like this?",
  formSubhead:
    "Tell us a little about your deck and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const coveredPorchDeckCombo: ProjectData = {
  hub: "decks",
  slug: "covered-porch-deck-combo",
  activeNav: "outdoor",

  seoTitle:
    "Covered Porch & Open Deck in Bristol, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a covered porch roof over an open pressure-treated wood deck in Bristol, PA — a roofed, rain-or-shine area plus open deck for sun. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "covered porch deck Bristol PA, covered deck builder Bucks County, porch roof over deck PA, roofed deck Bristol, wood deck with cover Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/covered-porch-deck-combo",
  ogTitle: "Covered Porch & Open Deck · Bristol, PA | AVI Exteriors",
  ogDescription:
    "A Bristol backyard with a roofed porch over an open pressure-treated wood deck — rain-or-shine outdoor living. See the build, materials and timeline.",
  serviceType: "Covered Porch & Deck Construction",
  serviceDescription:
    "Covered porch roof and open pressure-treated wood deck construction with a structural roof, drainage and defined zones in Bristol and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Covered Porch & Open Deck · Bristol",

  eyebrow: "Deck project",
  location: "Bristol, PA",
  title: "A covered porch and open deck that made a Bristol backyard a rain-or-shine space.",
  heroSubhead:
    "Half roofed, half open — a structural porch roof keeps a dining and lounge zone usable through rain and midday sun, while the adjoining open deck catches the afternoon. Solid pressure-treated wood with a sturdy railing, one connected space for any weather, built by our own crew.",
  tags: ["Covered", "Porch roof", "Wood deck", "Indoor-outdoor"],
  heroPhotoLabel: "after — covered porch & open deck",
  heroStat: { num: "Roofed", numLabel: "+ open deck", sub: "Rain or shine", subLabel: "usable year-round" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Bristol, PA 19007" },
    { label: "Home type", value: "Single-story single-family" },
    { label: "Scope", value: "Covered porch roof + open deck" },
    { label: "Decking", value: "Pressure-treated wood" },
    { label: "Cover", value: "Structural shed roof over the porch" },
    { label: "Zones", value: "Covered area + open sun deck" },
    { label: "Timeline", value: "7 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a weather-dependent yard to rain-or-shine outdoor living.",
  challengeTitle: "The challenge",
  challengeBody:
    "The family loved being outside but their yard was at the mercy of the weather — too hot at midday, useless in a passing summer storm, and any planned cookout was a gamble. They wanted a covered area they could count on without giving up open deck space and sun.",
  solutionTitle: "What we did",
  solutionBody:
    "We framed a generous pressure-treated wood deck off the back of the house with a sturdy wood railing, then built a real structural roof — posts, beams and a sheet-metal shed roof tied to proper footings — over one section to create a rain-tight, shaded porch. The adjoining section stays open for sun. Downspouts and slope carry roof water cleanly away from the deck and foundation, and the whole thing reads as one continuous wood surface.",
  resultTitle: "The result",
  resultBody:
    "An outdoor living space the family can actually plan around — the covered porch handles rain, harsh sun and shoulder-season evenings, while the open deck delivers sun and room to spread out. One solid wood structure, sturdy railing throughout, and a real roof built and permitted to last.",

  galleryEyebrow: "Project photos",
  galleryTitle: "See the build.",
  galleryIntro:
    "The open wood deck and the covered porch roof beside it — one connected pressure-treated structure in Bristol.",
  gallery: [
    { src: "/deck/3 deck/2.webp", label: "after — covered porch roof", tag: "After", caption: "A structural shed roof on posts and beams covering one section of the deck — a rain-tight, shaded porch over a sturdy wood railing." },
    { src: "/deck/3 deck/1.webp", label: "after — open wood deck", tag: "After", caption: "The adjoining open section in fresh pressure-treated wood, with a matching railing, off the back of the house." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this build.",
  materialsIntro:
    "A real structural roof and solid pressure-treated wood over engineered footings — covered and open zones built as one connected space.",
  materials: [
    { title: "Structural porch roof", body: "Posts, beams and a sheet-metal shed roof on frost-depth footings — a permitted, rain-tight cover built to last, not a temporary awning." },
    { title: "Pressure-treated deck", body: "A solid pressure-treated wood surface across both zones so the covered and open areas read as one continuous deck." },
    { title: "Roof drainage detail", body: "Downspouts and slope detailed to carry roof water cleanly away from the deck surface and the house foundation." },
    { title: "Defined zones", body: "A covered, shaded area paired with an open sun deck — distinct uses, one connected outdoor room with a matching wood railing throughout." },
  ],

  areaTitle: "Covered porches & decks in Bristol & Lower Bucks County",
  areaParagraphs: [
    "A pure open deck looks great but lives and dies by the weather — too hot at noon, off-limits in a Bucks County summer storm. Putting a structural roof over one section gives you the best of both: a covered, shaded zone you can count on rain or shine, plus open space for sun and crowds. Built as a real structure on proper footings, a porch roof is permanent, permitted and good for the life of the house — not a season or two like an awning.",
    "AVI Exteriors is based in Levittown and builds covered porches and decks across Lower Bucks County and South Jersey — Bristol, Levittown, Croydon, Bensalem, Langhorne and beyond. Every structure is engineered to code, permitted and built by our own crews, with a written workmanship warranty. If you want outdoor living that isn't at the mercy of the forecast, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Diane W.",
    tag: "Covered Porch & Deck · Bristol, PA",
    initials: "D",
    content:
      "The covered section is a game-changer — we had a party during a downpour and nobody had to go inside. And on sunny days we use the open part. AVI built the roof rock-solid and it ties into the house beautifully. Couldn't be happier.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Pergolas & Covered Decks", href: "/decks/pergolas-covered-decks" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want outdoor living for any weather?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const wraparoundHillsideDeck: ProjectData = {
  hub: "decks",
  slug: "wraparound-hillside-deck",
  activeNav: "outdoor",

  seoTitle:
    "Front Porch & Staircase Restoration in Doylestown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors restored a Victorian front porch and staircase in Doylestown, PA — rebuilt treads, fresh railing and a painted-and-stained finish that brought the entry back to life. Photos, materials and the full story. Free estimates across Bucks County.",
  seoKeywords:
    "front porch restoration Doylestown PA, porch staircase repair Bucks County, porch refinishing PA, Victorian porch restore Doylestown, porch repaint Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/wraparound-hillside-deck",
  ogTitle: "Front Porch & Staircase Restoration · Doylestown, PA | AVI Exteriors",
  ogDescription:
    "A weathered Victorian front porch and staircase in Doylestown restored — rebuilt treads, fresh railing and a crisp painted-and-stained finish. See the before/after.",
  serviceType: "Front Porch & Staircase Restoration",
  serviceDescription:
    "Front porch and staircase restoration with rebuilt treads, fresh railing and a painted-and-stained finish in Doylestown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Front Porch & Staircase Restoration · Doylestown",

  eyebrow: "Porch project",
  location: "Doylestown, PA",
  title: "A front porch and staircase restoration that brought a Doylestown Victorian's entry back to life.",
  heroSubhead:
    "A tired, weathered porch and front staircase rebuilt and refinished — new wood where it was needed, fresh railing and posts, and a crisp two-tone finish with a warm terracotta floor and stained treads against gray risers. The kind of entry the house deserves, by our own crew.",
  tags: ["Porch", "Staircase", "Restoration", "Repaint & stain"],
  heroPhotoLabel: "after — restored front porch & staircase",
  heroStat: { num: "Rebuilt", numLabel: "porch + stairs", sub: "Two-tone", subLabel: "paint & stain finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Doylestown, PA 18901" },
    { label: "Home type", value: "Two-story Victorian" },
    { label: "Scope", value: "Front porch + staircase restoration" },
    { label: "Treads", value: "Rebuilt and stained warm tone" },
    { label: "Floor", value: "Terracotta porch-floor finish" },
    { label: "Railing", value: "Fresh wood posts, gray balusters" },
    { label: "Timeline", value: "5 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a worn, gray entry to a crisp, finished front porch.",
  challengeTitle: "The challenge",
  challengeBody:
    "The Victorian's front porch and staircase had gone soft and gray — weathered treads, dull railings and a flat, faded floor that dragged down an otherwise charming house. The homeowners wanted the entry restored properly, in keeping with the period detail, not just a quick coat of paint over tired wood.",
  solutionTitle: "What we did",
  solutionBody:
    "We rebuilt what needed rebuilding — replacing worn treads and any soft framing — and fitted fresh wood posts and railing to match the porch. Then we finished it as a designed two-tone entry: the porch floor and stair treads sealed and finished in a warm terracotta and stained wood, with the risers and balusters in a clean gray to frame them. Edges were taped and cut crisp so the paint and stain lines read sharp against the original trim.",
  resultTitle: "The result",
  resultBody:
    "An entry that finally matches the house — solid, rebuilt treads underfoot, fresh railing, and a crisp two-tone finish that makes the porch the welcoming focal point it should be. Weather-sealed for the seasons and detailed to suit the Victorian, it took the front of the home from worn-out to standout.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Worn gray treads taped and rebuilt, then finished in a warm two-tone — the same Doylestown porch and staircase, before and after.",
  gallery: [
    { src: "/deck/6 deck/1.webp", label: "after — restored front staircase", tag: "After", caption: "Rebuilt treads in a warm terracotta finish against gray risers, with fresh wood-and-gray railing framing the entry." },
    { src: "/deck/6 deck/2.webp", label: "after — restored porch floor", tag: "After", caption: "The porch floor sealed and finished in a rich terracotta tone, crisp against the original trim." },
    { src: "/deck/6 deck/4.webp", label: "during — fresh railing & raw treads", tag: "During", caption: "New wood posts and railing fitted, treads rebuilt and ready for finish." },
    { src: "/deck/6 deck/3.webp", label: "before — taped, weathered staircase", tag: "Before", caption: "Worn, gray treads taped off for prep before rebuilding and refinishing." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this restoration.",
  materialsIntro:
    "Rebuilt wood where it counted and a crisp, weather-sealed two-tone finish — a porch restoration that respects the period detail and lasts.",
  materials: [
    { title: "Rebuilt treads & framing", body: "Worn stair treads and any soft framing replaced with fresh wood — the structural part that makes the staircase safe and solid again." },
    { title: "Fresh posts & railing", body: "New wood newel posts and railing fitted to match the porch and bring the entry back up to a clean, finished standard." },
    { title: "Two-tone paint & stain", body: "A warm terracotta porch-floor and tread finish against clean gray risers and balusters — sealed against the weather and cut crisp at every line." },
    { title: "Careful prep", body: "Surfaces taped, sanded and primed before finish so the paint and stain bite, hold and read sharp against the original Victorian trim." },
  ],

  areaTitle: "Front porch & staircase restoration in Doylestown & Lower Bucks County",
  areaParagraphs: [
    "Doylestown is full of older Victorians and craftsman homes whose front porches do most of the curb-appeal work — and are usually the first thing to weather. Restoring a porch properly means more than a coat of paint: it's rebuilding worn treads and soft framing, refitting railing to suit the period, then finishing with a sealed, weather-ready paint and stain scheme that holds up to foot traffic and seasons.",
    "AVI Exteriors is based in Levittown and restores porches, stairs and decks across Lower Bucks County and South Jersey — Doylestown, New Hope, Buckingham, Newtown, Yardley and beyond. Every job is run by our own crews with a written workmanship warranty. If your front porch has gone gray and tired, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Thomas R.",
    tag: "Porch Restoration · Doylestown, PA",
    initials: "T",
    content:
      "Our porch was the worst-looking part of an otherwise beautiful old house. AVI rebuilt the stairs, replaced the railing and finished it in this gorgeous terracotta-and-gray scheme — it completely changed the front of the home. Careful, period-correct work.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing" },
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want your front porch restored like this?",
  formSubhead:
    "Tell us a little about your porch and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

/* ----------------------------- Windows & Doors ----------------------------- */

export const fullHomeWindowReplacement: ProjectData = {
  hub: "windows",
  slug: "full-home-window-replacement",
  activeNav: "exteriors",

  seoTitle:
    "Full-Home Window Replacement in Levittown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors replaced every window in a Levittown, PA home with Energy Star double-hung vinyl — warmer, quieter rooms and lower bills in two days. Photos, materials and the full story. Free window estimates across Bucks County.",
  seoKeywords:
    "window replacement Levittown PA, vinyl double-hung windows Bucks County, Energy Star windows installer PA, full home window replacement Levittown, replacement windows Bucks County",
  canonical:
    "https://aviexteriors.com/windows/projects/full-home-window-replacement",
  ogTitle: "Full-Home Window Replacement · Levittown, PA | AVI Exteriors",
  ogDescription:
    "Every window in a Levittown home swapped for Energy Star double-hung vinyl — warmer, quieter, lower bills. See the install, materials and timeline.",
  serviceType: "Window Replacement",
  serviceDescription:
    "Full-home replacement with Energy Star double-hung vinyl windows, proper flashing and clean interior trim in Levittown and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Full-Home Window Replacement · Levittown",

  eyebrow: "Windows project",
  location: "Levittown, PA",
  title: "A full-home window replacement that made a drafty Levittown home warm and quiet again.",
  heroSubhead:
    "Every original single-pane window in a 1950s Levittowner swapped for Energy Star double-hung vinyl — Low-E, argon-filled and properly flashed — for warmer rooms, far less street noise and lower energy bills. Whole house done clean in two days, by our own crew.",
  tags: ["Vinyl", "Double-hung", "Energy Star", "Whole home"],
  heroPhotoLabel: "after — full-home window replacement",
  heroStat: { num: "2 days", numLabel: "whole home", sub: "Energy Star", subLabel: "Low-E + argon" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Levittown, PA 19057" },
    { label: "Home type", value: "1950s single-story Levittowner" },
    { label: "Scope", value: "Every window replaced" },
    { label: "Windows", value: "Energy Star double-hung vinyl" },
    { label: "Glass", value: "Low-E, argon-filled, dual-pane" },
    { label: "Count", value: "14 windows" },
    { label: "Timeline", value: "2 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From drafty single-panes to a warm, quiet, efficient home.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home still had most of its original single-pane windows — painted shut in places, drafty everywhere, and doing nothing to keep out winter cold or street noise. The homeowners were heating the outdoors and tired of cold spots by every window, but worried a full-home replacement would mean days of mess and disruption.",
  solutionTitle: "What we did",
  solutionBody:
    "We replaced all fourteen windows with Energy Star double-hung vinyl units — Low-E, argon-filled dual-pane glass in insulated frames. Each opening was measured precisely, the old window removed cleanly, and the new unit set square, insulated around the perimeter and properly flashed so air and water stay out. We finished every interior with clean trim and caulk, and tilt-in sashes make the new windows easy to clean from inside.",
  resultTitle: "The result",
  resultBody:
    "A noticeably warmer, quieter home with no more drafts by the glass — and the homeowners reported a real drop in their heating bills the first winter. The whole house was done in two days, every room cleaned up at the end of each day, and the new windows came with Energy Star efficiency and a strong manufacturer warranty.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old units out, new windows set, flashed and trimmed — the same Levittown home through each stage of the replacement.",
  gallery: [
    { src: "/windows/1 window/1.webp", label: "after — full-home window replacement", tag: "After", caption: "Crisp new double-hung windows across the whole elevation." },
    { src: "/windows/1 window/2.webp", label: "after — exterior elevation", tag: "After", caption: "Low-E, argon-filled dual-pane units set plumb and clean throughout." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this replacement.",
  materialsIntro:
    "Energy Star vinyl units set square and properly flashed — the install detail is what turns good windows into a warm, quiet, watertight home.",
  materials: [
    { title: "Energy Star vinyl windows", body: "Double-hung vinyl units with insulated frames and tilt-in sashes — low-maintenance, Energy Star rated and backed by a strong manufacturer warranty." },
    { title: "Low-E argon glass", body: "Dual-pane glass with a Low-E coating and argon fill to cut heat transfer, block UV fade and keep rooms warmer in winter and cooler in summer." },
    { title: "Proper flashing & insulation", body: "Every opening insulated around the perimeter and flashed so air and water stay out — the part that makes a replacement actually perform." },
    { title: "Clean interior finish", body: "Tidy trim and caulk at every window for a finished interior, with rooms cleaned up at the end of each work day." },
  ],

  areaTitle: "Window replacement in Levittown & Lower Bucks County",
  areaParagraphs: [
    "Levittown's mid-century homes are full of original or first-generation single-pane windows that have long since given up — drafty, hard to operate and a steady drain on heating and cooling bills. A full-home replacement with Energy Star double-hung vinyl is one of the most immediately noticeable upgrades you can make: warmer rooms, far less street noise and a real dent in your energy costs, with windows that tilt in to clean and never need painting.",
    "AVI Exteriors is based in Levittown and replaces windows across Lower Bucks County and South Jersey — Levittown, Fairless Hills, Bristol, Bensalem, Langhorne and beyond. Every install is handled by our own crews with precise measuring, proper flashing and a clean finish, backed by a written workmanship warranty on top of the manufacturer coverage. If your windows are drafty or painted shut, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Nancy F.",
    tag: "Window Replacement · Levittown, PA",
    initials: "N",
    content:
      "The difference is night and day — the house is warmer, so much quieter, and our heating bill actually dropped. They did all fourteen windows in two days and cleaned up so well you'd never know they were here. Highly recommend AVI.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Bay & Bow Windows", href: "/windows/bay-bow-windows" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Want warmer, quieter windows like these?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const bayWindowCasementInstall: ProjectData = {
  hub: "windows",
  slug: "bay-window-casement-install",
  activeNav: "exteriors",

  seoTitle:
    "Bay Window & Casement Install in Yardley, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors added a bay window and casements to a Yardley, PA home — more light, a built-in seat and crank-out ventilation. Photos, materials and the full story. Free window estimates across Bucks County.",
  seoKeywords:
    "bay window Yardley PA, casement windows Bucks County, bay window installer PA, casement window install Yardley, bay and casement windows Bucks County",
  canonical:
    "https://aviexteriors.com/windows/projects/bay-window-casement-install",
  ogTitle: "Bay Window & Casement Install · Yardley, PA | AVI Exteriors",
  ogDescription:
    "A flat Yardley wall opened up with a projecting bay window and crank-out casements — more light and air. See the install, materials and timeline.",
  serviceType: "Bay Window & Casement Installation",
  serviceDescription:
    "Bay window and casement installation with structural support, a built-in seat board and crank-out ventilation in Yardley and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Bay Window & Casement Install · Yardley",

  eyebrow: "Windows project",
  location: "Yardley, PA",
  title: "A bay window and casements that opened up a flat Yardley living room.",
  heroSubhead:
    "A plain flat wall became the best spot in the house — a projecting bay window with a built-in seat board floods the living room with light, while crank-out casements alongside bring in easy, breeze-catching ventilation. Structurally supported and properly flashed, by our own crew.",
  tags: ["Bay", "Casement", "Natural light", "Energy Star"],
  heroPhotoLabel: "after — bay window & casement install",
  heroStat: { num: "Bay + seat", numLabel: "projecting nook", sub: "Crank-out", subLabel: "casement airflow" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Yardley, PA 19067" },
    { label: "Home type", value: "Two-story colonial" },
    { label: "Scope", value: "Bay window + flanking casements" },
    { label: "Windows", value: "Vinyl bay + Energy Star casements" },
    { label: "Glass", value: "Low-E, argon-filled, dual-pane" },
    { label: "Feature", value: "Built-in seat board + storage" },
    { label: "Timeline", value: "2 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a flat, dim wall to a bright, projecting window nook.",
  challengeTitle: "The challenge",
  challengeBody:
    "The living room had one flat picture window that let in light but no air and added no character — the room felt dim and boxy. The homeowners wanted more daylight, a sense of depth, real ventilation, and ideally a cozy spot to sit by the window, all without a major addition.",
  solutionTitle: "What we did",
  solutionBody:
    "We removed the old flat unit and framed in a projecting vinyl bay window with proper structural support — a head board, cable support and an insulated seat board that creates a built-in nook with storage below. On either side we set Energy Star casements that crank out to catch a breeze and seal tight when closed. Everything is Low-E, argon-filled glass, fully flashed and insulated, and finished clean inside and out.",
  resultTitle: "The result",
  resultBody:
    "A living room that feels bigger, brighter and more inviting — the bay projects out to pull in light from three sides and gives the family a built-in window seat, while the casements finally bring real airflow into the room. Energy-efficient, structurally sound and weather-tight, it reads like it was always meant to be there.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old window out, bay framed and supported, casements set and finished — the same Yardley living room through each stage.",
  gallery: [
    { src: "/windows/2 window/1.webp", label: "after — bay window & casement install", tag: "After", caption: "A projecting bay flanked by crank-out casements, flooding the room with light." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this install.",
  materialsIntro:
    "A properly supported bay and tight-sealing casements in Low-E glass — light, air and a built-in nook, all weather-tight.",
  materials: [
    { title: "Vinyl bay window", body: "A projecting bay unit with insulated frames pulling light from three angles, plus an insulated seat board that builds in a window nook with storage." },
    { title: "Energy Star casements", body: "Crank-out casement windows that open fully to catch a breeze and compress to a tight seal when closed — Energy Star rated for efficiency." },
    { title: "Structural support", body: "Proper head board and cable support sized for the bay's projection — the engineering that keeps a bay window solid and true for the long haul." },
    { title: "Low-E argon glass", body: "Dual-pane Low-E, argon-filled glass throughout to cut heat transfer and UV fade while keeping the new nook comfortable year-round." },
  ],

  areaTitle: "Bay & casement windows in Yardley & Lower Bucks County",
  areaParagraphs: [
    "Swapping a flat window for a projecting bay is one of the highest-impact changes you can make to a room — it pulls in light from three sides, adds real architectural depth and, with a seat board, builds in a window nook you'll actually use. Pairing it with crank-out casements solves the other half: genuine, controllable ventilation that flat or fixed windows can't give you. Both seal tight and run on efficient Low-E glass.",
    "AVI Exteriors is based in Levittown and installs bay, bow and casement windows across Lower Bucks County and South Jersey — Yardley, Newtown, Washington Crossing, Langhorne, Morrisville and beyond. Every install includes proper structural support, flashing and a clean finish, backed by our own crews and a written workmanship warranty. If a room feels flat and dim, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Christine A.",
    tag: "Bay & Casement · Yardley, PA",
    initials: "C",
    content:
      "The bay window completely changed our living room — it's so much brighter and the window seat is everyone's favorite spot. The casements finally let us get a breeze through. AVI's crew was careful, clean and the framing feels totally solid.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Bay & Bow Windows", href: "/windows/bay-bow-windows" },
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Want to open up a room like this?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const steelEntryDoorSidelights: ProjectData = {
  hub: "windows",
  slug: "steel-entry-door-sidelights",
  activeNav: "exteriors",

  seoTitle:
    "Steel Entry Door & Sidelights in Newtown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors installed an insulated steel entry door with glass sidelights in Newtown, PA — better security, sealing and curb appeal. Photos, materials and the full story. Free door estimates across Bucks County.",
  seoKeywords:
    "steel entry door Newtown PA, entry door with sidelights Bucks County, exterior door installer PA, steel front door Newtown, entry door replacement Bucks County",
  canonical:
    "https://aviexteriors.com/windows/projects/steel-entry-door-sidelights",
  ogTitle: "Steel Entry Door & Sidelights · Newtown, PA | AVI Exteriors",
  ogDescription:
    "A tired Newtown entry replaced with an insulated steel door and glass sidelights — security, sealing and curb appeal. See the install and materials.",
  serviceType: "Entry Door Installation",
  serviceDescription:
    "Insulated steel entry door installation with glass sidelights, a new sill, weatherstripping and secure hardware in Newtown and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Steel Entry Door & Sidelights · Newtown",

  eyebrow: "Doors project",
  location: "Newtown, PA",
  title: "A steel entry door and sidelights that gave a Newtown home a secure, welcoming front.",
  heroSubhead:
    "A drafty, dated front door replaced with an insulated steel entry system — flanked by glass sidelights that brighten the foyer, sealed tight against the weather and fitted with a secure multi-point lockset. Stronger, warmer and far better-looking, by our own crew.",
  tags: ["Entry door", "Steel", "Sidelights", "Insulated"],
  heroPhotoLabel: "after — steel entry door & sidelights",
  heroStat: { num: "Insulated", numLabel: "steel core", sub: "Sidelights", subLabel: "brighter foyer" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Newtown, PA 18940" },
    { label: "Home type", value: "Two-story colonial" },
    { label: "Scope", value: "Entry door + glass sidelights" },
    { label: "Door", value: "Insulated steel, foam core" },
    { label: "Sidelights", value: "Low-E privacy glass, both sides" },
    { label: "Hardware", value: "Multi-point lockset + deadbolt" },
    { label: "Timeline", value: "1 working day" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a drafty, dated door to a secure, light-filled entry.",
  challengeTitle: "The challenge",
  challengeBody:
    "The old wood entry door had warped and let drafts straight into the foyer, the lock was tired and the whole entry looked dated and dark. The homeowners wanted something more secure and energy-efficient, but also brighter and more welcoming — the front door is the first thing anyone sees.",
  solutionTitle: "What we did",
  solutionBody:
    "We removed the old door and frame entirely and installed a new insulated steel entry system — a foam-core steel door that resists warping and dents, hung in a fresh, square frame with a new sill and full weatherstripping. Glass sidelights with Low-E privacy glass went in on both sides to pull daylight into the foyer without sacrificing privacy. We fitted a secure multi-point lockset and deadbolt, and finished the trim clean inside and out.",
  resultTitle: "The result",
  resultBody:
    "A front entry that's now secure, sealed and genuinely welcoming — no more drafts, a solid steel door that won't warp, and sidelights that brighten what used to be a dark foyer. The multi-point lock adds real security, and the whole entry lifts the curb appeal of the house. Done in a single day.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old door out, new frame and sill, steel door and sidelights set — the same Newtown entry through each stage.",
  gallery: [
    { src: "/windows/3 window/1.webp", label: "after — steel entry door & sidelights", tag: "After", caption: "A secure insulated steel entry flanked by light-filled glass sidelights — a brighter, more welcoming front." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this entry.",
  materialsIntro:
    "An insulated steel door, Low-E sidelights and a properly sealed, secure frame — strength, efficiency and curb appeal in one entry system.",
  materials: [
    { title: "Insulated steel door", body: "A foam-core steel door that resists warping, denting and forced entry far better than wood — energy-efficient and low-maintenance." },
    { title: "Low-E glass sidelights", body: "Privacy-glass sidelights on both sides with a Low-E coating — daylight into the foyer without the heat transfer or the loss of privacy." },
    { title: "New sill & weatherstrip", body: "A fresh sill, full weatherstripping and proper flashing so the entry seals tight against drafts and water." },
    { title: "Multi-point security lockset", body: "A multi-point lockset and deadbolt that secures the door at several points along the frame for genuine added protection." },
  ],

  areaTitle: "Entry doors in Newtown & Lower Bucks County",
  areaParagraphs: [
    "An old wood entry door is often the single drafty, insecure weak point on an otherwise solid home — warped, hard to lock and leaking heat right at the foyer. An insulated steel entry door fixes all of that at once: it resists warping and forced entry, seals tight and cuts drafts, and adding glass sidelights turns a dark entry into a bright, welcoming one. It's also one of the best curb-appeal-per-dollar upgrades you can make.",
    "AVI Exteriors is based in Levittown and installs entry, storm and patio doors across Lower Bucks County and South Jersey — Newtown, Yardley, Langhorne, Richboro, Washington Crossing and beyond. Every door is set in a properly sealed, secure frame by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your front door is drafty or dated, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Brian H.",
    tag: "Steel Entry Door · Newtown, PA",
    initials: "B",
    content:
      "Our old door was warped and you could feel the cold pouring in. The new steel door is solid, seals perfectly, and the sidelights made our foyer so much brighter. The multi-point lock feels really secure. AVI knocked it out in a day — great work.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Storm Doors", href: "/windows/storm-doors" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Want a secure, welcoming entry like this?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const slidingPatioDoorReplacement: ProjectData = {
  hub: "windows",
  slug: "sliding-patio-door-replacement",
  activeNav: "exteriors",

  seoTitle:
    "Sliding Patio Door Replacement in Langhorne, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors replaced a sticking, drafty patio door in Langhorne, PA with a smooth-gliding insulated sliding door — better sealing, security and light. Photos, materials and the full story. Free door estimates across Bucks County.",
  seoKeywords:
    "sliding patio door Langhorne PA, patio door replacement Bucks County, sliding glass door installer PA, patio door Langhorne, insulated sliding door Bucks County",
  canonical:
    "https://aviexteriors.com/windows/projects/sliding-patio-door-replacement",
  ogTitle: "Sliding Patio Door Replacement · Langhorne, PA | AVI Exteriors",
  ogDescription:
    "A sticking, drafty patio door in Langhorne replaced with a smooth, insulated sliding door — better seal, security and light. See the install and materials.",
  serviceType: "Patio Door Replacement",
  serviceDescription:
    "Insulated sliding patio door replacement with a new sill track, Low-E glass and secure locking in Langhorne and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Sliding Patio Door Replacement · Langhorne",

  eyebrow: "Doors project",
  location: "Langhorne, PA",
  title: "A sliding patio door replacement that fixed a sticking, drafty back wall in Langhorne.",
  heroSubhead:
    "A heavy, sticking patio door that leaked drafts and barely locked got swapped for a smooth-gliding insulated sliding door — Low-E glass, a clean new track and a secure lockset. Easy to open, sealed tight and far brighter, by our own crew.",
  tags: ["Sliding", "Patio", "Insulated", "Low-E"],
  heroPhotoLabel: "after — sliding patio door replacement",
  heroStat: { num: "Glides smooth", numLabel: "new track", sub: "Sealed", subLabel: "no more drafts" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Langhorne, PA 19047" },
    { label: "Home type", value: "Two-story single-family" },
    { label: "Scope", value: "Patio door replacement + trim" },
    { label: "Door", value: "Insulated vinyl sliding patio door" },
    { label: "Glass", value: "Low-E, argon-filled, tempered" },
    { label: "Hardware", value: "Smooth glide + secure latch lock" },
    { label: "Timeline", value: "1 working day" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a sticking, drafty slider to a smooth, sealed back wall.",
  challengeTitle: "The challenge",
  challengeBody:
    "The old aluminum patio door had become a daily annoyance — it stuck and screeched on a worn track, dropped cold drafts into the family room, fogged between the panes, and the latch barely caught. The homeowners wanted something that actually glided, sealed tight and locked securely, since it was the main way out to the yard.",
  solutionTitle: "What we did",
  solutionBody:
    "We removed the failing aluminum slider and installed a new insulated vinyl sliding patio door with tempered Low-E, argon-filled glass. The opening was squared, insulated and flashed, and the door set on a fresh, smooth-rolling track so it glides with one hand. A secure latch-style lock replaced the worn hardware, and we finished the interior and exterior trim clean and weather-tight.",
  resultTitle: "The result",
  resultBody:
    "A back-wall door that's a pleasure to use again — it glides open with a touch, seals tight against drafts, no longer fogs, and locks securely. The Low-E glass keeps the family room more comfortable and cuts UV fade on the floors and furniture, and the clean new frame brightens the whole wall. Done in a single day.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old slider out, opening prepped, new insulated door set and trimmed — the same Langhorne back wall through each stage.",
  gallery: [
    { src: "/windows/8 windows/1.webp", label: "after — sliding patio door replacement", tag: "After", caption: "A smooth-gliding insulated patio door — Low-E tempered glass, sealed and secure." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this replacement.",
  materialsIntro:
    "An insulated sliding door on a fresh track with Low-E tempered glass — smooth operation, a tight seal and a secure lock in one swap.",
  materials: [
    { title: "Insulated vinyl slider", body: "A vinyl sliding patio door with an insulated frame that resists drafts and condensation — low-maintenance and far more efficient than old aluminum." },
    { title: "Low-E tempered glass", body: "Argon-filled, Low-E tempered glass for safety, comfort and reduced UV fade on floors and furniture — no more fogged-up panes." },
    { title: "Smooth-glide track", body: "A fresh, smooth-rolling track and rollers so the door opens easily with one hand and keeps doing so for years." },
    { title: "Secure latch lock", body: "A solid latch-style lock that catches reliably and secures the main entrance to the yard." },
  ],

  areaTitle: "Patio door replacement in Langhorne & Lower Bucks County",
  areaParagraphs: [
    "An old aluminum patio slider is one of the most-used and most-neglected doors in the house — and when it starts sticking, fogging and leaking drafts, it's both a daily annoyance and an energy and security weak point. A new insulated sliding door fixes all of it: smooth one-hand operation on a fresh track, a tight seal against drafts, Low-E glass that cuts UV fade, and a lock that actually catches.",
    "AVI Exteriors is based in Levittown and replaces patio, sliding, entry and storm doors across Lower Bucks County and South Jersey — Langhorne, Levittown, Newtown, Feasterville, Bensalem and beyond. Every door is set square, sealed and flashed by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your patio door sticks or leaks, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Steven C.",
    tag: "Patio Door · Langhorne, PA",
    initials: "S",
    content:
      "Our old slider was a daily fight — it stuck and the cold poured in. The new one glides with one finger and seals up tight, and the family room is noticeably more comfortable. AVI had it swapped out and trimmed in a single day. Great experience.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Patio door sticking or leaking drafts?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const casementWindowsRenovation: ProjectData = {
  hub: "windows",
  slug: "casement-windows-renovation",
  activeNav: "exteriors",

  seoTitle:
    "Casement Windows Renovation in Bristol, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors replaced tired windows with Energy Star casements in Bristol, PA — crank-out airflow, tight sealing and an unobstructed view. Photos, materials and the full story. Free window estimates across Bucks County.",
  seoKeywords:
    "casement windows Bristol PA, Energy Star windows Bucks County, casement window installer PA, crank out windows Bristol, casement window replacement Bucks County",
  canonical:
    "https://aviexteriors.com/windows/projects/casement-windows-renovation",
  ogTitle: "Casement Windows Renovation · Bristol, PA | AVI Exteriors",
  ogDescription:
    "Tired windows in Bristol renovated with Energy Star crank-out casements — airflow, a tight seal and clear views. See the install, materials and timeline.",
  serviceType: "Casement Window Installation",
  serviceDescription:
    "Energy Star casement window installation with crank-out operation, tight compression seals and unobstructed glass in Bristol and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Casement Windows Renovation · Bristol",

  eyebrow: "Windows project",
  location: "Bristol, PA",
  title: "A casement window renovation that brought airflow and clear views to a Bristol home.",
  heroSubhead:
    "Tired, hard-to-open windows replaced with Energy Star casements — crank-out sashes that open fully for a real breeze, compress to a tight seal against drafts, and give a clean, mullion-free view. Efficient, easy to operate and weather-tight, by our own crew.",
  tags: ["Casement", "Energy Star", "Crank-out", "Clear view"],
  heroPhotoLabel: "after — casement windows renovation",
  heroStat: { num: "Crank-out", numLabel: "full airflow", sub: "Tight seal", subLabel: "compression close" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Bristol, PA 19007" },
    { label: "Home type", value: "Two-story single-family" },
    { label: "Scope", value: "Multiple windows to casements" },
    { label: "Windows", value: "Energy Star vinyl casements" },
    { label: "Glass", value: "Low-E, argon-filled, dual-pane" },
    { label: "Operation", value: "Crank-out, compression seal" },
    { label: "Timeline", value: "2 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From stiff, leaky sashes to easy airflow and a tight seal.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home's older windows had become stiff and awkward to open, leaked air around the sashes, and their thick frames and dividers chopped up the view. The homeowners wanted windows that were genuinely easy to operate, brought in real ventilation, sealed tight against drafts and let them actually see out.",
  solutionTitle: "What we did",
  solutionBody:
    "We replaced the tired units with Energy Star vinyl casement windows. Casements crank outward on a smooth mechanism so they open fully for maximum airflow — and because the sash presses against the frame as it closes, they seal tighter than a typical double-hung. We measured each opening, set every unit square, insulated and flashed the perimeters, and chose slim-frame units with Low-E argon glass for a clean, largely unobstructed view. Clean trim finished each one inside and out.",
  resultTitle: "The result",
  resultBody:
    "Windows that are effortless to open with a turn of the handle, pull in a real cross-breeze, and seal up tight and drafts-free when closed. The slim frames and dual-pane Low-E glass deliver clearer views and better efficiency, and the homeowners noticed a more comfortable, quieter home right away. Whole job done clean in two days.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old sashes out, casements set, flashed and trimmed — the same Bristol home through each stage of the renovation.",
  gallery: [
    { src: "/windows/5 window/1.webp", label: "after — casement windows renovation", tag: "After", caption: "Crank-out casements with slim frames and Low-E glass — full airflow, a clean view." },
    { src: "/windows/5 window/2.webp", label: "after — clear, slim-frame view", tag: "After", caption: "Sashes compressing tight to the frame for a draft-free, efficient close." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this renovation.",
  materialsIntro:
    "Energy Star casements set square and sealed — full crank-out airflow, a compression-tight close and a clean, efficient view.",
  materials: [
    { title: "Energy Star casements", body: "Vinyl casement windows that crank fully open for maximum ventilation and compress to a tight seal when closed — Energy Star rated and low-maintenance." },
    { title: "Low-E argon glass", body: "Dual-pane Low-E, argon-filled glass to cut heat transfer and UV fade while keeping rooms comfortable in every season." },
    { title: "Compression seal", body: "The casement sash presses against the frame as it closes, sealing tighter against drafts than a typical sliding-sash window." },
    { title: "Slim-frame, clear view", body: "Narrow frames and mullion-free glass for a clean, largely unobstructed view out, set square and properly flashed." },
  ],

  areaTitle: "Casement windows in Bristol & Lower Bucks County",
  areaParagraphs: [
    "When older windows get stiff to open and leaky around the sashes, casements are an upgrade worth considering over a like-for-like swap. Because they crank outward and the sash compresses against the frame, casements open fully for a strong cross-breeze and seal tighter than double-hungs when closed — a real win for both ventilation and efficiency. Their slim frames also give you a cleaner, clearer view out.",
    "AVI Exteriors is based in Levittown and installs casement, double-hung, bay and bow windows across Lower Bucks County and South Jersey — Bristol, Croydon, Levittown, Bensalem, Fairless Hills and beyond. Every window is measured, set square, flashed and finished clean by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your windows are stiff or drafty, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Pamela J.",
    tag: "Casement Windows · Bristol, PA",
    initials: "P",
    content:
      "I love that they open all the way with just a turn of the handle — we finally get a real breeze through. They seal up tight when it's cold, and the view is so much clearer without those chunky frames. AVI did a clean, careful job in two days.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Replacement Windows", href: "/windows/replacement-windows" },
    { label: "Bay & Bow Windows", href: "/windows/bay-bow-windows" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Want easy-airflow casements like these?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const stormDoorAddition: ProjectData = {
  hub: "windows",
  slug: "storm-door-addition",
  activeNav: "exteriors",

  seoTitle:
    "Storm Door Addition in Doylestown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors added a full-view storm door in Doylestown, PA — an extra weather barrier, interchangeable screen for airflow and protection for the entry door. Photos, materials and the full story. Free door estimates across Bucks County.",
  seoKeywords:
    "storm door Doylestown PA, storm door installer Bucks County, full view storm door PA, screen storm door Doylestown, storm door addition Bucks County",
  canonical: "https://aviexteriors.com/windows/projects/storm-door-addition",
  ogTitle: "Storm Door Addition · Doylestown, PA | AVI Exteriors",
  ogDescription:
    "A full-view storm door added to a Doylestown entry — extra weather barrier, screen airflow and door protection. See the install, materials and timeline.",
  serviceType: "Storm Door Installation",
  serviceDescription:
    "Full-view storm door installation with interchangeable screen, secure closer and weatherstripping in Doylestown and across Bucks County, PA.",

  hubLabel: "Windows & Doors",
  hubHref: "/windows",
  breadcrumbName: "Storm Door Addition · Doylestown",

  eyebrow: "Doors project",
  location: "Doylestown, PA",
  title: "A storm door addition that added airflow and a weather barrier to a Doylestown entry.",
  heroSubhead:
    "A full-view storm door added in front of the main entry — an extra layer against wind and rain in winter, an interchangeable screen for a breeze in summer, and year-round protection for the entry door behind it. Clean, secure and dialed in, by our own crew.",
  tags: ["Storm door", "Screen", "Full-view", "Weather barrier"],
  heroPhotoLabel: "after — full-view storm door",
  heroStat: { num: "Screen + glass", numLabel: "interchangeable", sub: "Year-round", subLabel: "weather barrier" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Doylestown, PA 18901" },
    { label: "Home type", value: "Two-story colonial" },
    { label: "Scope", value: "Storm door addition over entry" },
    { label: "Door", value: "Full-view aluminum storm door" },
    { label: "Panels", value: "Interchangeable glass + screen" },
    { label: "Hardware", value: "Secure closer + handle lock" },
    { label: "Timeline", value: "Half a working day" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From an exposed entry to a protected, breeze-friendly front door.",
  challengeTitle: "The challenge",
  challengeBody:
    "The home's entry door took the full brunt of wind-driven rain and winter weather, and on nice days the homeowners had no way to let fresh air in without leaving the main door wide open. They wanted an extra weather barrier to protect and insulate the entry, plus the option of a screen for ventilation — without hiding their nice front door.",
  solutionTitle: "What we did",
  solutionBody:
    "We installed a full-view aluminum storm door sized and fitted to the existing entry — full glass to show off the front door behind it, with an interchangeable screen panel that swaps in for airflow in warmer months. We set it square in the opening with weatherstripping for a tight seal, fitted a smooth, adjustable closer and a secure handle lock, and finished it clean so it reads as a deliberate part of the entry, not an afterthought.",
  resultTitle: "The result",
  resultBody:
    "An entry that's now protected and flexible — the storm door takes the weather off the main door, adds a layer of insulation against winter drafts, and the screen panel lets the family open up for a breeze whenever they want. The full-view glass keeps the entry door on display, and the whole thing went in cleanly in half a day.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Measured, fitted and hung with closer and lock set — the same Doylestown entry through each stage of the addition.",
  gallery: [
    { src: "/windows/6 window/1.webp", label: "after — storm door addition", tag: "After", caption: "A full-view storm door with an interchangeable screen — a protected, flexible entry that still looks intentional." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this addition.",
  materialsIntro:
    "A full-view storm door with an interchangeable screen, a tight seal and secure hardware — weather protection and airflow without hiding the entry.",
  materials: [
    { title: "Full-view storm door", body: "An aluminum storm door with full glass that protects and insulates the entry while keeping your front door on display behind it." },
    { title: "Interchangeable screen", body: "A screen panel that swaps in for the glass in warmer months — fresh-air ventilation through the entry without opening the main door." },
    { title: "Weatherstripped seal", body: "Set square in the opening with full weatherstripping so it seals tight and adds a real barrier against wind and rain." },
    { title: "Closer & secure lock", body: "A smooth, adjustable closer so the door shuts gently every time, plus a secure handle lock for the screen-open months." },
  ],

  areaTitle: "Storm doors in Doylestown & Lower Bucks County",
  areaParagraphs: [
    "A storm door is a small addition that pulls real weight: it shields your entry door from wind-driven rain and sun, adds an insulating air gap against winter drafts, and — with an interchangeable screen — lets you open the house up for a breeze on nice days without leaving the main door wide open. A full-view model does all that while keeping a good-looking front door on display rather than covering it up.",
    "AVI Exteriors is based in Levittown and installs storm, entry, patio and sliding doors across Lower Bucks County and South Jersey — Doylestown, New Britain, Chalfont, Warrington, Newtown and beyond. Every door is fitted square, sealed and dialed in by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If you want to protect your entry and add airflow, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Joanne M.",
    tag: "Storm Door · Doylestown, PA",
    initials: "J",
    content:
      "Such a simple thing that makes a big difference — our entry door is protected now and we can pop the screen in to get fresh air through the house in spring. The full glass means you still see our nice front door. AVI fitted it perfectly in an afternoon.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Storm Doors", href: "/windows/storm-doors" },
    { label: "Entry Doors", href: "/windows/entry-doors" },
    { label: "Patio & Sliding Doors", href: "/windows/patio-sliding-doors" },
    { label: "All Windows & Doors", href: "/windows" },
  ],

  formTitle: "Want to protect your entry and add airflow?",
  formSubhead:
    "Tell us a little about your home and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

/** All project case-study pages, keyed for lookup / iteration. */
export const allProjects: Record<string, ProjectData> = {
  "full-home-vinyl-re-side": fullHomeVinylReSide,
  "james-hardie-fiber-cement-refresh": jamesHardieFiberCementRefresh,
  "insulated-siding-trim": insulatedSidingTrim,
  "two-tone-siding-stone": twoToneSidingStone,
  "siding-seamless-gutters": sidingSeamlessGutters,
  "storm-damage-siding-replacement": stormDamageSidingReplacement,
  "trex-composite-deck-pergola": trexCompositeDeckPergola,
  "two-tier-backyard-deck": twoTierBackyardDeck,
  "cedar-deck-cafe-lighting": cedarDeckCafeLighting,
  "poolside-deck-resurface": poolsideDeckResurface,
  "covered-porch-deck-combo": coveredPorchDeckCombo,
  "wraparound-hillside-deck": wraparoundHillsideDeck,
  "full-home-window-replacement": fullHomeWindowReplacement,
  "bay-window-casement-install": bayWindowCasementInstall,
  "steel-entry-door-sidelights": steelEntryDoorSidelights,
  "sliding-patio-door-replacement": slidingPatioDoorReplacement,
  "casement-windows-renovation": casementWindowsRenovation,
  "storm-door-addition": stormDoorAddition,
};
