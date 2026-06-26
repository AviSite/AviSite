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
  gallery: { label: string; tag: string; caption: string }[];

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
    { label: "before — faded original siding", tag: "Before", caption: "Original siding — chalked, cracked and pulling loose after 30 years." },
    { label: "during — tear-off & house wrap", tag: "During", caption: "Stripped to the sheathing, soft plywood replaced, fresh house wrap taped." },
    { label: "after — front elevation", tag: "After", caption: "New CertainTeed double-4 vinyl in Granite Gray with crisp white trim." },
    { label: "detail — window trim & wrap", tag: "Detail", caption: "Custom-bent aluminum trim wrapped tight around every window." },
    { label: "detail — seamless gutters", tag: "Detail", caption: "Color-matched seamless K-style gutters and downspouts." },
    { label: "after — side elevation", tag: "After", caption: "Clean, square lines down every run — no waves, no gaps." },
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
    { label: "before — peeling painted siding", tag: "Before", caption: "Original painted wood siding — chipped and chalking after years of repainting." },
    { label: "during — tear-off & dry-in", tag: "During", caption: "Old siding stripped, sheathing inspected and wrapped with fresh weather barrier." },
    { label: "after — front elevation", tag: "After", caption: "James Hardie HardiePlank in Arctic White with crisp charcoal trim accents." },
    { label: "detail — corner & trim", tag: "Detail", caption: "Custom-bent aluminum trim wrapping every corner and window clean." },
    { label: "detail — Cedarmill texture", tag: "Detail", caption: "Color-through Cedarmill boards — the warmth of wood with none of the upkeep." },
    { label: "after — side elevation", tag: "After", caption: "Consistent reveal down every course — straight, square and built to last." },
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
    { label: "before — thin, wavy vinyl", tag: "Before", caption: "Original builder-grade vinyl — thin, rippled and offering no insulation." },
    { label: "during — tear-off & house wrap", tag: "During", caption: "Stripped to the sheathing and wrapped in fresh weather barrier." },
    { label: "during — foam-backed panels", tag: "During", caption: "Contoured foam backing going up — roughly R-4 of continuous insulation." },
    { label: "after — front elevation", tag: "After", caption: "Insulated double-4 vinyl in Sandstone with crisp white trim." },
    { label: "detail — flat, dent-resistant face", tag: "Detail", caption: "Foam support lays the face flat and helps it shrug off impacts." },
    { label: "after — side elevation", tag: "After", caption: "Straight, even courses down every run — no waves, no gaps." },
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
    { label: "before — flat single-color siding", tag: "Before", caption: "Original siding — one faded color, no contrast and a flat, plain entry." },
    { label: "during — house wrap & layout", tag: "During", caption: "Stripped and wrapped, with the two-tone and stone layout set out." },
    { label: "during — stone wainscot", tag: "During", caption: "Manufactured stone veneer going up over lath and a drainage detail." },
    { label: "after — front elevation", tag: "After", caption: "Pewter body, Linen gables and a gray stone wainscot at the entry." },
    { label: "detail — stone & trim", tag: "Detail", caption: "Stone meeting crisp custom trim — clean lines, proper flashing." },
    { label: "after — entry close-up", tag: "After", caption: "A stronger, more welcoming entry that anchors the whole front." },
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
    { label: "before — faded siding, leaky gutters", tag: "Before", caption: "Tired siding and sectional gutters leaking at every joint." },
    { label: "during — tear-off & house wrap", tag: "During", caption: "Stripped to the sheathing and wrapped in fresh weather barrier." },
    { label: "during — forming seamless gutters", tag: "During", caption: "Seamless K-style gutters formed on-site — one continuous run per side." },
    { label: "after — front elevation", tag: "After", caption: "New Clay double-4 vinyl with color-matched seamless gutters." },
    { label: "detail — gutter & downspout", tag: "Detail", caption: "Proper slope and downspouts routed cleanly away from the foundation." },
    { label: "after — eave line", tag: "After", caption: "A clean, capped eave line with no joints and no sag." },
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
    { label: "before — wind-torn siding", tag: "Before", caption: "Panels ripped off the windward wall, house wrap exposed to the weather." },
    { label: "during — same-day tarp & secure", tag: "During", caption: "Wall tarped and secured the same day to stop further water intrusion." },
    { label: "during — documenting the damage", tag: "During", caption: "Full damage photographed and documented for the insurance claim." },
    { label: "during — re-flash & repair wrap", tag: "During", caption: "House wrap repaired and windows re-flashed before new panels go up." },
    { label: "after — color-matched repair", tag: "After", caption: "New double-4 vinyl matched to the existing color and profile." },
    { label: "after — blended elevation", tag: "After", caption: "Repaired courses blended into the old — one continuous, weather-tight wall." },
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
    "Trex Composite Deck & Pergola in Levittown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a low-maintenance Trex composite deck with a custom pergola in Levittown, PA — hidden fasteners, aluminum rail and a shaded sitting area. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "Trex composite deck Levittown PA, composite decking Bucks County, pergola builder PA, Trex deck installer Levittown, composite deck with pergola Bucks County",
  canonical:
    "https://aviexteriors.com/decks/projects/trex-composite-deck-pergola",
  ogTitle: "Trex Composite Deck & Pergola · Levittown, PA | AVI Exteriors",
  ogDescription:
    "A Levittown backyard transformed with a low-maintenance Trex composite deck and a custom shade pergola — see the build, materials and timeline.",
  serviceType: "Composite Deck & Pergola Construction",
  serviceDescription:
    "Trex composite deck construction with hidden fasteners, aluminum railing and a custom pergola in Levittown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Trex Composite Deck & Pergola · Levittown",

  eyebrow: "Deck project",
  location: "Levittown, PA",
  title: "A Trex composite deck and shade pergola that turned a bare Levittown yard into a room outdoors.",
  heroSubhead:
    "A flat, unused backyard became a low-maintenance outdoor living space — a Trex composite deck set with hidden fasteners, clean aluminum railing and a custom cedar-tone pergola throwing shade over the sitting area. No splinters, no annual staining, built by our own crew.",
  tags: ["Composite", "Pergola", "Aluminum rail", "Hidden fasteners"],
  heroPhotoLabel: "after — Trex composite deck & pergola",
  heroStat: { num: "25-yr", numLabel: "Trex warranty", sub: "320 sqft", subLabel: "deck + pergola" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Levittown, PA 19055" },
    { label: "Home type", value: "Single-story ranch" },
    { label: "Scope", value: "Composite deck + custom pergola" },
    { label: "Decking", value: "Trex Transcend, hidden fasteners" },
    { label: "Railing", value: "Powder-coated aluminum" },
    { label: "Size", value: "~320 sq ft deck" },
    { label: "Timeline", value: "5 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From bare grass to a shaded, low-maintenance outdoor room.",
  challengeTitle: "The challenge",
  challengeBody:
    "The homeowners had a flat, unused backyard and a sliding door that opened onto nothing but grass. They wanted a real outdoor living space they could actually use — somewhere to sit and eat in the shade — but they were done with the wood-deck cycle of sanding and staining every couple of years.",
  solutionTitle: "What we did",
  solutionBody:
    "We poured proper footings below the frost line and framed a level, code-built substructure, then laid Trex Transcend composite boards set with hidden fasteners for a clean, screw-free surface. Powder-coated aluminum railing keeps sightlines open to the yard. Over the sitting area we built a custom cedar-tone pergola on structural posts, tied into the deck framing, to throw shade through the afternoon without blocking the breeze.",
  resultTitle: "The result",
  resultBody:
    "A backyard that finally gets used — a cool, shaded spot off the kitchen for meals and evenings out, with decking that won't splinter, rot or need staining and a 25-year Trex warranty behind it. Low-maintenance from here on out, and built to handle Bucks County seasons.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Footings, framing, composite boards and the finished pergola — the same Levittown yard through each stage of the build.",
  gallery: [
    { label: "before — bare backyard", tag: "Before", caption: "Flat, unused grass with a sliding door opening onto nothing." },
    { label: "during — footings & framing", tag: "During", caption: "Frost-depth footings and a level, code-built substructure going in." },
    { label: "during — composite boards", tag: "During", caption: "Trex Transcend boards set with hidden fasteners for a clean surface." },
    { label: "after — finished deck", tag: "After", caption: "Low-maintenance composite deck with open aluminum railing." },
    { label: "detail — custom pergola", tag: "Detail", caption: "Cedar-tone pergola on structural posts shading the sitting area." },
    { label: "after — outdoor living space", tag: "After", caption: "A shaded outdoor room off the kitchen, ready to use." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Premium composite over a properly built structure — the framing you don't see is what keeps the surface you do see solid for decades.",
  materials: [
    { title: "Trex Transcend decking", body: "Capped composite boards that resist fading, staining and scratching — no sanding or staining, backed by a 25-year limited warranty." },
    { title: "Code-built substructure", body: "Frost-depth concrete footings and a properly spanned, level frame — the part that makes a deck feel solid and last." },
    { title: "Aluminum railing", body: "Powder-coated aluminum rail with slim balusters — open sightlines to the yard, no rust, no repainting." },
    { title: "Custom shade pergola", body: "Structural-post pergola in a cedar tone, tied into the deck framing, sized to shade the sitting area without blocking the breeze." },
  ],

  areaTitle: "Composite decks & pergolas in Levittown & Lower Bucks County",
  areaParagraphs: [
    "Levittown's flat lots are made for outdoor living, but a plain wood deck means years of sanding and staining to keep it from graying and splintering. A capped composite deck like Trex ends that cycle entirely — it holds its color, resists scratches and stains, and stays splinter-free for bare feet. Add a pergola and you turn a hot, exposed deck into a shaded room you'll actually use through the summer.",
    "AVI Exteriors is based in Levittown and builds composite decks and pergolas across Lower Bucks County and South Jersey — Levittown, Fairless Hills, Bristol, Bensalem, Langhorne and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your backyard's sitting empty, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Karen S.",
    tag: "Composite Deck & Pergola · Levittown, PA",
    initials: "K",
    content:
      "We use the deck every single evening now — the pergola makes such a difference in the afternoon sun. The Trex looks fantastic and we love that there's nothing to stain or sand. AVI's crew was meticulous and the framing is rock solid.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Pergolas & Covered Decks", href: "/decks/pergolas-covered-decks" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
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
    "Two-Tier Backyard Deck in Yardley, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a multi-level deck with cable railing in Yardley, PA — separate dining and lounge tiers with wide stairs and open views. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "two-tier deck Yardley PA, multi-level deck Bucks County, cable railing deck PA, multi level deck builder Yardley, backyard deck contractor Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/two-tier-backyard-deck",
  ogTitle: "Two-Tier Backyard Deck · Yardley, PA | AVI Exteriors",
  ogDescription:
    "A sloped Yardley backyard turned into a two-level deck with cable railing — separate dining and lounge zones. See the build, materials and timeline.",
  serviceType: "Multi-Level Deck Construction",
  serviceDescription:
    "Multi-level deck construction with cable railing, wide transition stairs and defined dining and lounge tiers in Yardley and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Two-Tier Backyard Deck · Yardley",

  eyebrow: "Deck project",
  location: "Yardley, PA",
  title: "A two-tier deck that turned a sloped Yardley backyard into two outdoor rooms.",
  heroSubhead:
    "A backyard that fell away from the house became a designed, multi-level deck — an upper dining tier off the kitchen, wide stairs down to a lower lounge level, and slim cable railing that keeps the views wide open. Composite surface, built to code by our own crew.",
  tags: ["Multi-level", "Cable rail", "Composite", "Custom stairs"],
  heroPhotoLabel: "after — two-tier backyard deck",
  heroStat: { num: "2 tiers", numLabel: "dining + lounge", sub: "6 days", subLabel: "start to finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Yardley, PA 19067" },
    { label: "Home type", value: "Two-story colonial on a slope" },
    { label: "Scope", value: "Two-level deck + transition stairs" },
    { label: "Decking", value: "Capped composite, two tones" },
    { label: "Railing", value: "Stainless cable rail, metal posts" },
    { label: "Levels", value: "Upper dining + lower lounge" },
    { label: "Timeline", value: "6 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From an awkward slope to two usable, defined outdoor rooms.",
  challengeTitle: "The challenge",
  challengeBody:
    "The backyard dropped away steeply from the kitchen door, leaving a stretch of unusable slope and a long step down to the grass. The homeowners wanted distinct spaces — somewhere to eat right off the kitchen and a separate spot to relax lower down — without a wall of railing blocking the view across the yard.",
  solutionTitle: "What we did",
  solutionBody:
    "We worked with the grade instead of against it, framing an upper tier level with the kitchen door for dining and a lower tier for lounging, joined by a wide, gentle run of stairs that doubles as casual seating. Capped composite decking in two complementary tones separates the levels visually. Stainless cable railing on slim metal posts keeps the whole thing feeling open, so the deck reads as part of the yard rather than a barrier across it.",
  resultTitle: "The result",
  resultBody:
    "Two genuinely different outdoor rooms on what used to be wasted slope — a dining level that flows from the kitchen and a lounge level that feels tucked into the yard. The cable railing keeps sightlines wide open, the composite never needs staining, and the whole structure is engineered and permitted to handle Bucks County weather and gatherings alike.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Working the slope, framing two tiers, cable railing and the finished levels — the same Yardley yard through each stage.",
  gallery: [
    { label: "before — sloped, unused yard", tag: "Before", caption: "A steep drop from the kitchen door with no usable outdoor space." },
    { label: "during — multi-level framing", tag: "During", caption: "Two tiers framed into the grade with frost-depth footings." },
    { label: "during — cable rail install", tag: "During", caption: "Slim metal posts and stainless cable run going in for open views." },
    { label: "after — upper dining tier", tag: "After", caption: "A dining level flush with the kitchen door, ready for the table." },
    { label: "detail — transition stairs", tag: "Detail", caption: "Wide, gentle stairs that double as casual seating between levels." },
    { label: "after — lower lounge tier", tag: "After", caption: "A separate lounge level tucked lower into the yard." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Capped composite and cable rail over a multi-level structure engineered for the grade — defined spaces, open views, built to last.",
  materials: [
    { title: "Two-tone capped composite", body: "Fade- and stain-resistant composite boards in two complementary tones to visually separate the dining and lounge tiers — no staining, ever." },
    { title: "Multi-level structure", body: "Frost-depth footings and two independently framed, code-built tiers tied together with a wide transition stair." },
    { title: "Stainless cable railing", body: "Tensioned stainless cable on slim metal posts — code-compliant safety with nearly invisible sightlines across the yard." },
    { title: "Wide transition stairs", body: "A generous run of stairs between levels, built deep enough to double as casual overflow seating." },
  ],

  areaTitle: "Multi-level decks in Yardley & Lower Bucks County",
  areaParagraphs: [
    "A lot of Yardley and Bucks County lots slope away from the house, which is exactly where a multi-level deck shines — instead of fighting the grade with one big platform and a long staircase, you step the deck down with it and get distinct, usable zones along the way. Cable railing keeps those open hillside and yard views you bought the lot for, where traditional balusters would wall them off.",
    "AVI Exteriors is based in Levittown and builds multi-level and custom decks across Lower Bucks County and South Jersey — Yardley, Newtown, Washington Crossing, Langhorne, New Hope and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty on top of the manufacturer coverage. If your backyard slopes, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Michael D.",
    tag: "Two-Tier Deck · Yardley, PA",
    initials: "M",
    content:
      "Our backyard was basically a hill we couldn't use. AVI designed two levels that fit the slope perfectly — we eat up top and relax down below. The cable railing keeps the view wide open. Genuinely impressed with how solid the whole thing feels.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Got a sloped yard you want to use?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const cedarDeckCafeLighting: ProjectData = {
  hub: "decks",
  slug: "cedar-deck-cafe-lighting",
  activeNav: "outdoor",

  seoTitle:
    "Cedar Deck & Café Lighting in Newtown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a natural cedar hardwood deck with integrated café lighting in Newtown, PA — warm wood, recessed step lights and a string-lit canopy. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "cedar deck Newtown PA, hardwood deck Bucks County, deck lighting installer PA, cedar decking Newtown, deck cafe lighting Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/cedar-deck-cafe-lighting",
  ogTitle: "Cedar Deck & Café Lighting · Newtown, PA | AVI Exteriors",
  ogDescription:
    "A warm cedar hardwood deck in Newtown finished with café string lights and recessed step lighting — see the build, materials and timeline.",
  serviceType: "Cedar Hardwood Deck Construction",
  serviceDescription:
    "Natural cedar hardwood deck construction with integrated café lighting, recessed step lights and a sealed finish in Newtown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Cedar Deck & Café Lighting · Newtown",

  eyebrow: "Deck project",
  location: "Newtown, PA",
  title: "A warm cedar deck and café lighting that gave a Newtown backyard a second shift.",
  heroSubhead:
    "Real cedar hardwood with the grain and warmth composite can't fake — finished with recessed step lights and a canopy of café string lights so the deck stays just as inviting after dark. Sealed, lit and built by our own crew.",
  tags: ["Hardwood", "Cedar", "Lighting", "Sealed finish"],
  heroPhotoLabel: "after — cedar deck with café lighting",
  heroStat: { num: "Real cedar", numLabel: "natural grain", sub: "Lit", subLabel: "for night use" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Newtown, PA 18940" },
    { label: "Home type", value: "Two-story farmhouse" },
    { label: "Scope", value: "Cedar deck + integrated lighting" },
    { label: "Decking", value: "Western red cedar, sealed" },
    { label: "Lighting", value: "Café string lights + recessed step lights" },
    { label: "Railing", value: "Cedar rail with black balusters" },
    { label: "Timeline", value: "5 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a plain platform to a warm, evening-ready deck.",
  challengeTitle: "The challenge",
  challengeBody:
    "The homeowners specifically wanted real wood — the look and feel of natural cedar over composite — and they wanted to keep using the deck after sunset without harsh floodlights. The old deck was sound but bare, unlit and gray, and went unused the moment the light dropped.",
  solutionTitle: "What we did",
  solutionBody:
    "We built the deck in western red cedar, selecting and laying boards for grain and color, then sealed it with a penetrating finish that lets the wood breathe and holds its warm tone. We integrated low-voltage recessed lights into the stair risers for safe footing and ran a canopy of café-style string lights on slim posts over the sitting area. A cedar railing with black metal balusters frames it and ties the lighting posts in cleanly.",
  resultTitle: "The result",
  resultBody:
    "A deck with genuine wood warmth that now works two shifts — bright and natural by day, softly lit and inviting at night. The recessed step lights make the stairs safe after dark, the café canopy sets the mood, and a maintenance plan keeps the cedar looking rich. The family's outdoor time effectively doubled.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Cedar selection, framing, sealing and the lighting install — the same Newtown deck through each stage of the build.",
  gallery: [
    { label: "before — bare, gray deck", tag: "Before", caption: "A sound but unlit, weathered platform that went unused after dark." },
    { label: "during — cedar boards laid", tag: "During", caption: "Western red cedar boards selected and laid for grain and color." },
    { label: "during — lighting wired in", tag: "During", caption: "Low-voltage step lights and café-light posts wired before finish." },
    { label: "after — sealed cedar by day", tag: "After", caption: "Warm, sealed cedar with a cedar rail and black metal balusters." },
    { label: "detail — recessed step lights", tag: "Detail", caption: "Recessed riser lights for safe footing on the stairs after dark." },
    { label: "after — café lighting at night", tag: "After", caption: "A canopy of café string lights turning the deck into an evening space." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Hand-selected cedar, a breathable seal and integrated low-voltage lighting — real wood warmth built to be used day and night.",
  materials: [
    { title: "Western red cedar", body: "Naturally rot- and insect-resistant cedar, boards selected for grain and color for the warmth and feel only real wood gives." },
    { title: "Penetrating seal finish", body: "A breathable, penetrating finish that protects the cedar and holds its warm tone, refreshed on a simple maintenance schedule." },
    { title: "Café & step lighting", body: "Low-voltage café string lights on slim posts plus recessed riser lights — ambient glow over the seating and safe footing on the stairs." },
    { title: "Cedar railing", body: "Matching cedar rail with black metal balusters that frames the deck and integrates the lighting posts cleanly." },
  ],

  areaTitle: "Cedar & hardwood decks in Newtown & Lower Bucks County",
  areaParagraphs: [
    "Plenty of Newtown and Bucks County homeowners still want a real wood deck — and cedar delivers a warmth, grain and softness underfoot that composite just imitates. The trade-off is maintenance, which is why we seal it properly and set you up with a simple refresh schedule. Pair it with integrated low-voltage lighting and the deck stops being a daytime-only space; café lights and recessed step lighting let it carry right through the evening.",
    "AVI Exteriors is based in Levittown and builds cedar and hardwood decks across Lower Bucks County and South Jersey — Newtown, Yardley, Washington Crossing, Richboro, New Hope and beyond. Every deck is engineered to code, permitted and built by our own crews, with a written workmanship warranty. If you want real wood done right, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Laura B.",
    tag: "Cedar Deck & Lighting · Newtown, PA",
    initials: "L",
    content:
      "We didn't want composite — we wanted real cedar, and AVI delivered exactly that. It smells and feels amazing. The café lights and the little step lights completely changed how we use it at night. Worth every penny.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Staining & Sealing", href: "/decks/deck-staining-sealing" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Want a real cedar deck like this?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const poolsideDeckResurface: ProjectData = {
  hub: "decks",
  slug: "poolside-deck-resurface",
  activeNav: "outdoor",

  seoTitle:
    "Poolside Deck Resurface in Langhorne, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors resurfaced a poolside deck in Langhorne, PA — sound frame kept, new slip-resistant composite boards and railing for a fraction of a full rebuild. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "deck resurface Langhorne PA, pool deck composite Bucks County, deck resurfacing installer PA, poolside deck Langhorne, composite deck resurface Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/poolside-deck-resurface",
  ogTitle: "Poolside Deck Resurface · Langhorne, PA | AVI Exteriors",
  ogDescription:
    "A tired pool deck in Langhorne resurfaced in slip-resistant composite over a sound frame — see the build, materials and timeline.",
  serviceType: "Deck Resurfacing",
  serviceDescription:
    "Pool-deck resurfacing with slip-resistant composite boards and new railing over an inspected, sound substructure in Langhorne and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Poolside Deck Resurface · Langhorne",

  eyebrow: "Deck project",
  location: "Langhorne, PA",
  title: "A poolside resurface that gave a Langhorne deck a new life without a full rebuild.",
  heroSubhead:
    "The frame was solid — the surface wasn't. We pulled the splintering wood boards, inspected and reinforced the substructure, and re-decked the whole pool surround in slip-resistant composite with fresh railing. New deck feel, sensible cost, done by our own crew.",
  tags: ["Resurface", "Composite", "Slip-resistant", "Pool deck"],
  heroPhotoLabel: "after — poolside composite resurface",
  heroStat: { num: "Frame kept", numLabel: "surface renewed", sub: "3 days", subLabel: "start to finish" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Langhorne, PA 19047" },
    { label: "Home type", value: "Two-story with in-ground pool" },
    { label: "Scope", value: "Resurface + new railing, frame kept" },
    { label: "Decking", value: "Slip-resistant capped composite" },
    { label: "Railing", value: "Aluminum, pool-code height" },
    { label: "Substructure", value: "Inspected, reinforced as needed" },
    { label: "Timeline", value: "3 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From splintering boards to a safe, slip-resistant pool surround.",
  challengeTitle: "The challenge",
  challengeBody:
    "The pool deck's wood boards had gone gray, splintered and grown slick where they'd worn — a real hazard for bare wet feet — but the underlying structure was still sound. The homeowners didn't want to pay to tear out and rebuild a frame that didn't need replacing; they wanted the surface and railing made safe and new.",
  solutionTitle: "What we did",
  solutionBody:
    "We removed all the old decking and gave the substructure a full inspection — checking joists, ledger and footings, replacing the few pieces that showed wear and adding hardware to bring connections up to current code. Then we re-decked the entire pool surround in slip-resistant capped composite, chosen for traction and bare-foot comfort, and installed new aluminum railing at pool-code height. Reusing the sound frame kept the cost well below a full rebuild.",
  resultTitle: "The result",
  resultBody:
    "A pool deck that's safe and looks brand new — slip-resistant underfoot, splinter-free, and finished with code-height railing — at a fraction of what a tear-down-and-rebuild would have run. The structure was verified sound and reinforced where needed, so the new surface is sitting on a frame that's good for years.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Old boards out, structure verified, new composite and railing in — the same Langhorne pool deck through each stage.",
  gallery: [
    { label: "before — splintering wood deck", tag: "Before", caption: "Gray, slick, splintering boards around the pool — a bare-foot hazard." },
    { label: "during — boards removed", tag: "During", caption: "All decking pulled to expose and inspect the substructure." },
    { label: "during — frame inspected", tag: "During", caption: "Joists, ledger and footings checked, reinforced and brought to code." },
    { label: "after — composite surround", tag: "After", caption: "Slip-resistant capped composite re-decking the full pool surround." },
    { label: "detail — slip-resistant surface", tag: "Detail", caption: "Traction-focused boards chosen for safe, comfortable wet feet." },
    { label: "after — new pool-code railing", tag: "After", caption: "Fresh aluminum railing at pool-code height frames the deck." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this resurface.",
  materialsIntro:
    "A verified structure plus a slip-resistant new surface — the smart middle path between living with a tired deck and a full rebuild.",
  materials: [
    { title: "Slip-resistant composite", body: "Capped composite chosen specifically for traction and bare-foot comfort around a pool — splinter-free, fade- and stain-resistant, no staining." },
    { title: "Structural inspection", body: "Full check of joists, ledger, hardware and footings with worn pieces replaced and connections reinforced to current code before re-decking." },
    { title: "Pool-code aluminum railing", body: "New powder-coated aluminum railing set at the correct pool-barrier height — rust-free and code-compliant." },
    { title: "Frame reuse", body: "Keeping the sound substructure rather than demolishing it — the same safe result for well below the cost of a full rebuild." },
  ],

  areaTitle: "Deck resurfacing in Langhorne & Lower Bucks County",
  areaParagraphs: [
    "Not every tired deck needs a tear-down. When the framing is still sound — and on a lot of Bucks County pool decks it is — resurfacing gets you a brand-new, safe surface for a fraction of a full rebuild. The key is an honest structural inspection first: we check the joists, ledger and footings, reinforce what's needed, and only then re-deck in slip-resistant composite that's genuinely safer for wet, bare feet than worn wood.",
    "AVI Exteriors is based in Levittown and resurfaces decks across Lower Bucks County and South Jersey — Langhorne, Levittown, Newtown, Feasterville, Bensalem and beyond. We'll tell you straight whether your frame can be reused or not, and every job is permitted and built by our own crews with a written workmanship warranty. If your deck boards are past it, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Greg P.",
    tag: "Pool Deck Resurface · Langhorne, PA",
    initials: "G",
    content:
      "Another company wanted to rip the whole thing out. AVI checked the frame, said it was solid, reinforced a few spots and re-decked it in composite — saved us a fortune. No more splinters around the pool and the kids can run on it. Honest people.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Deck Repair & Restoration", href: "/decks/deck-repair-restoration" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Tired deck boards but a solid frame?",
  formSubhead:
    "Tell us a little about your deck and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
};

export const coveredPorchDeckCombo: ProjectData = {
  hub: "decks",
  slug: "covered-porch-deck-combo",
  activeNav: "outdoor",

  seoTitle:
    "Covered Porch & Deck Combo in Bristol, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a covered pavilion and open composite deck combo in Bristol, PA — a roofed, rain-or-shine area plus open deck for sun. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "covered porch deck Bristol PA, pavilion deck Bucks County, covered deck builder PA, roofed deck Bristol, composite deck with cover Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/covered-porch-deck-combo",
  ogTitle: "Covered Porch & Deck Combo · Bristol, PA | AVI Exteriors",
  ogDescription:
    "A Bristol backyard with a roofed pavilion and an open composite deck — rain-or-shine outdoor living. See the build, materials and timeline.",
  serviceType: "Covered Deck & Pavilion Construction",
  serviceDescription:
    "Covered pavilion and open composite deck construction with a structural roof, drainage and defined zones in Bristol and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Covered Porch & Deck Combo · Bristol",

  eyebrow: "Deck project",
  location: "Bristol, PA",
  title: "A covered pavilion and open deck that made a Bristol backyard a rain-or-shine space.",
  heroSubhead:
    "Half roofed, half open — a structural pavilion keeps a dining and lounge zone usable through rain and midday sun, while an adjoining open composite deck catches the afternoon. One connected outdoor living space for any weather, built by our own crew.",
  tags: ["Pavilion", "Composite", "Covered", "Indoor-outdoor"],
  heroPhotoLabel: "after — covered porch & deck combo",
  heroStat: { num: "Roofed", numLabel: "+ open deck", sub: "Rain or shine", subLabel: "usable year-round" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Bristol, PA 19007" },
    { label: "Home type", value: "Two-story single-family" },
    { label: "Scope", value: "Covered pavilion + open deck" },
    { label: "Decking", value: "Capped composite throughout" },
    { label: "Cover", value: "Structural gable roof, shingled" },
    { label: "Zones", value: "Covered dining + open sun deck" },
    { label: "Timeline", value: "8 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From a weather-dependent yard to rain-or-shine outdoor living.",
  challengeTitle: "The challenge",
  challengeBody:
    "The family loved being outside but their old deck was at the mercy of the weather — too hot at midday, useless in a passing summer storm, and any planned cookout was a gamble. They wanted a covered space they could count on without giving up the open deck and sun they also enjoyed.",
  solutionTitle: "What we did",
  solutionBody:
    "We built a structural pavilion — real posts, beams and a shingled gable roof tied to proper footings — over a dining and lounge zone, so it's genuinely rain-tight and shaded, not a flimsy awning. Right beside it we framed an open composite deck for sun and bigger gatherings, with both areas on the same capped-composite surface so they read as one connected space. We detailed the roof drainage to carry water cleanly away from the deck and house.",
  resultTitle: "The result",
  resultBody:
    "An outdoor living space the family can actually plan around — the covered pavilion handles rain, harsh sun and shoulder-season evenings, while the open deck delivers sun and room to spread out. Same low-maintenance composite throughout, one cohesive design, and a structural roof built and permitted to last as long as the house.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Footings, pavilion structure, roofing and the open deck — the same Bristol backyard through each stage of the build.",
  gallery: [
    { label: "before — open, exposed deck", tag: "Before", caption: "An old deck fully exposed to sun and rain, unusable in bad weather." },
    { label: "during — pavilion structure", tag: "During", caption: "Posts, beams and roof framing rising on frost-depth footings." },
    { label: "during — roofing & drainage", tag: "During", caption: "Shingled gable roof and drainage detailed to shed water clear of the deck." },
    { label: "after — covered dining zone", tag: "After", caption: "A rain-tight, shaded pavilion over the dining and lounge area." },
    { label: "detail — pavilion & deck join", tag: "Detail", caption: "Covered and open areas on one composite surface, reading as one space." },
    { label: "after — open sun deck", tag: "After", caption: "An adjoining open composite deck for sun and bigger gatherings." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this build.",
  materialsIntro:
    "A real structural roof and low-maintenance composite over engineered footings — covered and open zones designed as one connected space.",
  materials: [
    { title: "Structural pavilion", body: "Posts, beams and a shingled gable roof on frost-depth footings — a permitted, rain-tight structure built to last, not a temporary cover." },
    { title: "Capped composite deck", body: "The same fade- and stain-resistant composite across both zones so the covered and open areas read as one cohesive space — no staining." },
    { title: "Roof drainage detail", body: "Gutters and slope detailed to carry roof water cleanly away from the deck surface and the house foundation." },
    { title: "Defined zones", body: "A covered dining and lounge area paired with an open sun deck — distinct uses, one connected outdoor room." },
  ],

  areaTitle: "Covered decks & pavilions in Bristol & Lower Bucks County",
  areaParagraphs: [
    "A pure open deck looks great but lives and dies by the weather — too hot at noon, off-limits in a Bucks County summer storm. Pairing a structural covered pavilion with an open deck gives you the best of both: a roofed, shaded zone you can count on rain or shine, plus open space for sun and crowds. Built as a real structure on proper footings, a pavilion is permanent, permitted and good for the life of the house — not a season or two like an awning.",
    "AVI Exteriors is based in Levittown and builds covered decks and pavilions across Lower Bucks County and South Jersey — Bristol, Levittown, Croydon, Bensalem, Langhorne and beyond. Every structure is engineered to code, permitted and built by our own crews, with a written workmanship warranty. If you want outdoor living that isn't at the mercy of the forecast, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Diane W.",
    tag: "Covered Deck Combo · Bristol, PA",
    initials: "D",
    content:
      "The covered section is a game-changer — we had a party during a downpour and nobody had to go inside. And on sunny days we use the open deck. AVI built the roof rock-solid and it ties into the house beautifully. Couldn't be happier.",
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
    "Wraparound Hillside Deck in Doylestown, PA — Project Story | AVI Exteriors",
  seoDescription:
    "See how AVI Exteriors built a custom multi-level wraparound deck on a steep Doylestown, PA hillside — engineered footings, tall posts and open views. Photos, materials and the full story. Free deck estimates across Bucks County.",
  seoKeywords:
    "wraparound deck Doylestown PA, hillside deck Bucks County, elevated deck builder PA, custom multi-level deck Doylestown, steep slope deck Bucks County",
  canonical: "https://aviexteriors.com/decks/projects/wraparound-hillside-deck",
  ogTitle: "Wraparound Hillside Deck · Doylestown, PA | AVI Exteriors",
  ogDescription:
    "A steep Doylestown hillside tamed with a custom multi-level wraparound deck and open views — see the engineering, materials and timeline.",
  serviceType: "Custom Hillside Deck Construction",
  serviceDescription:
    "Custom multi-level wraparound deck construction on steep grade with engineered footings, elevated posts and open railing in Doylestown and across Bucks County, PA.",

  hubLabel: "Decks & Outdoor Living",
  hubHref: "/decks",
  breadcrumbName: "Wraparound Hillside Deck · Doylestown",

  eyebrow: "Deck project",
  location: "Doylestown, PA",
  title: "A wraparound deck that turned a steep Doylestown hillside into usable, elevated living space.",
  heroSubhead:
    "A near-unusable slope became the best feature of the house — a custom multi-level deck wrapping two sides, carried on engineered footings and tall posts, with open railing framing the long hillside views. Serious engineering, clean lines, built by our own crew.",
  tags: ["Multi-level", "Custom", "Hillside", "Elevated"],
  heroPhotoLabel: "after — wraparound hillside deck",
  heroStat: { num: "Wraparound", numLabel: "two elevations", sub: "Engineered", subLabel: "for the slope" },

  factsTitle: "Project at a glance",
  facts: [
    { label: "Location", value: "Doylestown, PA 18901" },
    { label: "Home type", value: "Two-story on a steep lot" },
    { label: "Scope", value: "Custom wraparound, multi-level" },
    { label: "Decking", value: "Premium capped composite" },
    { label: "Structure", value: "Engineered footings, elevated posts" },
    { label: "Railing", value: "Black aluminum, view-first" },
    { label: "Timeline", value: "9 working days" },
    { label: "Crew", value: "AVI in-house — no subcontractors" },
  ],

  overviewEyebrow: "The project",
  overviewTitle: "From an unusable slope to elevated living with a view.",
  challengeTitle: "The challenge",
  challengeBody:
    "The back of the house dropped off into a steep, wooded hillside — beautiful to look at, impossible to use. The homeowners wanted to actually live out over that view, but the grade meant tall structure, real engineering, and a design that wrapped the house to reach the rooms that faced the slope.",
  solutionTitle: "What we did",
  solutionBody:
    "This one started with engineering: deep, engineered footings sized for the grade and soil, with tall structural posts and proper lateral bracing to carry an elevated, multi-level deck safely off a steep slope. We wrapped the deck around two sides of the house so it connects to multiple rooms, stepping the levels to follow the grade. Premium capped composite handles the surface, and slim black aluminum railing keeps the long hillside views completely open.",
  resultTitle: "The result",
  resultBody:
    "What was the home's biggest liability is now its best feature — a wraparound, multi-level deck that puts the family out over the view they bought the lot for, on a structure engineered and permitted to handle the slope, the loads and Bucks County weather. Open railing, low-maintenance composite, and elevated living that feels completely solid underfoot.",

  galleryEyebrow: "Before / after",
  galleryTitle: "See the transformation.",
  galleryIntro:
    "Engineered footings, tall posts, wraparound framing and the finished levels — the same Doylestown hillside through each stage.",
  gallery: [
    { label: "before — steep, unused hillside", tag: "Before", caption: "A beautiful but unusable wooded slope falling away from the house." },
    { label: "during — engineered footings", tag: "During", caption: "Deep footings sized for the grade and soil, set for tall posts." },
    { label: "during — elevated posts & bracing", tag: "During", caption: "Tall structural posts and lateral bracing carrying the elevated frame." },
    { label: "during — wraparound framing", tag: "During", caption: "Multi-level framing wrapping two sides to reach the slope-facing rooms." },
    { label: "after — finished wraparound deck", tag: "After", caption: "Premium composite surface with slim, view-first black railing." },
    { label: "after — hillside view", tag: "After", caption: "Elevated living out over the long, open hillside view." },
  ],

  materialsEyebrow: "Materials & scope",
  materialsTitle: "What went into this deck.",
  materialsIntro:
    "Real structural engineering and premium composite — an elevated wraparound deck built to stand solid on a steep slope for decades.",
  materials: [
    { title: "Engineered footings", body: "Deep footings sized for the grade and soil conditions — the non-negotiable foundation for safely carrying an elevated hillside deck." },
    { title: "Elevated post structure", body: "Tall structural posts with proper lateral bracing and connections, engineered and permitted to handle the height and loads of a slope build." },
    { title: "Premium capped composite", body: "Top-tier fade- and stain-resistant composite for the surface — no staining, no splinters, color held for the long haul." },
    { title: "View-first aluminum railing", body: "Slim black powder-coated aluminum railing — code-safe but visually minimal, so nothing interrupts the hillside views." },
  ],

  areaTitle: "Custom hillside decks in Doylestown & Lower Bucks County",
  areaParagraphs: [
    "Doylestown's hilly, wooded lots come with stunning views and steep grades that scare off a lot of deck builders. An elevated, wraparound hillside deck is exactly how you claim that view — but it has to start with proper engineering: footings sized for the soil, tall posts braced for lateral loads, and connections detailed to code. Done right, the slope that made the backyard unusable becomes the reason the deck is spectacular.",
    "AVI Exteriors is based in Levittown and builds custom, elevated and multi-level decks across Lower Bucks County and South Jersey — Doylestown, New Hope, Buckingham, Newtown, Yardley and beyond. We engineer for the grade, pull the permits, and build every deck with our own crews and a written workmanship warranty. If your lot has a slope and a view, we'd be glad to take a look and give you an honest, fixed quote.",
  ],

  testimonial: {
    name: "Thomas R.",
    tag: "Hillside Deck · Doylestown, PA",
    initials: "T",
    content:
      "Two other builders basically said our slope was too much. AVI engineered it properly and built a wraparound deck that's now the best part of the house — the view is unreal and it feels absolutely solid even way up off the ground. True pros.",
  },

  relatedTitle: "Explore the services behind this project",
  related: [
    { label: "Custom Deck Building", href: "/decks/custom-deck-building" },
    { label: "Deck Railing Installation", href: "/decks/deck-railing-installation" },
    { label: "Composite Decking", href: "/decks/composite-decking" },
    { label: "All Decks & Outdoor Living", href: "/decks" },
  ],

  formTitle: "Got a steep lot and a view to claim?",
  formSubhead:
    "Tell us a little about your yard and we'll schedule a free, no-pressure on-site visit and an itemized, fixed quote.",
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
    { label: "before — drafty single-pane", tag: "Before", caption: "Original single-pane windows — drafty, painted shut and inefficient." },
    { label: "during — old window removed", tag: "During", caption: "Clean removal of the old unit with the opening prepped square." },
    { label: "during — new unit set & flashed", tag: "During", caption: "New window set plumb, insulated around the perimeter and flashed." },
    { label: "after — interior trim & finish", tag: "After", caption: "Clean interior trim and caulk for a tidy, finished look." },
    { label: "detail — Low-E double-pane", tag: "Detail", caption: "Low-E, argon-filled dual-pane glass for warmth and quiet." },
    { label: "after — exterior elevation", tag: "After", caption: "Crisp new double-hung windows across the whole elevation." },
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
    { label: "before — flat picture window", tag: "Before", caption: "A single flat window — light but no air, no depth, no character." },
    { label: "during — bay framing & support", tag: "During", caption: "Projecting bay framed with head board, cable support and seat board." },
    { label: "during — casements set", tag: "During", caption: "Flanking crank-out casements set, insulated and flashed." },
    { label: "after — bay window & seat", tag: "After", caption: "A projecting bay with a built-in seat flooding the room with light." },
    { label: "detail — built-in seat board", tag: "Detail", caption: "An insulated seat board creating a cozy nook with storage below." },
    { label: "after — exterior projection", tag: "After", caption: "The bay reading clean and intentional from the curb." },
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
    { label: "before — warped wood door", tag: "Before", caption: "A drafty, warped wood door with a tired lock and dark foyer." },
    { label: "during — old frame removed", tag: "During", caption: "Old door and frame removed, opening prepped square with a new sill." },
    { label: "during — steel door & sidelights set", tag: "During", caption: "Insulated steel door hung true with sidelights set and flashed." },
    { label: "after — finished entry", tag: "After", caption: "A secure steel entry flanked by light-filled glass sidelights." },
    { label: "detail — multi-point lockset", tag: "Detail", caption: "A secure multi-point lockset and deadbolt for real protection." },
    { label: "after — curb appeal", tag: "After", caption: "A brighter, more welcoming front lifting the whole facade." },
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
    { label: "before — sticking aluminum slider", tag: "Before", caption: "A worn aluminum door that stuck, fogged and leaked drafts." },
    { label: "during — old door removed", tag: "During", caption: "Failing slider removed and the opening squared and prepped." },
    { label: "during — new door set & flashed", tag: "During", caption: "Insulated sliding door set on a fresh track, insulated and flashed." },
    { label: "after — smooth sliding door", tag: "After", caption: "A smooth-gliding insulated patio door, sealed and secure." },
    { label: "detail — Low-E tempered glass", tag: "Detail", caption: "Low-E, argon-filled tempered glass for comfort and safety." },
    { label: "after — brighter family room", tag: "After", caption: "A clean, bright back wall opening onto the yard." },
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
    { label: "before — stiff, leaky windows", tag: "Before", caption: "Older sashes — stiff to open, drafty and chopping up the view." },
    { label: "during — old unit removed", tag: "During", caption: "Tired window removed and the opening prepped square." },
    { label: "during — casement set & flashed", tag: "During", caption: "New casement set plumb, insulated and flashed at the perimeter." },
    { label: "after — crank-out casement", tag: "After", caption: "A casement cranked fully open for maximum airflow." },
    { label: "detail — compression seal", tag: "Detail", caption: "The sash compressing tight to the frame for a draft-free close." },
    { label: "after — clear, slim-frame view", tag: "After", caption: "Slim frames and Low-E glass for a clean, efficient view." },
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
    { label: "before — exposed entry door", tag: "Before", caption: "An entry door fully exposed to weather with no screen option." },
    { label: "during — door fitted & hung", tag: "During", caption: "Full-view storm door sized, set square and weatherstripped." },
    { label: "during — closer & lock set", tag: "During", caption: "Adjustable closer and secure handle lock fitted and dialed in." },
    { label: "after — full-view glass", tag: "After", caption: "Full glass showing off the entry door behind the storm door." },
    { label: "detail — interchangeable screen", tag: "Detail", caption: "A screen panel that swaps in for airflow in warmer months." },
    { label: "after — finished entry", tag: "After", caption: "A protected, flexible entry that still looks intentional." },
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
