---
version: 1.0
name: GDG-Cloud-Hanoi
description: |
  The GDG Cloud Hanoi web system (gdgcloudhanoi.dev). One humanist sans (Google Sans) on a white canvas, Google Grey 900 ink (`#202124`), Google Blue (`#1a73e8`) for the one primary action, 4px rectangles for controls and sharp 0px containers. Pages sit inside a single 1080px framed column with 1px hairline sides, and every section is a hairline-ruled text block with no shadows and no gradients. The terminal flavor is carried by plain-text markers — `+` / `−` toggles, `[ ]` / `[x]` checkboxes, `( )` / `(*)` radios, `[8K]` / `[4.671]` bracketed counts — while colour and life come from two sources only: Google-colour pixel-art illustrations and real event photography.

colors:
  primary: "#1a73e8"
  on-primary: "#ffffff"
  ink: "#202124"
  ink-deep: "#000000"
  charcoal: "#303134"
  body: "#3c4043"
  mute: "#5f6368"
  stone: "#80868b"
  ash: "#9aa0a6"
  canvas: "#ffffff"
  surface-soft: "#f8f9fa"
  surface-card: "#f1f3f4"
  surface-dark: "#202124"
  surface-dark-elevated: "#303134"
  hairline: "#dadce0"
  hairline-strong: "#5f6368"
  on-dark: "#e8eaed"
  on-dark-mute: "#9aa0a6"
  brand: "#1a73e8"
  brand-hover: "#1967d2"
  brand-active: "#185abc"
  warning: "#f9ab00"
  warning-hover: "#f29900"
  warning-active: "#e37400"
  danger: "#d93025"
  danger-hover: "#c5221f"
  danger-active: "#a50e0e"
  success: "#188038"
  success-hover: "#137333"
  success-active: "#0d652d"
  google-blue: "#4285f4"
  google-red: "#ea4335"
  google-yellow: "#fbbc04"
  google-green: "#34a853"

typography:
  display-xl:
    fontFamily: Google Sans
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  display-mobile:
    fontFamily: Google Sans
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  heading-md:
    fontFamily: Google Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0
  body-md:
    fontFamily: Google Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-strong:
    fontFamily: Google Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  link-md:
    fontFamily: Google Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button-md:
    fontFamily: Google Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 2
    letterSpacing: 0
  caption-md:
    fontFamily: Google Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 2
    letterSpacing: 0
  overlay-xs:
    fontFamily: Google Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  code-md:
    fontFamily: ui-monospace
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  none: 0px
  xs: 2.4px
  sm: 4px
  ticket: 7.2px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section-mobile: 48px
  section: 64px
  hero: 96px
  gutter-mobile: 24px
  gutter: 80px
  frame: 1080px

components:
  page-frame:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    width: 1080px
  primary-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.mute}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
    height: 80px
  notice-bar:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.body}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.none}"
    padding: 10px 80px
  section:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.none}"
    padding: 64px 80px
  section-label:
    textColor: "{colors.ink}"
    typography: "{typography.heading-md}"
  badge-new:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.caption-md}"
    rounded: "{rounded.sm}"
    padding: 0px 8px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.sm}"
    padding: 0px 20px
    height: 36px
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
    textColor: "{colors.on-primary}"
  button-primary-active:
    backgroundColor: "{colors.brand-active}"
    textColor: "{colors.on-primary}"
  action-card-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.xs}"
    padding: 16px
  action-card-dark-hover:
    backgroundColor: "{colors.surface-dark-elevated}"
    textColor: "{colors.on-dark}"
  carousel-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 28px
  text-input:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
    height: 40px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  textarea:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
  option-marker:
    textColor: "{colors.ink}"
    typography: "{typography.code-md}"
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 16px 0px
  check-row:
    textColor: "{colors.body}"
    typography: "{typography.body-md}"
    padding: 8px 0px
  agenda-row:
    textColor: "{colors.body}"
    typography: "{typography.body-md}"
    padding: 16px 0px
  stat-tile:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-xl}"
    rounded: "{rounded.none}"
    padding: 32px
  photo-tile:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.none}"
  photo-count-badge:
    backgroundColor: "rgba(0, 0, 0, 0.6)"
    textColor: "{colors.on-dark}"
    typography: "{typography.overlay-xs}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  photo-viewer:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.none}"
  ticket-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.ticket}"
    padding: 24px
  footer-link-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 32px 0px
  legal-row:
    textColor: "{colors.mute}"
    typography: "{typography.caption-md}"
  link-inline:
    textColor: "{colors.ink}"
    typography: "{typography.link-md}"
