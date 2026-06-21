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
 * NOTE: aggregateRating / review entries below are placeholder content from the
 * design — replace with real reviews (or remove) before launch.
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
      email: "hello@aviexteriors.com",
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
        "Bucks County, PA",
        "Philadelphia, PA",
        "South Jersey",
      ],
      openingHours: "Mo-Sa 07:00-19:00",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "130",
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
