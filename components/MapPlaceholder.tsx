/**
 * Swappable service-area map. By default renders the "embedded map" placeholder box
 * from the design. Pass `embedSrc` (e.g. a Google Maps embed URL) to render a real
 * map iframe instead — the design shipped one for the service pages.
 */
export default function MapPlaceholder({
  variant = "landing",
  embedSrc,
}: {
  variant?: "landing" | "service";
  embedSrc?: string;
}) {
  if (variant === "service") {
    return (
      <div
        style={{
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 18px 44px rgba(21,35,58,0.14)",
          border: "1px solid #e6e3dd",
          height: "460px",
        }}
      >
        {embedSrc ? (
          <iframe
            src={embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="AVI Exteriors service area map"
          />
        ) : (
          <Stub />
        )}
      </div>
    );
  }

  // landing
  return (
    <div
      style={{
        position: "relative",
        minHeight: "520px",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid #d8d4cc",
        background: "#eef0f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'Space Grotesk',monospace",
          fontSize: "13px",
          letterSpacing: "0.08em",
          color: "#9a9fa8",
          textTransform: "uppercase",
        }}
      >
        embedded map
      </span>
    </div>
  );
}

function Stub() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#eef0f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: "'Space Grotesk',monospace",
          fontSize: "13px",
          letterSpacing: "0.08em",
          color: "#9a9fa8",
          textTransform: "uppercase",
        }}
      >
        embedded map
      </span>
    </div>
  );
}
