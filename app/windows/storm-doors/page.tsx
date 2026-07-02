import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { stormDoors } from "@/lib/subservices";

export const metadata: Metadata = {
  title: stormDoors.seoTitle,
  description: stormDoors.seoDescription,
  keywords: stormDoors.seoKeywords,
  alternates: { canonical: stormDoors.canonical },
  openGraph: {
    type: "website",
    title: stormDoors.ogTitle,
    description: stormDoors.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function StormDoorsPage() {
  return <SubServicePage data={stormDoors} />;
}
