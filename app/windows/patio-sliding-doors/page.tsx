import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { patioSlidingDoors } from "@/lib/subservices";

export const metadata: Metadata = {
  title: patioSlidingDoors.seoTitle,
  description: patioSlidingDoors.seoDescription,
  keywords: patioSlidingDoors.seoKeywords,
  alternates: { canonical: patioSlidingDoors.canonical },
  openGraph: {
    type: "website",
    title: patioSlidingDoors.ogTitle,
    description: patioSlidingDoors.ogDescription,
    images: ["/OG-image.png"],
  },
};

export default function PatioSlidingDoorsPage() {
  return <SubServicePage data={patioSlidingDoors} />;
}
