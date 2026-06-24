"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Drives the soft entrance animations. Watches every [data-reveal] /
 * [data-reveal-group] element and adds `.avi-in` once it scrolls into view
 * (elements already in the viewport on load reveal immediately, giving a
 * gentle on-load intro). Re-scans on route changes so client-side
 * navigations animate too.
 *
 * The hidden start-state lives in CSS behind `html.avi-anim`, which an inline
 * <head> script sets pre-paint — and only when motion is allowed. So if this
 * component never runs (no JS) or motion is reduced, content stays fully
 * visible.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("avi-anim")) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-group]")
    ).filter((el) => !el.classList.contains("avi-in"));
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("avi-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
