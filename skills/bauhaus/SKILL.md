---
name: bauhaus
description: Build authentic Bauhaus web UI, studio sites, design systems, and interactive exhibitions — Kandinsky primary triad (red square, blue circle, yellow triangle), zero-shadow shared-wall orthogonal grids, Futura-lineage geometric sans typography, rotated vertical poster spines, shape-coded UI primitives, live construction-grid overlay, and kinetic 90-degree rotating tile mosaics. Works for a new standalone site, a scoped feature inside an existing app (React, Next.js, Vue, Tailwind, shadcn/ui), or redesigning an existing generic UI. Use when the user asks for a Bauhaus, De Stijl, Mondrian, modernist-geometric, or Weimar/Dessau style site, app UI, landing page, portfolio, or redesign, or invokes /bauhaus.
---

# Bauhaus

**Form follows function.** Bauhaus web UI is built from pure primary geometry, shared orthogonal architectural walls, and unmistakable contrast — **zero drop shadows, zero gradients, zero blurred glass, zero ornamental clutter.** Unlike neubrutalism (which uses hard offset drop shadows and loud neon accents), Bauhaus is strictly **planar and architectural**: modules share crisp `2px` black structural walls, square `0px` containers contrast intentionally against pure circular/pill functional controls, and every shape and primary color carries clear functional meaning.

## Step 1 — Read the project, pick a mode

Inspect `package.json`, framework configs, stylesheets, routes, and existing HTML first. State the mode in one line (e.g., *"Mode A (standalone) · Dessau direction"*).

| Mode | When | What you build |
|---|---|---|
| **A. New site** | Empty folder or no existing UI stack | One self-contained `index.html` with [base.css](base.css) and [bauhaus.js](bauhaus.js) inlined, Google Fonts `<link>`, zero build step. |
| **B. New UI in existing project** | Existing app/framework, adding a new feature, page, or UI kit | Build inside the host stack using [base.scoped.css](base.scoped.css) (`@scope (.bh)`) wrapped in `<div class="bh" data-bh-root>`. Host pages never change. |
| **C. Redesign** | Existing generic/AI-looking UI to restyle into Bauhaus | Keep routes, copy, handlers, and test selectors; strip rounded card bloat, shadows, gradients, and blur; import [base.layered.css](base.layered.css) (`@layer base` / `@layer components`) so Tailwind utilities still win. |

Then:
1. Determine the subject and write concrete, authentic copy (never Lorem Ipsum).
2. **Run "Pick a direction first" (below)** for Mode A, new pages in Mode B, and every Mode C redesign (using real copy). Skip only when the user names a direction, says *"just build it"*, asks for a single component, or makes a small edit.
3. Load references on demand:
   - Tailwind / shadcn/ui project → read [references/tailwind-shadcn.md](references/tailwind-shadcn.md)
   - Modular tile SVG library, Kandinsky semantics & mosaic choreography → read [references/geometric-tiles.md](references/geometric-tiles.md)

## Mode A — standalone page

1. Inline [base.css](base.css) verbatim at the top of `<style>`, followed by any page-specific overrides built strictly from its tokens.
2. Add the geometric Google Fonts pairing:
   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Jost:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
   ```
3. Inline [bauhaus.js](bauhaus.js) at the bottom of `<body>` whenever using interactive 90° rotating `.bh-tile` mosaics, `[data-bh-permute]`, the 12-column construction-grid overlay (`[data-bh-toggle-grid]`), discipline filters, or dark mode. Put the tiny no-flash theme snippet in `<head>` (see "Nocturnal Kinetik dark mode").

## Mode B — new UI in an existing project

- Follow the host project's router, component patterns, and TypeScript/JS conventions.
- Copy [base.scoped.css](base.scoped.css) as `bauhaus.css` unchanged. With Tailwind v4, import into a layer: `@import "./bauhaus.css" layer(components);`.
- Wrap the new UI in `<div class="bh" data-bh-root>` and verify existing host elements keep identical computed styles.
- With Tailwind or shadcn/ui, load [references/tailwind-shadcn.md](references/tailwind-shadcn.md).

## Mode C — redesign an existing UI

1. Inventory routes, components, copy, forms, handlers, and test selectors (`data-testid`) so nothing breaks.
2. Search and strip old-look classes across the entire codebase (`shadow-`, `box-shadow`, `bg-gradient`, `linear-gradient`, `backdrop-blur`, `blur-`, arbitrary `rounded-lg`/`rounded-xl` on cards, decorative emoji). Keep `rounded-full` ONLY for intentional Bauhaus circular/pill functional controls.
3. Import [base.layered.css](base.layered.css) right after `@import "tailwindcss";` and restyle shared primitives first. Verify build, lint, and tests pass.

## Pick a direction first

Generate **3 distinct self-contained mockups** (`directions/a.html`, `b.html`, `c.html`; in Modes B/C place them in `.bh-directions/` outside the source tree) using real copy. Each inlines [base.css](base.css) and shows the **header + hero + first functional band**, varying **grid architecture, surface polarity, beam weight, and primary dominance** — never just a color tweak.

Pick the 3 best-fitting directions from these 6:

- **Dessau** *(Classic Primary Triad)*: Warm archival plaster `#F4F1E8`, crisp `2px` black shared-wall grid, primary Red/Blue/Yellow interlocking quarter-circle mosaic beside asymmetric geometric display type.
- **Weimar** *(Yellow & Black Kinetic)*: Saturated cadmium yellow `#F2C21A` full-bleed canvas, pure black geometric circles/blocks/typography, ultra-high-contrast modernist poster authority.
- **De Stijl** *(Mondrian Orthogonal)*: Stark white `#FFFFFF`, heavy `3px`–`4px` black intersecting grid beams dividing asymmetric rectangular cells with surgical single-cell red, blue, and yellow fills.
- **Werkstatt** *(Technical Blueprint)*: Exposed faint drafting graph grid (`.bh-paper-grid`), cobalt blue `#1851A3` + black ink, rotated vertical typographic spines (`.bh-spine`), technical specification schedules.
- **Construct** *(Red & Cream Exhibition)*: Bold red `#CC2929` circular/diagonal focal plane on warm cream `#F2ECE1`, oversized tabular numerals, exhibition-catalog energy.
- **Kinetik** *(Nocturnal Black & Primary)*: Defaults to `[data-theme="dark"]` matte black `#111111` canvas, crisp bone-white `2px` walls, luminous cadmium yellow + cobalt + red geometric tiles.

