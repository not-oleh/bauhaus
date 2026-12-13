<p align="center">
  <img src="assets/hero.svg" alt="BAUHAUS — A Claude Code skill for geometric modernist websites, shape-coded UI kits, and kinetic modular tile systems." width="100%" />
</p>

<p align="center">
  <a href=".claude-plugin/plugin.json"><img src="https://img.shields.io/badge/VERSION-1.0.0-CC2929?style=flat-square&labelColor=111111" alt="Version 1.0.0" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-1851A3?style=flat-square&labelColor=111111" alt="MIT License" /></a>
  <a href="https://github.com/not-oleh/bauhaus/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/not-oleh/bauhaus/check.yml?branch=main&style=flat-square&label=CSS%20SYNC&labelColor=111111&color=F2C21A" alt="CSS Sync CI" /></a>
  <a href="examples/werkstatt/"><img src="https://img.shields.io/badge/DEMO-WERKSTATT-F2C21A?style=flat-square&labelColor=111111" alt="Werkstatt Live Demo" /></a>
</p>

<p align="center">
  <strong><a href="https://not-oleh.github.io/bauhaus/examples/werkstatt/">LIVE DEMO</a></strong> &nbsp;■&nbsp;
  <strong><a href="#01--install">INSTALL</a></strong> &nbsp;■&nbsp;
  <strong><a href="#02--use--three-modes">THREE MODES</a></strong> &nbsp;■&nbsp;
  <strong><a href="#03--pick-a-direction-first">DIRECTIONS</a></strong> &nbsp;■&nbsp;
  <strong><a href="#04--the-grammar">THE GRAMMAR</a></strong> &nbsp;■&nbsp;
  <strong><a href="#05--whats-inside">WHAT'S INSIDE</a></strong>
</p>

---

Ask Claude for a website, studio portfolio, design system, or interactive exhibition and get **authentic Bauhaus UI**: Kandinsky's primary triad (blue circle, red square, yellow triangle), **zero drop shadows**, `2px` shared-wall orthogonal grids, Futura-lineage geometric sans typography, rotated vertical poster spines, shape-coded UI controls, a live 12-column architectural grid overlay, and kinetic 90° rotating geometric tiles.

> **Form follows function.** Pure planar geometry, shared structural walls, and unmistakable contrast — zero shadows, zero gradients, zero blurred glass.

---

## `01 — INSTALL`

### Claude Code Plugin (recommended)

```bash
/plugin marketplace add not-oleh/bauhaus
```

```bash
/plugin install bauhaus@bauhaus
```

Start a new session and you are ready to go.

### Any Coding Agent (Codex, Cursor, Gemini CLI, Copilot, Windsurf, …)

```bash
npx skills add not-oleh/bauhaus
```

<details>
<summary><strong>Other install methods (manual skill folder &amp; Claude.ai)</strong></summary>

<br />

