# Deck Hub Gallery — wire real photos & match copy to photos

**Date:** 2026-06-29

## Goal
Wire the deck project photos in `public/deck/1 deck` … `public/deck/6 deck`
into the decks hub the same way siding/windows already work: a hub-card
thumbnail (`image` in `lib/services.ts`) plus a per-project gallery
(`gallery[].src` in `lib/projects.ts`). Where a folder has multiple photos
they become a carousel; a single photo renders as a plain framed image.
`ProjectGallery.tsx` already handles both cases — no component changes needed.

Per user decision: **keep the existing 6 deck projects (stable slugs/URLs),
use folders 1–6, and rewrite copy/titles/tags/facts/captions so each project
honestly describes what its photos show.** Folders `7 deck` and `8 deck` are
left unused for now.

## Folder → project mapping (slugs unchanged)
| Pos | Slug (kept) | Folder | What the photos show → new angle |
|----|----|----|----|
| 1 | `trex-composite-deck-pergola` | `1 deck` (1) | Gray composite deck, white vinyl rail, raised w/ stairs → composite deck + railing (drop pergola) |
| 2 | `two-tier-backyard-deck` | `2 deck` (2) | Warm composite/Trex platform deck off a sunroom, wraparound steps → low composite deck w/ wrap steps (drop two-tier/cable) |
| 3 | `cedar-deck-cafe-lighting` | `5 deck` (4) | Cedar deck + white rail + cedar stairs, fresh seal vs weathered → cedar deck build + stain/seal + stairs (drop café lighting) |
| 4 | `poolside-deck-resurface` | `4 deck` (3) | Dark ipe/mahogany hardwood deck, glass railing, elevated, modern black house → hardwood deck + glass rail (rewrite from pool resurface) |
| 5 | `covered-porch-deck-combo` | `3 deck` (2) | Natural wood deck + full covered porch/pavilion roof → covered porch + open deck (near-exact fit, light edit) |
| 6 | `wraparound-hillside-deck` | `6 deck` (4) | Victorian/craftsman front-porch restore: terracotta floor, stained treads, before(taped)/after → front porch + staircase restoration & finish (rewrite from hillside) |

## Changes
1. **`lib/services.ts` → `decks.projects`**: set `image` for each of the 6
   cards to the folder's first photo; update `title`, `tags`, and `location`
   where the photo no longer matches (positions 1,2,3,4,6 change; 5 stays).
   Adjust `testimonials` tags only where a project's nature changed enough that
   the existing quote no longer fits.
2. **`lib/projects.ts` → the 6 deck `ProjectData` objects**: rewrite the
   photo-facing copy to match — `title`, `heroSubhead`, `tags`, `eyebrow`,
   `heroPhotoLabel`, `facts`, the overview/challenge/solution/result prose,
   `materials`, `gallery` (set real `src` + truthful `label`/`tag`/`caption`),
   `testimonial`, and `formTitle`/`formSubhead` where needed. SEO fields
   (`seoTitle`, `canonical`, `slug`, `hub`) stay so URLs are stable; SEO copy is
   updated to track the new subject so titles/keywords stay coherent.
3. No changes to `ProjectGallery.tsx`, `ProjectPage.tsx`, or routing.

## Out of scope
- Folders `7 deck`, `8 deck` (unused).
- The unrelated `ServicePage.tsx` hero-CTA change already in the working tree.
- New project pages / route changes.

## Verification
- `npm run build` (or typecheck) passes.
- Each of the 6 deck project pages shows real photos (carousel where >1).
- Hub cards at `/decks` show real thumbnails.
- No remaining placeholder gallery (`src`-less) entries in the 6 deck projects.
