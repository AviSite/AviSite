import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { decks } from "@/lib/services";

export const metadata: Metadata = {
  title: decks.seoTitle,
  description: decks.seoDescription,
  keywords: decks.seoKeywords,
  alternates: { canonical: decks.canonical },
  openGraph: {
    type: "website",
    title: decks.ogTitle,
    description: decks.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function DecksPage() {
  return <ServicePage data={decks} />;
}
