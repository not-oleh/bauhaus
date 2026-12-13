# Tailwind & shadcn/ui Integration (Bauhaus)

Load this reference when building in Mode B (`@scope (.bh)`) or Mode C (`@layer`) inside a Tailwind CSS v3/v4 or shadcn/ui project.

## Tailwind v4 (`@theme` tokens)

Place right after `@import "tailwindcss";` and `@import "./bauhaus.css";` (Mode C) or `@import "./bauhaus.css" layer(components);` (Mode B):

```css
@theme inline {
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-surface-2: var(--surface-2);
  --color-ink: var(--ink);
  --color-ink-2: var(--ink-2);
  --color-ink-muted: var(--ink-muted);
  --color-red: var(--red);
  --color-blue: var(--blue);
  --color-yellow: var(--yellow);

  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --font-mono: var(--font-mono);

  --radius-none: 0px;
  --radius-sm: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-full: 9999px;
}
```

## Tailwind v3 (`tailwind.config.ts`)

```ts
export default {
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        "bh-red": "var(--red)",
        "bh-blue": "var(--blue)",
        "bh-yellow": "var(--yellow)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        DEFAULT: "0px",
        sm: "0px",
        md: "0px",
        lg: "0px",
        full: "9999px",
      },
      boxShadow: {
        none: "none",
      },
    },
  },
};
```

## shadcn/ui Mode C (`globals.css` semantic remap)

```css
:root {
  --background: var(--canvas);
  --foreground: var(--ink);
  --card: var(--surface);
  --card-foreground: var(--ink);
  --popover: var(--surface);
  --popover-foreground: var(--ink);
  --primary: var(--ink);
  --primary-foreground: var(--ink-inv);
  --secondary: var(--yellow);
  --secondary-foreground: var(--yellow-ink);
  --muted: var(--surface-2);
  --muted-foreground: var(--ink-muted);
  --accent: var(--blue);
  --accent-foreground: var(--blue-ink);
  --destructive: var(--red);
  --destructive-foreground: var(--red-ink);
  --border: var(--ink);
  --input: var(--ink);
  --ring: var(--focus);
  --radius: 0rem;
}
```

## Next.js Fonts (`app/layout.tsx`)

```tsx
import { Jost, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";

const jost = Jost({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--font-display" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
```

## Restyling Checklist

- **Zero shadows:** remove every `shadow-*` utility across buttons, cards, popovers, and inputs.
- **Shared-wall layouts:** replace card grids with `grid gap-[2px] bg-[var(--ink)] border-2 border-[var(--ink)]` and `bg-[var(--surface)]` children.
- **Shape contrast:** keep `rounded-none` on cards, tables, modals, and inputs; use `rounded-full` intentionally on primary pill buttons, toggles, avatars, and status dots.
