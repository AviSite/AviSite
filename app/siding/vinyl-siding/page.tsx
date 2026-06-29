import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { vinylSiding } from "@/lib/subservices";

export const metadata: Metadata = {
  title: vinylSiding.seoTitle,
  description: vinylSiding.seoDescription,
  keywords: vinylSiding.seoKeywords,
  alternates: { canonical: vinylSiding.canonical },
  openGraph: {
    type: "website",
    title: vinylSiding.ogTitle,
    description: vinylSiding.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function VinylSidingPage() {
  return <SubServicePage data={vinylSiding} />;
}
