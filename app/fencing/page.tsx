import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { fencing } from "@/lib/services";

export const metadata: Metadata = {
  title: fencing.seoTitle,
  description: fencing.seoDescription,
  keywords: fencing.seoKeywords,
  alternates: { canonical: fencing.canonical },
  openGraph: {
    type: "website",
    title: fencing.ogTitle,
    description: fencing.ogDescription,
    images: ["/logo.png"],
  },
};

export default function FencingPage() {
  return <ServicePage data={fencing} />;
}