---

## Overview

This guide describes what gdgcloudhanoi.dev actually ships, measured from two reference pages: `/events/devfest-cloud-2026` (event landing + registration) and `/photos` (event photo library + face search). When this file and the live site disagree, fix whichever is wrong on purpose — don't let them drift silently.

The site is set in **Google Sans** from the 38px hero headline down to the 14px legal row. Monospace appears only in plain-text form markers (`[ ]`, `( )`), in emails/IDs on the ticket card, and in code. Copy is Vietnamese first.

The chrome follows Google's product palette: white `{colors.canvas}`, Google Grey 900 `{colors.ink}`, and the grey ladder (`#3c4043` → `#5f6368` → `#80868b` → `#9aa0a6`) for body, metadata and disabled text. Google Blue (`{colors.brand}`) is the only action colour. The four Google logo colours (`#4285f4`, `#ea4335`, `#fbbc04`, `#34a853`) appear only inside illustrations, the logo and charts — never on UI chrome.

**Key characteristics**
- One face (Google Sans); weight and size carry the hierarchy.
- A single centred **1080px page frame** with 1px `{colors.hairline}` left/right borders on desktop; sections stack inside it separated by 1px hairline rules.
- Flat: no drop shadows, no gradients on page chrome (the only gradient is the scrim over the camera controls in face search).
- 4px radius on controls, 0px on containers and photos.
- Plain-text markers as UI: `+` / `−` (FAQ), `[ ]` / `[x]` (checkbox), `( )` / `(*)` (radio), `[N]` (counts, numbered steps).
- Colour and personality come from **pixel-art illustration** (hero) and **event photography** (carousel, photo library) — not from UI decoration.

## Colors

### Brand & action
- **Google Blue** `{colors.brand}` `#1a73e8` — primary CTA fill, focus rings, focused input border, the arrow in the notice bar, the face-scan line.
- **Hover / Active** `{colors.brand-hover}` `#1967d2`, `{colors.brand-active}` `#185abc`.

### Surfaces
- **Canvas** `#ffffff` — page and section background. Sections never alternate colour.
- **Surface Soft** `#f8f9fa` — notice bar, text-input fill, footer-cell hover.
- **Surface Card** `#f1f3f4` — notice-bar hover, photo-tile placeholder, ticket card.
- **Surface Dark** `#202124` — `badge-new`, `action-card-dark`, the carousel backdrop. Use sparingly: at most one dark action card per page.
- **Surface Dark Elevated** `#303134` — hover of the dark action card.
- **Ink Deep** `#000000` — full-screen photo viewer background; at 60% opacity for photo overlay badges and at 50–70% for camera buttons.
- **Hairline** `#dadce0` — every 1px rule: frame sides, section tops, nav bottom, FAQ rows, agenda rows, footer cells, inputs.
- **Hairline Strong** `#5f6368` — agenda table header rule; face-search icon frame.

### Text
- **Ink** `#202124` — headings, labels, speaker names, selected options, links.
- **Body** `#3c4043` — paragraphs, list text, agenda sessions, unselected options.
- **Mute** `#5f6368` — metadata (session kind, speaker role), counts in brackets (`[4.671]`, `[8K]`), header social icons, legal row, captions.
- **Ash** `#9aa0a6` — input placeholders, disabled text. A `select` placeholder uses mute: it is the only text in the control.
- **On Dark** `#e8eaed` / **On Dark Mute** `#9aa0a6` — text on dark surfaces and photos.

### Semantic
- **Danger** `#d93025` — invalid inputs, error messages, invalid `[ ]` markers. On a red tint (`destructive` button, badge and menu item) the text is `{colors.danger-hover}`, and `{colors.danger-active}` on the darker hover tint, to keep 4.5:1.
- **Warning** `#f9ab00`, **Success** `#188038` — status only.
- Never use status colours or the Google logo colours for CTAs.

### Dark theme
`app/globals.css` defines a `.dark` theme (bg `#202124`, card `#292a2d`, primary `#8ab4f8`, tonal pastels `#f28b82` / `#fdd663` / `#81c995`). The public pages ship light only; dark is for the platform/admin surfaces.

## Typography

