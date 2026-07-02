import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { windows } from "@/lib/services";

export const metadata: Metadata = {
  title: windows.seoTitle,
  description: windows.seoDescription,
  keywords: windows.seoKeywords,
  alternates: { canonical: windows.canonical },
  openGraph: {
    type: "website",
    title: windows.ogTitle,
    description: windows.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function WindowsPage() {
  return <ServicePage data={windows} />;
}
