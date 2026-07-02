import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { deckRailing } from "@/lib/subservices";

export const metadata: Metadata = {
  title: deckRailing.seoTitle,
  description: deckRailing.seoDescription,
  keywords: deckRailing.seoKeywords,
  alternates: { canonical: deckRailing.canonical },
  openGraph: {
    type: "website",
    title: deckRailing.ogTitle,
    description: deckRailing.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function DeckRailingPage() {
  return <SubServicePage data={deckRailing} />;
}
