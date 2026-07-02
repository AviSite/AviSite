import type { Metadata } from "next";
import SubServicePage from "@/components/SubServicePage";
import { entryDoors } from "@/lib/subservices";

export const metadata: Metadata = {
  title: entryDoors.seoTitle,
  description: entryDoors.seoDescription,
  keywords: entryDoors.seoKeywords,
  alternates: { canonical: entryDoors.canonical },
  openGraph: {
    type: "website",
    title: entryDoors.ogTitle,
    description: entryDoors.ogDescription,
    images: ["/OG-image.jpg"],
  },
};

export default function EntryDoorsPage() {
  return <SubServicePage data={entryDoors} />;
}
