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

/** All project case-study pages, keyed for lookup / iteration. */
export const allProjects: Record<string, ProjectData> = {
  "full-home-vinyl-re-side": fullHomeVinylReSide,
};
