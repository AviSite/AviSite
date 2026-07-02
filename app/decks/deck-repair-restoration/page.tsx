import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { deckRepair } from "@/lib/subservices";

export const metadata: Metadata = {
  title: deckRepair.seoTitle,
  description: deckRepair.seoDescription,
  keywords: deckRepair.seoKeywords,
  alternates: { canonical: deckRepair.canonical },
  openGraph: {
    type: "website",
    title: deckRepair.ogTitle,
    description: deckRepair.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function DeckRepairPage() {
  return <SubServicePage data={deckRepair} />;
}
