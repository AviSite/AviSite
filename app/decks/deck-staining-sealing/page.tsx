import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { deckStaining } from "@/lib/subservices";

export const metadata: Metadata = {
  title: deckStaining.seoTitle,
  description: deckStaining.seoDescription,
  keywords: deckStaining.seoKeywords,
  alternates: { canonical: deckStaining.canonical },
  openGraph: {
    type: "website",
    title: deckStaining.ogTitle,
    description: deckStaining.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function DeckStainingPage() {
  return <SubServicePage data={deckStaining} />;
}