**Google Sans** via `next/font/google`, exposed as `--font-sans` / `font-sans`, weights 400 / 500 / 700, falling back to ui-sans-serif → system-ui → -apple-system → Segoe UI → Roboto. **Monospace** (`font-mono`, `text-code`) resolves through ui-monospace → SFMono-Regular → Menlo → Consolas.

| Token | Size / Weight / LH | Use |
|---|---|---|
| `display-xl` | 38 / 700 / 1.5 | Page H1 (`md:` and up), stat numbers |
| `display-mobile` | 28 / 700 / 1.5 | Page H1 and stat numbers below `md` |
| `heading-md` | 16 / 700 / 1.5 | Section labels ("Agenda", "Câu hỏi thường gặp", "Tìm ảnh có bạn"), fieldset titles |
| `body-md` | 16 / 400 / 1.5 | Paragraphs, FAQ, agenda, footer links |
| `body-strong` | 16 / 500 / 1.5 | Feature/detail labels, agenda session titles, form labels, nav |
| `button-md` | 16 / 500 / 2.0 | Every button label |
| `caption-md` | 14 / 400 / 2.0 | Notice bar, session kind, speaker role, helper notes, legal row, badge-new |
| `overlay-xs` | 12 / 500 (11px on mobile) | Photo count badge only |
| `code-md` | 15 / 400 / 1.5 mono | Form markers, email on ticket card, code |

Sizes are listed in px and shipped in rem (`38px` is `2.375rem`), so text follows the reader's browser font size.

Hierarchy comes from size and weight on one face. There is no display face, no italic, no letter-spacing. A bracketed count after a heading is set in the same size at weight 400 in `{colors.mute}`: **Ảnh sự kiện** `[4.671]`.

## Layout

### Frame & grid
- **Page frame:** `max-w-frame` (1080px), centred, `lg:border lg:border-t-0` in `{colors.hairline}`. The header is full-width and sticky; everything else lives in the frame.
- **Horizontal gutter:** 24px mobile, 80px from `lg` (`px-6 lg:px-20`). Photo grids and the carousel ignore the gutter and run edge-to-edge inside the frame.
- **Hero:** two columns from `md` — text left, illustration right (`grid-cols-[1fr_auto]`), illustration hidden on mobile.
- **Registration:** text left, 480px form column right from `lg`.
- **Photos intro:** text left, 22rem face-search column right from `md`.
- **Stats:** 3-up from `md` divided by vertical hairlines, stacked with horizontal hairlines on mobile.

### Spacing
- **Base unit** 4px; tokens 2 / 4 / 8 / 12 / 16 / 24 / 32.
- **Section padding** (`Section` component): 48px mobile, **64px** from `lg`; top border 1px hairline (except the first section).
- **Hero padding:** 64px mobile, **96px** from `lg`.
- **Section label** → content: 16px. List rows: 8px vertical. FAQ / agenda rows: 16px vertical.
- **Photo grid gap:** 2px mobile, 4px from `sm`.
- **Page bottom:** 80px below the frame, then the legal row 64px below the footer.

### Whitespace
Content sits flush left inside the gutter. Separation is always a 1px hairline, never a colour band or a shadow.

## Elevation & depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on canvas | Sections, rows, footer |
| 1 | 1px `{colors.hairline}` | Frame sides, section tops, rows, inputs |
| 2 | Tinted fill (`surface-soft` / `surface-card`) | Notice bar, inputs, ticket card, photo placeholders |
| 3 | Dark fill (`surface-dark`) | `badge-new`, `action-card-dark`, carousel backdrop |
| 4 | Full-screen `ink-deep` | Photo viewer, camera sheet |

There are no box shadows. The only glow is the animated blue scan line in the face-search icon.

## Shapes

| Token | Value | Use |
|---|---|---|
| `rounded.none` | 0px | Frame, sections, nav, footer cells, photos, carousel, viewer |
| `rounded.xs` | 2.4px | Tailwind `rounded-sm`: photo count badge, dark action card, FAQ trigger focus ring |
| `rounded.sm` | 4px | Tailwind `rounded-lg` (`--radius`): buttons, inputs, textarea, badge-new, selfie preview |
| `rounded.ticket` | 7.2px | Tailwind `rounded-2xl`: the ticket card only |
| `rounded.full` | 9999px | Carousel prev/next, camera controls, ticket notches |

Every radius derives from `--radius: 4px`: `rounded-md` through `rounded-4xl` are 4px, except `rounded-sm` (2.4px) and `rounded-2xl` (7.2px). Prefer `rounded-lg` for anything interactive.

