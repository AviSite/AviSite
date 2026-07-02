import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { insulatedSiding } from "@/lib/subservices";

export const metadata: Metadata = {
  title: insulatedSiding.seoTitle,
  description: insulatedSiding.seoDescription,
  keywords: insulatedSiding.seoKeywords,
  alternates: { canonical: insulatedSiding.canonical },
  openGraph: {
    type: "website",
    title: insulatedSiding.ogTitle,
    description: insulatedSiding.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function InsulatedSidingPage() {
  return <SubServicePage data={insulatedSiding} />;
}
