import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { fiberCementSiding } from "@/lib/subservices";

export const metadata: Metadata = {
  title: fiberCementSiding.seoTitle,
  description: fiberCementSiding.seoDescription,
  keywords: fiberCementSiding.seoKeywords,
  alternates: { canonical: fiberCementSiding.canonical },
  openGraph: {
    type: "website",
    title: fiberCementSiding.ogTitle,
    description: fiberCementSiding.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function FiberCementSidingPage() {
  return <SubServicePage data={fiberCementSiding} />;
}
