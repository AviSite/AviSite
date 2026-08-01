import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | AVI Exteriors LLC",
  description:
    "How AVI Exteriors LLC collects, uses, and protects the information you share through our website, contact forms, and third-party platforms.",
  alternates: { canonical: "https://aviexteriors.com/privacy" },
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

const sub: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "17px",
  color: "#15233a",
  marginTop: "18px",
  marginBottom: "6px",
};

/** Prose sections. A string is a paragraph; a string[] renders as a bullet list. */
const SECTIONS: {
  heading: string;
  blocks: (string | string[] | { sub: string; blocks: (string | string[])[] })[];
}[] = [
  {
    heading: "1. Introduction",
    blocks: [
      `${COMPANY} ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect information when you visit our website, contact us directly, or find us through third-party platforms such as Google, Yelp, or Thumbtack.`,
    ],
  },
  {
    heading: "2. Information we collect",
    blocks: [
      "We collect the following types of information:",
      {
        sub: "a) Information you provide directly",
        blocks: [
          "When you submit our contact form or reach out via Thumbtack, Yelp, or Google, you may provide your name, phone number, email address, and project address.",
        ],
      },
      {
        sub: "b) Automatically collected information",
        blocks: [
          "Our website may collect standard technical data such as IP address, browser type, and pages visited through cookies and analytics tools (e.g., Google Analytics).",
        ],
      },
      {
        sub: "c) Third-party platforms",
        blocks: [
          "When you contact us through Thumbtack, Yelp, or Google Business Profile, those platforms may collect and share your information with us according to their own privacy policies.",
        ],
      },
      {
        sub: "d) Communications",
        blocks: [
          "If you contact us by email or phone, we may retain records of that communication.",
        ],
      },
    ],
  },
  {
    heading: "3. How we use your information",
    blocks: [
      "We use collected information to:",
      [
        "Respond to your inquiries and provide estimates",
        "Schedule and perform contracted services",
        "Send project-related communications",
        "Improve our website and services",
        "Manage our profiles on Google, Yelp, and Thumbtack",
        "Comply with legal obligations",
      ],
      "We do NOT sell, rent, or share your personal information with third parties for marketing purposes.",
    ],
  },
  {
    heading: "4. Contact form data",
    blocks: [
      "Information submitted through our website contact form is used solely to respond to your inquiry and provide requested services. Your contact details will not be added to any marketing list without your explicit consent.",
    ],
  },
  {
    heading: "5. Third-party platforms",
    blocks: [
      `${COMPANY} maintains profiles on Google Business, Yelp, and Thumbtack. When you contact us or leave a review on these platforms, your information is also subject to their respective privacy policies:`,
      [
        "Google Privacy Policy: policies.google.com/privacy",
        "Yelp Privacy Policy: yelp.com/privacy",
        "Thumbtack Privacy Policy: thumbtack.com/privacy",
      ],
      "We are not responsible for the privacy practices of these third-party platforms.",
    ],
  },
  {
    heading: "6. Cookies & analytics",
    blocks: [
      "Our website may use cookies to improve user experience and analyze traffic. We may use Google Analytics to understand how visitors use our site — this data is anonymized and does not identify individual users.",
      "By using our website, you consent to the use of cookies as described in this policy.",
    ],
  },
  {
    heading: "7. Data security",
    blocks: [
      "We take reasonable measures to protect your personal information from unauthorized access, disclosure, or misuse. However, no internet transmission is 100% secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "8. Data retention",
    blocks: [
      "We retain client information for as long as necessary to provide services and comply with legal requirements (typically 7 years for business records). Contact form inquiries that do not result in a project are retained for up to 12 months.",
    ],
  },
  {
    heading: "9. Your rights",
    blocks: [
      "You have the right to:",
      [
        "Request access to personal information we hold about you",
        "Request correction of inaccurate information",
        "Request deletion of your information (subject to legal retention requirements)",
        "Opt out of future communications at any time",
      ],
      `To exercise any of these rights, contact us at ${EMAIL}.`,
    ],
  },
  {
    heading: "10. Third-party links",
    blocks: [
      "Our website may contain links to third-party websites including Google, Yelp, and Thumbtack. We are not responsible for the privacy practices of those sites.",
    ],
  },
  {
    heading: "11. Children's privacy",
    blocks: [
      "Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children.",
    ],
  },
  {
    heading: "12. Changes to this policy",
    blocks: [
      "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p style={{ fontSize: "15px", color: "#868d9a", marginTop: "14px" }}>
              Effective date: {LAST_UPDATED}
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
                {s.blocks.map((block, i) => {
                  if (Array.isArray(block)) {
                    return (
                      <ul key={i} style={{ margin: "4px 0 14px", paddingLeft: "22px" }}>
                        {block.map((item) => (
                          <li key={item} style={li}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (typeof block === "string") {
                    return (
                      <p key={i} style={p}>
                        {block}
                      </p>
                    );
                  }
                  return (
                    <div key={i}>
                      <h3 style={sub}>{block.sub}</h3>
                      {block.blocks.map((inner, j) =>
                        Array.isArray(inner) ? (
                          <ul key={j} style={{ margin: "4px 0 14px", paddingLeft: "22px" }}>
                            {inner.map((item) => (
                              <li key={item} style={li}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p key={j} style={p}>
                            {inner}
                          </p>
                        ),
                      )}
                    </div>
                  );
                })}
              </div>
            ))}

            {/* contact */}
            <h2 style={h2}>13. Contact us</h2>
            <p style={p}>
              If you have questions about this Privacy Policy, please contact:
            </p>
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