## Imagery

### Pixel-art illustration
- The hero carries one illustration (`/hero-df26.png`): Hanoi landmarks and event objects drawn as chunky pixel art in the four Google colours on transparent background, 224px wide (288px from `lg`), hidden below `md`.
- One illustration per page, always in the hero, never behind text.
- **Exception:** the home page (layout A) deliberately has no pixel art. Its hero is text only, and the photo mosaic right below it carries the colour.

### Photography
- Real event photos only (no stock). Always `object-cover` in landscape slots (carousel 2048×1365 ratio) and square/mosaic tiles in the library; 0px radius; no frames, no filters, no captions over the image.
- **Carousel:** full frame width on a `{colors.surface-dark}` backdrop, outline circular prev/next buttons inset 16px.
- **Photo library mosaic:** mixed 1×1 and 2×2 tiles, 2–4px gaps, `{colors.surface-card}` placeholder while loading, 90% opacity on hover, inset focus ring.
- **Viewer:** full-screen `{colors.ink-deep}`, image `object-contain`, thumbnail strip at the bottom for a group, position and caption in `caption-md` `on-dark-mute`. Its controls use the dark theme on every page. When large text leaves no room beside the position, the controls take a second row.

### Icons
- Lucide outline icons at 16–20px in `{colors.ink}` / `{colors.mute}`: check-circle bullets, arrow-right, layers (photo count), scan-face, close.
- Social icons (GitHub, Facebook, Instagram, LinkedIn, X) in the header, `{colors.mute}` → `{colors.ink}` on hover.
- Choice controls never use icons — they are always plain-text markers.

## Components

### Navigation
**`primary-nav`** — sticky, 80px tall, white, 1px hairline bottom. GDG Cloud Hanoi logo (PNG, 32px high) at left; social icons at right (hidden below `md`). No text links, no CTA in the nav.

**`notice-bar`** — first row inside the frame: centred `caption-md` text in `{colors.body}` on `{colors.surface-soft}`, a brand-blue arrow that nudges right on hover, hover fill `{colors.surface-card}`, 1px hairline bottom. One per page, links to the most relevant follow-up (photo recap, tech blog post).

### Hero
- `badge-new` ("Mới") + caption-md mute line → H1 (`display-mobile` → `display-xl`) → body subtitle (max ~36rem) → facts row with check-circle icons → `button-primary`.

### Buttons
**`button-primary`** — `{colors.brand}` fill, white `button-md`, 36px high, 20px side padding, 4px radius; hover `brand-hover`, active `brand-active`, 2px brand focus ring with 2px offset. The only filled CTA; one per view.

**`action-card-dark`** — full-width dark button used for a feature entry point ("Tìm bằng khuôn mặt"): 56px icon frame with hairline-strong border, `body-strong` title + `caption-md` on-dark-mute subtitle, trailing arrow; hover lifts to `surface-dark-elevated` and the icon frame border turns brand. Followed by a `caption-md` mute privacy/consent note.

**`carousel-nav`** — 28px outline circle, white fill, hairline border, ink chevron.

### Lists & content rows
**`section-label`** — `heading-md` in ink, 16px below.

**`check-row`** — check-circle icon + `body-strong` label + body description (inline from `md`, stacked on mobile), 8px vertical.

**`agenda-row`** — table: Time (`body-strong`, tabular numbers, ~144px) · Session (`caption-md` mute kind above a `body-strong` title; breaks/networking shown as mute regular text) · Speaker (34%: ink name, `caption-md` mute role). Header row 1px `hairline-strong`; rows divided by hairline. Collapses to stacked blocks below `md`.

**`stat-tile`** — big number in `display-xl` above a body label, 32px padding, hairline dividers.

**`faq-row`** — accordion item with a 1px hairline bottom; trigger is `+` (closed) / `−` (open) followed by the question in ink, 16px vertical; answer in body, indented 16px, links underlined.

### Forms
**`text-input`** / **`textarea`** — `surface-soft` fill, 1px hairline, 4px radius, 40px high, 12px side padding, placeholder `ash`; focus → `canvas` fill + `brand` border (no halo); invalid → `danger` border. Labels above in `body-strong` ink.

**`option-marker`** — real inputs are visually hidden; the visible control is mono text: `[ ]` / `[x]` for checkboxes, `( )` / `(*)` for radios. Label text is body, turning ink when checked; focus shows a 2px brand outline around the row; an invalid marker turns danger.

