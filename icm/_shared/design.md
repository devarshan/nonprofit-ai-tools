---
icm_layer: L3
type: reference
---

# Design system

MissionStack presents prices as a readable editorial index. Warm paper backgrounds, thin rules, and plain lists keep attention on prices and exclusions.

## Typography

Fonts are loaded with `next/font/google` in [src/app/layout.tsx](../../src/app/layout.tsx).

| Font | Use |
| --- | --- |
| Geist | Body text, navigation, and controls |
| Geist Mono | Prices, dates, and short labels |
| Instrument Serif | Page titles and the italic MissionStack wordmark |

[TitleWithAccent](../../src/components/editorial/TitleWithAccent.tsx) renders one phrase of a title in italic serif. The `accent` value must occur in the title.

## Colors

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#fbf8f4` | Page background |
| `--ink` | `#1c1612` | Main text |
| `--ink-body` | `#2f2924` | Body text |
| `--ink-muted` | `#4f463f` | Secondary text |
| `--copper` | `#c45c26` | Accents and exclusion borders |
| `--pine` | `#1f4d45` | Prices and verified information |
| `--ink-link` | `#9a4318` | Text links |

The full token set is in [src/app/globals.css](../../src/app/globals.css). Tailwind mappings are in [tailwind.config.ts](../../tailwind.config.ts).

## Layout classes

| Class | Purpose |
| --- | --- |
| `.section-stack` | Centered container with a maximum width of 68rem and horizontal padding that grows at larger widths |
| `.page-main` | Vertical padding for inner pages |
| `.page-column-narrow` | Inner reading column for About and Contact, placed inside `.section-stack` |
| `.section-y` | Vertical spacing for homepage sections |
| `.section-rule` | Top border between sections |
| `.directory-toolbar` | Sticky directory search and filters, positioned below the header |
| `.directory-row` | Directory result that stacks on small screens and uses two columns from the `sm` breakpoint |
| `.index-row`, `.list-divider` | General lists separated by rules |
| `.frame`, `.sheet`, `.frame-solid` | Bordered surfaces |
| `.catch-block`, `.catch-inline` | Exclusion notes |
| `.no-print`, `.print-only` | Controls visibility when printing |

Below 768px, the header shows a second navigation row. `--site-header-h` records the header height so the sticky directory toolbar can sit beneath it. If the header height changes, measure it in the browser and update this variable.

## Components and motion

- Use [PageHeader](../../src/components/editorial/PageHeader.tsx) or [PageHero](../../src/components/editorial/PageHero.tsx) for inner-page introductions.
- Use [CatchCallout](../../src/components/CatchCallout.tsx) for exclusions and [VerificationPill](../../src/components/VerificationPill.tsx) for verification dates.
- Reuse primitives in [src/components/ui](../../src/components/ui/) before creating new controls.
- Framer Motion presets are in [src/lib/motion.ts](../../src/lib/motion.ts). Animated components should respect reduced motion through `useReducedMotion`.
- Keep the existing editorial layout. Avoid adding decorative gradients, oversized rounded cards, or generic marketing sections.

## Visual checks

Check changed pages at 375px, 768px, and 1280px widths. Confirm that the page has no horizontal overflow, long program names wrap, keyboard focus is visible, and sticky elements do not cover content. For calculator changes, also check the printed page.
