import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | AVI Exteriors LLC",
  description:
    "The terms that govern your use of the AVI Exteriors LLC website and services, including estimates, contracts, payment, warranties and permits.",
  alternates: { canonical: "https://aviexteriors.com/terms" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "July 30, 2026";
const COMPANY = "AVI Exteriors LLC";
const EMAIL = "info@aviexteriors.com";
const WEBSITE = "aviexteriors.com";
const LICENSE = "PA217739";

const h2: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "26px",
  letterSpacing: "0.01em",
  color: "#15233a",
  marginTop: "40px",
  marginBottom: "12px",
};

const p: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: 1.75,
  color: "#4a5562",
  marginBottom: "13px",
};

const li: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: 1.7,
  color: "#4a5562",
  marginBottom: "8px",
};

/** Prose sections. A string is a paragraph; a string[] renders as a bullet list. */
const SECTIONS: { heading: string; blocks: (string | string[])[] }[] = [
  {
    heading: "1. Acceptance of terms",
    blocks: [
      `By accessing this website or contacting ${COMPANY} through any channel (contact form, phone, email, Thumbtack, Yelp, Google, or in person), you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.`,
    ],
  },
  {
    heading: "2. Services",
    blocks: [
      `${COMPANY} provides residential exterior home improvement services in Pennsylvania and New Jersey, including but not limited to:`,
      [
        "Deck construction and repair",
        "Siding installation and replacement",
        "Window and door replacement",
        "Gutter installation and repair",
        "Fencing installation",
      ],
      `Services are performed by licensed professionals. ${COMPANY} is registered under the Pennsylvania Home Improvement Consumer Protection Act (HICPA), Registration No. ${LICENSE}.`,
    ],
  },
  {
    heading: "3. How clients find us",
    blocks: [
      `${COMPANY} may be found and contacted through the following platforms: our company website, Google Search and Google Business Profile, Yelp, and Thumbtack. Inquiries submitted through any of these platforms are subject to these Terms of Service. Reviews left on third-party platforms (Google, Yelp, Thumbtack) are governed by those platforms' respective policies.`,
    ],
  },
  {
    heading: "4. Estimates & contracts",
    blocks: [
      "All estimates provided are free of charge and valid for 30 days from the date of issuance. An estimate does not constitute a binding agreement.",
      "Work will only begin after a written Home Improvement Contract has been signed by both parties and a deposit has been received. All contracts comply with Pennsylvania HICPA requirements, including the 3-day right of cancellation.",
    ],
  },
  {
    heading: "5. Payment terms",
    blocks: [
      `Payment schedules are outlined in each individual contract. ${COMPANY} accepts check, cash, Zelle, and credit card (subject to a 3% processing fee). Failure to make timely payments may result in work stoppage and additional fees.`,
    ],
  },
  {
    heading: "6. Photos & portfolio",
    blocks: [
      `${COMPANY} may photograph completed work for use in marketing materials, social media, and the company website. No personally identifiable client information (name, address) will be published without written consent.`,
      "If you do not wish your project to be photographed, please notify us in writing before work begins.",
    ],
  },
  {
    heading: "7. Warranties & liability",
    blocks: [
      `${COMPANY} warrants all labor as specified in the signed contract. Manufacturer warranties apply to all materials used. Our liability is limited to the value of the services provided under the signed contract.`,
      `${COMPANY} is not liable for:`,
      [
        "Pre-existing structural defects or conditions",
        "Damage to unmarked underground utilities (call PA One Call 811 before digging)",
        "Delays caused by weather, material shortages, or Acts of God",
        "Work performed by third parties or modifications made by others after project completion",
      ],
    ],
  },
  {
    heading: "8. Permits",
    blocks: [
      `Responsibility for obtaining necessary permits will be specified in the signed contract. When ${COMPANY} obtains permits, the cost will be included in the contract price. The client is responsible for ensuring property access and compliance with HOA rules, if applicable.`,
    ],
  },
  {
    heading: "9. Website disclaimer",
    blocks: [
      `The content on this website is provided for informational purposes only. ${COMPANY} makes no warranties regarding the accuracy or completeness of information on this site. Portfolio photos represent actual completed projects but individual results may vary based on materials, site conditions, and project scope.`,
    ],
  },
  {
    heading: "10. Contact form",
    blocks: [
      `By submitting a contact form on our website, you agree to be contacted by ${COMPANY} via phone, email, or SMS regarding your inquiry. We will not sell or share your contact information with third parties.`,
    ],
  },
  {
    heading: "11. Governing law",
    blocks: [
      "These Terms are governed by the laws of the Commonwealth of Pennsylvania. Any disputes shall be resolved in accordance with Pennsylvania law.",
    ],
  },
  {
    heading: "12. Changes to terms",
    blocks: [
      `${COMPANY} reserves the right to update these Terms of Service at any time. Changes will be posted on this page with an updated effective date.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <div style={{ background: "#e5e8ee", minHeight: "100vh" }}>
      <div style={{ background: "#ffffff", color: "#15233a" }}>
        <Navbar />

        <main>
        {/* header */}
        <section
          className="avi-pad"
          style={{
            padding: "64px 56px 40px",
            background: "#ffffff",
            borderBottom: "1px solid #e0e4ea",
          }}
        >
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{ width: "28px", height: "3px", background: "#EE6C12" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-space-grotesk),monospace",
                  fontWeight: 500,
                  fontSize: "13px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#EE6C12",
                }}
              >
                Legal
              </span>
            </div>
            <h1
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "52px",
                lineHeight: 1,
                color: "#15233a",
              }}
            >
              Terms of Service
            </h1>
            <p style={{ fontSize: "15px", color: "#868d9a", marginTop: "14px" }}>
              Effective date: {LAST_UPDATED} &nbsp;·&nbsp; PA Registration No: {LICENSE}
            </p>
          </div>
        </section>

        {/* body */}
        <section
          className="avi-pad"
          style={{ padding: "16px 56px 80px", background: "#ffffff" }}
        >
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            {SECTIONS.map((s) => (
              <div key={s.heading}>
                <h2 style={h2}>{s.heading}</h2>
                {s.blocks.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul
                      key={i}
                      style={{
                        margin: "4px 0 14px",
                        paddingLeft: "22px",
                      }}
                    >
                      {block.map((item) => (
                        <li key={item} style={li}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} style={p}>
                      {block}
                    </p>
                  ),
                )}
              </div>
            ))}

            {/* contact */}
            <h2 style={h2}>13. Contact</h2>
            <p style={p}>For questions about these Terms, contact us:</p>
            <div
              style={{
                background: "#f8f9fc",
                border: "1px solid #e0e4ea",
                borderRadius: "12px",
                padding: "24px 26px",
                marginTop: "6px",
              }}
            >
              <p style={{ ...p, marginBottom: "6px", fontWeight: 600, color: "#15233a" }}>
                {COMPANY}
              </p>
              <p style={{ ...p, marginBottom: "6px" }}>
                Email:{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  style={{ color: "#EE6C12", textDecoration: "none" }}
                >
                  {EMAIL}
                </a>
              </p>
              <p style={{ ...p, marginBottom: "6px" }}>Website: {WEBSITE}</p>
              <p style={{ ...p, marginBottom: 0 }}>PA HIC Registration No: {LICENSE}</p>
            </div>
          </div>
        </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
