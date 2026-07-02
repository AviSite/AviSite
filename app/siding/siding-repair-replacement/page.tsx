import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { sidingRepair } from "@/lib/subservices";

export const metadata: Metadata = {
  title: sidingRepair.seoTitle,
  description: sidingRepair.seoDescription,
  keywords: sidingRepair.seoKeywords,
  alternates: { canonical: sidingRepair.canonical },
  openGraph: {
    type: "website",
    title: sidingRepair.ogTitle,
    description: sidingRepair.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SidingRepairPage() {
  return <SubServicePage data={sidingRepair} />;
}
