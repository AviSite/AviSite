import type { Metadata, Viewport } from "next";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aviexteriors.com"),
  title: {
    default:
      "Decks, Siding, Fencing & Windows | AVI Exteriors — Levittown & Bucks County, PA",
    template: "%s",
  },
  description:
    "AVI Exteriors LLC builds custom decks, fencing, energy-smart siding and replacement windows & doors for homeowners across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free estimates.",
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png" },
  openGraph: {
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@500;600;700&family=Space+Grotesk:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* US local-business geo signals (from the design helmet) */}
        <meta name="geo.region" content="US-PA" />
        <meta name="geo.placename" content="Levittown, PA" />
        <meta name="geo.position" content="40.1551;-74.8496" />
        <meta name="ICBM" content="40.1551, -74.8496" />
        {/* Arm the soft-entrance animations pre-paint, but only when the
            visitor hasn't asked for reduced motion — avoids any flash of
            hidden content for no-JS / reduced-motion users. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('avi-anim')}}catch(e){}",
          }}
        />
      </head>
      <body style={{ fontFamily: "'Barlow',sans-serif" }}>
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
