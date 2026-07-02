import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | AVI Exteriors LLC",
  description:
    "How AVI Exteriors LLC collects, uses, and protects the information you share through our website and estimate forms.",
  alternates: { canonical: "https://aviexteriors.com/privacy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "June 24, 2026";
const COMPANY = "AVI Exteriors LLC";
const EMAIL = "info@aviexteriors.com";
const PHONE_DISPLAY = "(802) 321-3332";
const PHONE_HREF = "8023213332";
const ADDRESS = "Levittown, PA 19054";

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
    heading: "Who we are",
    blocks: [
      `${COMPANY} ("we," "us," or "our") is a licensed exterior contractor serving Greater Philadelphia, Bucks County, and Central NJ. This Privacy Policy explains what information we collect through this website, how we use it, and the choices you have. It applies only to this website and not to any third-party sites we may link to.`,
    ],
  },
  {
    heading: "Information we collect",
    blocks: [
      "We only collect the information you choose to give us. When you submit one of our estimate or contact forms, we collect:",
      [
        "Your name",
        "Your phone number",
        "Your email address",
        "Your project address or ZIP code (optional)",
        "The service you're interested in and any project details you share",
      ],
      "We also record which page of the site a request was submitted from, so we can respond in the right context. We do not ask for, and you should not send us, sensitive information such as Social Security numbers, financial account details, or payment card numbers through these forms.",
    ],
  },
  {
    heading: "How we use your information",
    blocks: [
      "We use the information you provide to:",
      [
        "Respond to your request and prepare a free, no-obligation estimate",
        "Contact you by phone, text, or email to schedule a visit or follow up about your project",
        "Provide the services you ask about and answer your questions",
        "Keep records of our communications and comply with our legal obligations",
      ],
      "By submitting a form, you agree that we may contact you about your request using the phone number and email you provide. We do not sell or rent your personal information to anyone, and we do not use it for unrelated marketing without your consent.",
    ],
  },
  {
    heading: "How your information is shared",
    blocks: [
      "We share your information only as needed to operate our business:",
      [
        "Form processing: Our website forms are handled by Formspree, a third-party form service that receives your submission and delivers it to us by email. Your data is processed under Formspree's own privacy and security terms.",
        "Service providers: Trusted vendors who help us run our business (for example, email and scheduling tools) may process your information on our behalf.",
        "Legal reasons: We may disclose information if required by law, to enforce our agreements, or to protect the rights, safety, or property of our company, our customers, or the public.",
      ],
      "We never sell your personal information.",
    ],
  },
  {
    heading: "Cookies and tracking",
    blocks: [
      "This website does not use advertising or cross-site tracking cookies. Your browser and our hosting provider may automatically log basic technical data (such as IP address, browser type, and pages visited) for security and to keep the site running. If we add website analytics in the future, we will update this policy to describe it.",
    ],
  },
  {
    heading: "Calls and text messages",
    blocks: [
      "When you give us your phone number, you consent to receive calls and text messages from us about your estimate and project. Standard message and data rates may apply. You can ask us to stop contacting you at any time by replying STOP to a text or by contacting us using the details below.",
    ],
  },
  {
    heading: "How long we keep your information",
    blocks: [
      "We keep your information for as long as needed to respond to your request, provide our services, and meet our business and legal recordkeeping needs. You can ask us to delete your information at any time (see your choices below), and we'll do so unless we're required to keep it.",
    ],
  },
  {
    heading: "Your choices and rights",
    blocks: [
      "You can:",
      [
        "Ask what personal information we have about you",
        "Ask us to correct or update your information",
        "Ask us to delete your information",
        "Ask us to stop contacting you",
      ],
      "To make a request, contact us using the details below. Depending on where you live, you may have additional rights under your state's privacy laws, and we will honor those rights as required.",
    ],
  },
  {
    heading: "California residents",
    blocks: [
      "We do not sell your personal information, and we do not knowingly share it for cross-context behavioral advertising. Because we do not track you across third-party websites, we do not respond differently to browser \"Do Not Track\" signals. California residents may exercise the rights described above by contacting us.",
    ],
  },
  {
    heading: "Children's privacy",
    blocks: [
      "This website is intended for adults and is not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us information, please contact us and we will delete it.",
    ],
  },
  {
    heading: "Security",
    blocks: [
      "We take reasonable steps to protect the information you share with us. However, no method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Changes to this policy",
    blocks: [
      "We may update this Privacy Policy from time to time. When we do, we'll revise the \"Last updated\" date at the top of this page. Significant changes will be reflected here, so please check back periodically.",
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
              Last updated: {LAST_UPDATED}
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
            <h2 style={h2}>Contact us</h2>
            <p style={p}>
              If you have questions about this Privacy Policy or want to make a
              request about your information, contact us:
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
              <p style={{ ...p, marginBottom: "6px" }}>{ADDRESS}</p>
              <p style={{ ...p, marginBottom: "6px" }}>
                Email:{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  style={{ color: "#EE6C12", textDecoration: "none" }}
                >
                  {EMAIL}
                </a>
              </p>
              <p style={{ ...p, marginBottom: 0 }}>
                Phone:{" "}
                <a
                  href={`tel:${PHONE_HREF}`}
                  style={{ color: "#EE6C12", textDecoration: "none" }}
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
