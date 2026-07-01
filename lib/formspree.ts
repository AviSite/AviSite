/**
 * Formspree integration for the two estimate forms (LandingEstimateForm and
 * ServiceEstimateForm). Both POST their FormData here as an AJAX request so we
 * can keep the in-page success/error UX instead of a full-page redirect.
 *
 * Endpoint lives in NEXT_PUBLIC_FORMSPREE_ENDPOINT when set, with the project's
 * form id as the fallback so it works out of the box.
 */
export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
  "https://formspree.io/f/mpqgykvb";

export async function submitToFormspree(data: FormData): Promise<void> {
  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });

  if (res.ok) return;

  // Surface Formspree's validation messages when present.
  let message = "Something went wrong. Please try again or call us.";
  try {
    const json = await res.json();
    if (Array.isArray(json?.errors) && json.errors.length) {
      message = json.errors
        .map((e: { message?: string }) => e.message)
        .filter(Boolean)
        .join(" ");
    }
  } catch {
    /* non-JSON error response — keep the generic message */
  }
  throw new Error(message);
}
