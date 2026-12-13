# Bauhaus Modular Geometric Tiles & SVG Primitives

Every Bauhaus composition is built from **6 atomic geometric SVG primitives** on a `viewBox="0 0 100 100"` square module. Placed inside `<button class="bh-tile" data-rot="0">` inside `.bh-mosaic`, `bauhaus.js` makes every tile mechanically rotate `90°` on click and choreographs full-grid permutations with `[data-bh-permute]`.

## The 6 Atomic Tile Archetypes

Use CSS custom properties (`var(--red)`, `var(--blue)`, `var(--yellow)`, `var(--ink)`, `var(--surface)`) inside inline SVGs so every tile adapts automatically to light/dark modes and direction overrides!

### 1. Quarter-Circle Arc (`quarter`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--surface)"/>
  <path d="M 0 0 A 100 100 0 0 1 100 100 L 0 100 Z" fill="var(--red)"/>
</svg>
```

### 2. Twin Semicircle / Arch (`semicircle`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--yellow)"/>
  <path d="M 0 100 A 50 50 0 0 1 100 100 Z" fill="var(--ink)"/>
</svg>
```

### 3. Concentric Target (`target`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--blue)"/>
  <circle cx="50" cy="50" r="36" fill="var(--surface)"/>
  <circle cx="50" cy="50" r="18" fill="var(--red)"/>
</svg>
```

### 4. Right Diagonal Triangle (`triangle`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--surface)"/>
  <polygon points="0,0 100,100 0,100" fill="var(--yellow)"/>
  <circle cx="72" cy="28" r="14" fill="var(--ink)"/>
</svg>
```

### 5. Architectural Louver Stripes (`stripes`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--surface)"/>
  <rect x="0" y="0" width="100" height="14" fill="var(--ink)"/>
  <rect x="0" y="28" width="100" height="14" fill="var(--ink)"/>
  <rect x="0" y="56" width="100" height="14" fill="var(--ink)"/>
  <rect x="0" y="84" width="100" height="16" fill="var(--red)"/>
</svg>
```

### 6. Dual Opposite Quarter-Arcs (`hourglass`)
```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <rect width="100" height="100" fill="var(--ink)"/>
  <path d="M 0 0 L 50 0 A 50 50 0 0 1 0 50 Z" fill="var(--yellow)"/>
  <path d="M 100 100 L 50 100 A 50 50 0 0 1 100 50 Z" fill="var(--blue)"/>
</svg>
```

## Composition Balance Rules

1. **Rhythm over noise:** In a 4×4 (16-tile) mosaic, keep ~4–5 tiles grounded in neutral `--surface` or `--ink` so the red, blue, and yellow planes sing without visual clutter.
2. **Continuous arcs:** Orient adjacent quarter-circle tiles (`data-rot="0"`, `"90"`, `"180"`, `"270"`) so they form larger semicircles or S-curves at rest — clicking any tile breaks and reforms the macro geometry!
3. **Accessible buttons:** Every `.bh-tile` is a real `<button type="button" class="bh-tile" aria-label="Rotate geometric tile 90 degrees">` so keyboard users can rotate tiles with `Enter` or `Space`.
