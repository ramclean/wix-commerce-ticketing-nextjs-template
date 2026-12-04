---
name: lughole-art-direction
description: Guide customer-facing Lughole frontend design toward bold, human, experimental DIY venue art direction instead of generic AI-generated UI patterns.
metadata:
  short-description: Keep Lughole UI bold and human
---

# Lughole art direction

Use this skill for customer-facing layout, navigation, hero, event, membership,
shop, and interaction work in this repository. The frontend represents a real
Sheffield DIY venue, so the interface should feel authored, physical, and a
little unruly rather than like a SaaS template.

## Non-negotiables

- Do not add eyebrow labels, overline kickers, or generic microcopy above a
  headline. Let the headline, image, and composition do the work.
- Do not use em dash characters in customer-facing copy. Rewrite the sentence
  with punctuation that sounds natural to the venue.
- Do not turn content into numbered cards, metric tiles, or repeated boxed
  components. Avoid automatic `01`, `02`, and similar sequencing treatments.
- Do not add admin language, placeholder copy, dashboard links, or invented
  business facts to the public site.
- Do not replace real Lughole imagery with generic stock or AI-looking imagery
  when an existing venue asset can carry the section.

## Preferred moves

- Use oversized, decisive typography with intentional line breaks and uneven
  rhythm. Strong red, black, cream, and image texture are part of the visual
  language.
- Prefer full-bleed images, hard edges, asymmetry, overlap, cropping, and open
  space over tidy card grids. Borders can be used as graphic strokes, not as a
  repeated card shell.
- Give navigation and calls to action real weight: large hit areas, generous
  spacing, blunt labels, and clear hover or focus states.
- Use motion sparingly and visibly. Favor one smooth slide, crossfade, scale, or
  masked reveal with a deliberate duration. Respect `prefers-reduced-motion`.
- Treat logos and venue marks as graphic material. When a transparent mark is
  used as a background layer, keep it subordinate to readable links and preserve
  its rough, imperfect character.
- Keep copy short, specific, and human. Prefer language that sounds like a
  venue invitation over words such as “discover”, “seamless”, “curated”,
  “elevate”, “unlock”, or “transform”.

## Review before finishing

Check the result at desktop and narrow widths. Confirm that the strongest image
or mark has a deliberate crop, the main action is obvious, motion does not feel
janky, focus states remain visible, and the page has no nested or accidental
scrollbars. If a section can be mistaken for an admin panel, a template card
grid, or AI filler copy, redesign that section before shipping it.