**Fieldsets** — each group starts with a 1px hairline top rule, 16px padding, bold title. Two-up grid for short fields from `sm`. Optional right-aligned mute hint per option (e.g. "Chưa từng sử dụng").

**Error line** — `caption-md` danger text with a mono marker prefix.

**`toast`** — result of an action far from where the user is looking: popover fill, 1px hairline (danger for an error), 4px radius, no shadow, bottom right from `sm` and full width below. A success or error icon, a `body-strong` line, an optional `caption-md` mute line and a close button. Errors stay until dismissed.

**`ticket-card`** — confirmation after registration: `surface-card` fill, 7.2px radius, attendee details as a definition list (mute terms, `body-strong` values, email in mono), a 2px dashed hairline tear line with circular canvas notches on both ends, numbered steps as `[1]`, `[2]`…

### Photos
**`photo-tile`** + **`photo-count-badge`** — top-right overlay, 4–6px inset: layers icon + count, `overlay-xs` on 60% black, 2.4px radius, tabular numbers. Shown only when a tile groups more than one photo.

**Results header** — `heading-md` title + mute bracketed count, 16px vertical padding, hairline top.

### Footer
**`footer-link-cell`** — equal-width cells (GitHub · Facebook · LinkedIn · Bevy `[8K]`), centred body text, 32px vertical padding, divided by 1px hairline verticals, hover `surface-soft`. 4-up on desktop, single column below 400px. The bracketed meta is hidden on mobile.

**`legal-row`** — outside the frame, centred `caption-md` mute: page/event name + "Tuỳ chọn cookie".

### Inline
**`link-inline`** — ink with underline. Google Blue is never used for prose links.

## Do's and Don'ts

### Do
- Put every page inside the 1080px hairline frame with sticky header, notice bar, sections, footer cells and legal row in that order.
- Use `Section` (48px / 64px padding, hairline top) for every content block; reserve 96px for the hero.
- Use `{colors.brand}` only for the primary CTA, focus and small accents (arrows, scan line).
- Use plain-text markers (`+ −`, `[ ] [x]`, `( ) (*)`, `[N]`) for toggles, choices and counts.
- Use real event photography edge-to-edge with 0px radius; use one pixel-art illustration in the hero.
- Use `rounded-lg` (4px) for controls; keep containers and images square.

### Don't
- Don't add drop shadows, gradients or coloured section bands.
- Don't introduce a second typeface, italics or letter-spacing.
- Don't use the Google logo colours or status colours on buttons, text or backgrounds.
- Don't replace choice markers with checkbox/radio icons or switches.
- Don't round photos, add borders/captions on them, or use stock imagery.
- Don't add more than one filled CTA or one dark action card per view.
- Don't use type smaller than 14px except the 12px photo count badge.

## Responsive behavior

| Name | Width | Key changes |
|---|---|---|
| xs | < 400px | Footer cells stack 1-up |
| sm | 640px | Form fields 2-up; photo gap 4px; badge 12px |
| md | 768px | H1 28 → 38px; hero 2-column + illustration; header social icons; stats 3-up; agenda becomes a table; photos intro 2-column |
| lg | 1024px | Frame side borders; gutter 24 → 80px; section padding 48 → 64px (hero 64 → 96px); registration 2-column |

**Touch targets:** buttons 36px, inputs 40px, option rows ≥ 40px via 8px padding, footer cells ~88px. Carousel buttons are 28px — keep them clear of other targets. Camera controls are 44–56px.

## Iteration guide

1. Tokens live in the `theme` item of `registry.json` and are mirrored in `app/global.css`; the site repos install that item. Change the token there and here together.
2. Use semantic Tailwind classes (`bg-canvas`, `text-mute`, `border-hairline`, `bg-brand`), never raw hex in components.
3. Restyle shared primitives in `components/ui/*`; don't restyle per page.
4. Before adding a component, ask whether a hairline row, a text marker, a 4px control or a photo already expresses it.
5. Run `npx @google/design.md lint DESIGN.md` after editing the front matter.

## Known gaps

- Hover states are documented only where the site has them (CTA, notice bar, footer cells, action card, photo tiles).
- The home page, blog and other event pages were not part of this pass.
- Dark theme is defined in CSS but not documented per component.
- The camera sheet is only partly covered.
