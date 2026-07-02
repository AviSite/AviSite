import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { siding } from "@/lib/services";

export const metadata: Metadata = {
  title: siding.seoTitle,
  description: siding.seoDescription,
  keywords: siding.seoKeywords,
  alternates: { canonical: siding.canonical },
  openGraph: {
    type: "website",
    title: siding.ogTitle,
    description: siding.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function SidingPage() {
  return <ServicePage data={siding} />;
}
