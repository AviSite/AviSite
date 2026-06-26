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
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 18px 44px rgba(21,35,58,0.14)",
          border: "1px solid #e0e4ea",
          height: "600px",
        }}
      >
        {embedSrc ? (
          <>
            <iframe
              src={embedSrc}
              style={{
                border: 0,
                display: "block",
                position: "absolute",
                top: "-69px",
                left: "-61px",
                width: "calc(100% + 122px)",
                height: "calc(100% + 138px)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AVI Exteriors service area map"
            />
            <div
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, zIndex: 1 }}
            />
          </>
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
        minHeight: "600px",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid #d2d7df",
        background: "#eef0f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 18px 44px rgba(21,35,58,0.14)",
      }}
    >
      {embedSrc ? (
        // The iframe is blown up larger than the container and centred so the
        // My Maps chrome (top title bar, edge legends/labels) falls outside the
        // clipped area — only the map canvas itself stays visible.
        <>
          <iframe
            src={embedSrc}
            style={{
              border: 0,
              display: "block",
              position: "absolute",
              top: "-69px",
              left: "-61px",
              width: "calc(100% + 122px)",
              height: "calc(100% + 138px)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="AVI Exteriors service area map"
          />
          {/* Transparent overlay swallows clicks/scroll/drag so the map is
              display-only and can't be panned or zoomed. */}
          <div
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, zIndex: 1 }}
          />
        </>
      ) : (
        <span
          style={{
            fontFamily: "var(--font-space-grotesk),monospace",
            fontSize: "13px",
            letterSpacing: "0.08em",
            color: "#9a9fa8",
            textTransform: "uppercase",
          }}
        >
          embedded map
        </span>
      )}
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
          fontFamily: "var(--font-space-grotesk),monospace",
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
