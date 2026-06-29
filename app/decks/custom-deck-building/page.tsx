import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { customDeckBuilding } from "@/lib/subservices";

export const metadata: Metadata = {
  title: customDeckBuilding.seoTitle,
  description: customDeckBuilding.seoDescription,
  keywords: customDeckBuilding.seoKeywords,
  alternates: { canonical: customDeckBuilding.canonical },
  openGraph: {
    type: "website",
    title: customDeckBuilding.ogTitle,
    description: customDeckBuilding.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function CustomDeckBuildingPage() {
  return <SubServicePage data={customDeckBuilding} />;
}