Write `directions/index.html` with three labelled `<iframe>`s (820px tall, collapsing to 1 column below 1120px), open in a browser if available, and ask *"Which direction?"* before building the full site.

## The Bauhaus Grammar

**Zero Drop Shadows** — Never use `box-shadow` (neither soft blurred shadows nor hard offset neubrutalist shadows). Depth and hierarchy come purely from **scale, planar primary fills, and shared structural walls**.

**Shared-Wall Grid (`.bh-walls`)** — Build layouts with `.bh-walls` (`background: var(--ink); gap: 2px; border: 2px solid var(--ink);`) containing `.bh-cell` modules (`span-12`, `span-8`, `span-7`, `span-6`, `span-5`, `span-4`, `span-3`). Modules share architectural seams — no floating card stacks with soft rounded corners.

**Kandinsky Shape-Color Semantics**:
- **● Circle / Pill (`--blue: #1851A3`)** — Interactive actions, toggles, circular badges, focus states, pill CTAs (`.bh-btn--pill`, `.bh-switch`).
- **■ Square / Orthogonal (`--red: #CC2929`)** — Structural containers (`--radius: 0`), emphasis planes, primary callouts, sliders.
- **▲ Triangle (`--yellow: #F2C21A`)** — Directional cues, energy highlights, hero planes, manifesto bands (**always black `#111111` text — never white on yellow**).

**Typography** — Geometric sans display (`Jost` 700–900, uppercase or tight `-0.03em` tracking, `line-height: 0.92–1.0`), clean humanist-geometric body (`Plus Jakarta Sans`), and tabular mono indices (`IBM Plex Mono`: `01`, `1919—2026`, `W—04`). Use `.bh-spine` (`writing-mode: vertical-rl; transform: rotate(180deg)`) on major bands for authentic Bauhaus poster tension (automatically lays horizontal on mobile `≤ 680px`).

**Kinetic Craft** — Every `.bh-mosaic` tile is an interactive `<button class="bh-tile">` that rotates mechanically `90°` on click (`420ms cubic-bezier(0.22, 1, 0.36, 1)`), paired with an optional **Permute** button and a live 12-column **Grid** construction-line overlay (`[data-bh-toggle-grid]`).

## Accessibility & Dark Mode (non-negotiable)

- **Contrast**: Body text ≥ 4.5:1. `--yellow` (`#F2C21A`) ALWAYS uses `#111111` black text (12.2:1). `--red` (`#CC2929`, 5.3:1) and `--blue` (`#1851A3`, 7.6:1) use `#FAF8F2` white text. `--ink-inv` flips automatically when `[data-theme="dark"]` is set.
- **Focus & Semantics**: `3px` cobalt/yellow `:focus-visible` ring on every button, tile, input, and link; semantic landmarks; `aria-pressed` / `aria-selected` on toggles & tabs; `aria-label` on interactive geometric tiles; `.skip-link`; `prefers-reduced-motion` disables tile/switch transitions.
- **Nocturnal Kinetik Dark Mode** (no-flash snippet in `<head>`):
  ```html
  <script>
  { let t; try { t = localStorage.getItem('bh-theme'); } catch {}
    document.documentElement.dataset.theme = t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  </script>
  ```

## Done Checklist

- [ ] Correct CSS asset in place (A: `base.css` inlined; B: `base.scoped.css` wrapped in `.bh`, host unchanged; C: `base.layered.css` imported, tests pass).
- [ ] **Zero drop shadows, zero gradients, zero glass/blur.** Containers strictly `0px` square; `9999px` reserved strictly for circles and pill controls.
- [ ] Primary triad (`--red`, `--blue`, `--yellow`) balanced against generous plaster/white/black negative space; black text on every yellow plane.
- [ ] At least one `.bh-walls` shared-wall asymmetric band, one `.bh-spine` vertical index, and one interactive geometric `.bh-mosaic` or shape-coded UI specimen.
- [ ] Clean at `375px` mobile: zero horizontal scroll, `.bh-walls` collapses to `minmax(0, 1fr)`, vertical spines convert to horizontal bars.
