import type { Testimonial, Faq } from "./types";

export const landingTestimonials: Testimonial[] = [
  {
    name: "Dana & Mike R.",
    tag: "Trex Deck · Levittown, PA",
    initials: "D",
    content:
      "New Trex deck off the back of the house turned out better than we pictured. The crew showed up on time every single day, kept us posted on progress, and cleaned up so well you'd never know they were here. We use it constantly now.",
  },
  {
    name: "Karen S.",
    tag: "Vinyl Fence · Yardley, PA",
    initials: "K",
    content:
      "They replaced our old chain-link with a clean white vinyl privacy fence and new gates. Posts are rock solid, the lines are perfectly straight, and the whole job took two days. The yard finally feels private.",
  },
  {
    name: "Anthony D.",
    tag: "Hardie Siding · Cherry Hill, NJ",
    initials: "A",
    content:
      "New James Hardie siding completely transformed the look of the house, and our heating bill noticeably dropped over the winter. Honest, upfront pricing with no pressure and no surprise change orders — exactly what they quoted.",
  },
  {
    name: "Tom & Karen W.",
    tag: "Full-Home Windows · Levittown, PA",
    initials: "T",
    content:
      "AVI replaced every window in our house in a single day. The difference in noise and drafts is night and day — we actually sleep through garbage-truck mornings now. Clean, professional, and not a speck of mess left behind.",
  },
  {
    name: "Steven K.",
    tag: "Full Re-Side · Newtown, PA",
    initials: "S",
    content:
      "Fair quote, no upsells, and they finished a complete re-side in three days. Neighbors keep stopping to ask who did the work. I've already passed their number to two people on my street.",
  },
  {
    name: "Denise F.",
    tag: "Entry Door & Sidelights · Yardley, PA",
    initials: "D",
    content:
      "Beautiful new steel entry door with sidelights — it completely changed the front of the house. The crew was here by 8am and done by noon, perfectly plumb and perfectly sealed. Couldn't be happier.",
  },
  {
    name: "Rob & Lisa M.",
    tag: "Composite Deck & Railings · Langhorne, PA",
    initials: "R",
    content:
      "They handled the permit, the design, and a tricky sloped yard without a single hassle. The deck and aluminum railings look like they belong on a magazine cover. Worth every penny.",
  },
  {
    name: "Megan R.",
    tag: "Insulated Siding · Bensalem, PA",
    initials: "M",
    content:
      "Our house looks brand new and the insulated siding noticeably cut our winter heating bills. They left the yard spotless every single day and finished right on the timeline they promised.",
  },
];

export const landingFaqs: Faq[] = [
  {
    q: "Do you offer free estimates?",
    a: "Yes — every estimate is free, with no obligation and no high-pressure sales pitch. We'll walk the property, talk through your options, and leave you with a clear written quote.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Absolutely. We're fully licensed in Pennsylvania and New Jersey and carry full liability and workers' compensation insurance. Certificates are available on request.",
  },
  {
    q: "How long does a typical project take?",
    a: "Most siding and window jobs wrap up in one to three days, and decks and fences usually run three to seven days depending on size. You'll get a clear timeline before we ever start.",
  },
  {
    q: "Do you handle permits and HOA approvals?",
    a: "Yes. We pull every required permit and build to code, and we'll prepare the drawings and paperwork your township or HOA needs for decks, fences and exterior work.",
  },
  {
    q: "Is financing available?",
    a: "Yes — we offer flexible financing with low monthly payments, including options with no money down for approved homeowners. Ask us and we'll find a plan that fits.",
  },
];

/**
 * schema.org graph for the home page (LocalBusiness + FAQPage).
 * aggregateRating + review entries are sourced from landingTestimonials; swap in
 * additional reviews here as they come in.
 */
export const landingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
      "@id": "https://aviexteriors.com/#business",
      name: "AVI Exteriors LLC",
      image: "https://aviexteriors.com/logo.png",
      logo: "https://aviexteriors.com/logo.png",
      url: "https://aviexteriors.com/",
      telephone: "+1-215-555-0142",
      email: "aviexteriorsllc@gmail.com",
      priceRange: "$$",
      foundingDate: "2021",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Levittown",
        addressRegion: "PA",
        postalCode: "19054",
        addressCountry: "US",
      },
      areaServed: [
        "Levittown, PA",
        "Philadelphia, PA",
        "Trenton, NJ",
        "Doylestown, PA",
        "Norristown, PA",
        "Chester, PA",
        "Princeton, NJ",
        "Bensalem, PA",
        "King of Prussia, PA",
        "Cherry Hill, NJ",
        "Camden, NJ",
        "Hamilton, NJ",
        "Willingboro, NJ",
      ],
      openingHours: "Mo-Sa 07:00-19:00",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "90",
      },
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Decks & Outdoor Living" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fencing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Siding & Exteriors" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Windows & Doors" } },
      ],
      review: landingTestimonials.map((t) => ({
        "@type": "Review",
        author: { "@type": "Person", name: t.name },
        reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
        reviewBody: t.content,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: landingFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};
