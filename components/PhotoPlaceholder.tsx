/**
 * Swappable photo placeholder. Mirrors the striped-gradient "photo" stubs from the
 * design references. Replace each usage with a real <Image> when photography is ready
 * — keep the wrapper styles (height, radius, border) and drop the image inside.
 */
export default function PhotoPlaceholder({
  label,
  bg,
  labelStyle,
  style,
  children,
}: {
  label?: string;
  /** CSS background-image value (the diagonal stripe pattern from the design). */
  bg: string;
  labelStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: bg,
        ...style,
      }}
    >
      {label && (
        <span
          style={{
            fontFamily: "'Space Grotesk',monospace",
            fontSize: "12px",
            color: "#9a9388",
            letterSpacing: "0.08em",
            ...labelStyle,
          }}
        >
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

/** Diagonal stripe presets used across the design. */
export const STRIPES = {
  // Landing hero / service hero (dark navy)
  dark:
    "repeating-linear-gradient(135deg,#1b2d47 0,#1b2d47 16px,#15233a 16px,#15233a 32px)",
  darkHero:
    "repeating-linear-gradient(135deg,#1b2d47 0,#1b2d47 14px,#15233a 14px,#15233a 28px)",
  // Landing service cards
  card:
    "repeating-linear-gradient(135deg,#eae8e2 0,#eae8e2 14px,#f4f2ed 14px,#f4f2ed 28px)",
  // Landing bento projects
  bento:
    "repeating-linear-gradient(135deg,#eceae4 0,#eceae4 13px,#f5f3ee 13px,#f5f3ee 26px)",
  // Service-page project cards
  project:
    "repeating-linear-gradient(135deg,#eceae4 0,#eceae4 12px,#f5f3ee 12px,#f5f3ee 24px)",
};