- **Without the plugin system:** copy [`skills/bauhaus/`](skills/bauhaus/) into `~/.claude/skills/` (all projects) or `.claude/skills/` inside a single project (or your agent's skills folder).
- **Claude.ai (web &amp; desktop chat):** zip the `skills/bauhaus/` folder and upload it under **Settings → Capabilities → Skills**.

</details>

---

## `02 — USE & THREE MODES`

Invoke the skill directly — or just ask for *"a Bauhaus landing page for my design engineering studio"* and it triggers automatically:

```text
/bauhaus:bauhaus studio site and component library for an industrial hardware lab
```

Before writing a line of code, Claude inspects your workspace (`package.json`, framework configs, stylesheets, routes) and selects one of three modes:

<p align="center">
  <img src="assets/modes.svg" alt="Mode A Standalone Site, Mode B Scoped .bh UI in Existing App, Mode C Full Layered Redesign" width="100%" />
</p>

| Mode | When it triggers | What Claude builds |
| :--- | :--- | :--- |
| **A. Standalone site** | Empty folder or no existing UI stack | Self-contained `index.html` with [`base.css`](skills/bauhaus/base.css) + [`bauhaus.js`](skills/bauhaus/bauhaus.js) inlined and Google Fonts. Zero build step. |
| **B. Scoped UI in existing app** | Existing framework (Next.js, Vite, Vue, Django, Rails) with a new Bauhaus route/feature | Builds inside your stack using [`base.scoped.css`](skills/bauhaus/base.scoped.css) (`@scope (.bh)`) wrapped in `<div class="bh" data-bh-root>`. Host pages stay unchanged. |
| **C. Full redesign in place** | Existing generic/AI-looking UI to restyle | Preserves routes, copy, handlers, and tests; strips drop shadows, gradients, and blurred glass; imports [`base.layered.css`](skills/bauhaus/base.layered.css) (`@layer base` / `@layer components`) so Tailwind utilities still win. |

---

## `03 — PICK A DIRECTION FIRST`

For new sites and full redesigns, Claude generates **three distinct self-contained mockups** (`directions/a.html`, `b.html`, `c.html`) using your real copy, opens them side by side in `directions/index.html`, and lets you choose or remix before building the full site.

<p align="center">
  <img src="assets/directions.svg" alt="Six built-in Bauhaus directions: Dessau, Weimar, De Stijl, Werkstatt, Construct, and Kinetik" width="100%" />
</p>

Here is the real 3-up picker from our flagship **Werkstatt** example ([`examples/werkstatt/directions/`](examples/werkstatt/directions/)):

<p align="center">
  <img src="assets/directions-preview.png" alt="Werkstatt 3-up directions picker comparing Dessau, Weimar Yellow & Black, and De Stijl 4px Mondrian" width="100%" />
</p>

> **[Try the live Werkstatt demo](https://not-oleh.github.io/bauhaus/examples/werkstatt/)** (click any geometric tile to rotate it 90°, hit **Permute Mosaic**, toggle the live **Grid** 12-column overlay, drag the ratio slider, filter exhibits, and switch **Night** mode) and **[the 3-up directions picker](https://not-oleh.github.io/bauhaus/examples/werkstatt/directions/)**.

---

## `04 — THE GRAMMAR`

Every component in [`base.css`](skills/bauhaus/base.css) obeys strict modernist geometry — zero shadows, zero gradients, and functional circle-vs-square contrast.

<p align="center">
  <img src="assets/grammar.svg" alt="Bauhaus Grammar Specimen: Kandinsky triad tokens, geometric typography, and shape-coded controls" width="100%" />
</p>

### The rules in one breath

| Rule | Spec |
| :--- | :--- |
| **Zero Shadows** | No `box-shadow` anywhere — depth comes purely from scale, planar fills, and `2px` shared black architectural walls (`.bh-walls`) |
| **Shape Semantics** | `border-radius: 0` on all orthogonal containers · `9999px` strictly for functional circles & pills (`.bh-btn--pill`, `.bh-switch`, slider thumb) |
| **Kandinsky Triad** | Plaster `#F4F1E8` + Ink `#111111` + **Blue `#1851A3`** (Circle / Interactive, 7.6:1) + **Red `#CC2929`** (Square / Structure, 5.3:1) + **Yellow `#F2C21A`** (Triangle / Energy — **always black ink**, 12.2:1) |
| **Typography** | `Jost` 700–900 Futura-lineage geometric display · `Plus Jakarta Sans` body · `IBM Plex Mono` tabular coordinates & rotated `.bh-spine` vertical rails |
| **Kinetic Craft** | Interactive `.bh-mosaic` tiles mechanically rotate 90° on click + `[data-bh-permute]` choreography + live 12-column construction-grid overlay (`[data-bh-toggle-grid]`) |
| **Accessibility** | WCAG AA/AAA across every token pair · `3px` cobalt/yellow focus ring · `prefers-reduced-motion` · Nocturnal *Kinetik* dark mode (`data-theme="dark"`) · clean `375px` collapse |

---

## `05 — WHAT'S INSIDE`

| File | What it is |
| :--- | :--- |
| [`skills/bauhaus/SKILL.md`](skills/bauhaus/SKILL.md) | Complete rulebook: mode detection, 6 Bauhaus directions, shared-wall grammar, Kandinsky semantics, accessibility, and done checklist |
| [`skills/bauhaus/base.css`](skills/bauhaus/base.css) | Zero-dependency CSS engine: shared-wall `.bh-walls` grid, vertical `.bh-spine`, kinetic `.bh-mosaic`, shape-coded UI kit (pill buttons, switches, sliders, triad meters, tabs, tables), 12-column overlay, and dark mode |
| [`skills/bauhaus/bauhaus.js`](skills/bauhaus/bauhaus.js) | Tiny (~3 KB) kinetic controller for 90° tile rotation, mosaic permutation, construction-grid overlay, discipline filtering, and dark mode |
| [`skills/bauhaus/base.scoped.css`](skills/bauhaus/base.scoped.css) | Generated `@scope (.bh)` build for Mode B via [`scripts/build-scoped.sh`](scripts/build-scoped.sh) |
| [`skills/bauhaus/base.layered.css`](skills/bauhaus/base.layered.css) | Generated `@layer base` / `@layer components` build for Mode C via [`scripts/build-layered.sh`](scripts/build-layered.sh) |
| [`skills/bauhaus/references/`](skills/bauhaus/references/) | Progressive-disclosure guides: [`tailwind-shadcn.md`](skills/bauhaus/references/tailwind-shadcn.md) and [`geometric-tiles.md`](skills/bauhaus/references/geometric-tiles.md) |
| [`scripts/check-css.sh`](scripts/check-css.sh) | CI verification ensuring scoped, layered, and inlined example copies never drift from `base.css` or `bauhaus.js` |
| [`examples/werkstatt/`](examples/werkstatt/) | Flagship interactive demo (**Werkstatt**) + 3-up directions picker in [`examples/werkstatt/directions/`](examples/werkstatt/directions/) |

<details>
<summary><strong>Editing base.css &amp; running CSS sync checks</strong></summary>

<br />

`base.scoped.css` and `base.layered.css` are generated from `skills/bauhaus/base.css`. After modifying `base.css`, regenerate and verify:

```bash
sh scripts/build-scoped.sh
sh scripts/build-layered.sh
sh scripts/check-css.sh
```

</details>

---

## `06 — LICENSE`

MIT — see [`LICENSE`](LICENSE).

<p align="center">
  <img src="assets/footer.svg" alt="BAUHAUS — Form follows function. MIT License." width="100%" />
</p>
