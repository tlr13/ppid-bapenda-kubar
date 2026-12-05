# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** PPID Bapenda Kutai Barat
**Generated:** 2026-11-28 04:36:36
**Category:** Government/Public Service
**Design Dials:** Variance 5/10 (Balanced / Modern) | Motion 3/10 (Subtle) | Density 5/10 (Standard)

---

## Global Rules (Brand Override: Pemkab Kutai Barat — Tanaa Purai Ngeriman)

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary (Brand Deep Emerald) | `#0B5A32` | `--brand-800` |
| Primary Hover / Dark | `#052614` / `#083B21` | `--brand-950` / `--brand-900` |
| Primary Accent Emerald | `#0F7642` | `--brand-700` |
| Official Kutai Gold CTA / Accent | `#BD8612` / `#DEA82A` | `--gold-600` / `--gold-500` |
| Background (Alabaster) | `#F5F7F6` | `--surface-page` |
| Foreground (WCAG AAA Contrast) | `#0E1F17` | `--ink-900` |
| Card | `#FFFFFF` | `--surface-card` |
| Muted / Subtle | `#EBF1EE` / `#F1F5F3` | `--surface-muted` / `--surface-subtle` |
| Muted Foreground (>= 4.5:1) | `#435A4E` / `#5C7266` | `--ink-600` / `--ink-500` |
| Border | `#D5E1DA` / `#B0C4B9` | `--border-light` / `--border-strong` |
| Destructive | `#B42318` | `--danger-700` |
| Focus Ring (WCAG 2.2) | `#DEA82A` (3px) | `--gold-500` |

**Color Notes:** Official Kabupaten Kutai Barat Emerald Green & Warm Kutai Gold palette with WCAG AA/AAA text contrast, plus built-in High-Contrast, Dark/Negative, Grayscale, and Readable-Font accessibility modes in `src/app/globals.css`.

### Typography

- **Heading Font:** `Plus Jakarta Sans` (`next/font/google`, `--font-jakarta`, `text-wrap: balance`)
- **Body Font:** `Inter` (`next/font/google`, `--font-inter`, `text-wrap: pretty`, `tabular-nums` for KPIs/tables)
- **Accessibility Readable Mode:** `Verdana` / expanded line-height (`1.75`) via Accessibility Widget (`data-a11y-font="readable"`)

### Spacing Variables

*Density: 5/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs (Vanilla CSS — `src/app/globals.css`)

### Buttons

```css
/* Primary Button (Brand Emerald Gradient) */
.btn-primary {
  background: linear-gradient(135deg, var(--brand-800) 0%, var(--brand-700) 100%);
  color: #ffffff;
  padding: 0.6875rem 1.25rem;
  min-height: 44px;
  border-radius: var(--radius-md);
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
  cursor: pointer;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(11, 90, 50, 0.24);
}

/* Official Kutai Gold CTA */
.btn-gold {
  background: linear-gradient(135deg, var(--gold-600) 0%, var(--gold-500) 100%);
  color: #1c1404;
  min-height: 44px;
  border-radius: var(--radius-md);
  font-weight: 700;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: var(--surface-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.card-interactive:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--brand-300);
  transform: translateY(-3px);
}
```

### Inputs

```css
.form-control {
  min-height: 44px;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  font-size: 0.9375rem;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.form-control:focus {
  border-color: var(--brand-700);
  outline: none;
  box-shadow: 0 0 0 3px rgba(15, 118, 66, 0.18);
}
```

### Modals

```css
.modal-backdrop {
  background: rgba(5, 38, 20, 0.62);
  backdrop-filter: blur(6px);
}

.modal-panel {
  background: var(--surface-card);
  border-radius: var(--radius-xl);
  padding: 1.75rem;
  box-shadow: var(--shadow-xl);
}
```

---

## Style Guidelines

**Style:** Accessible & Ethical

**Keywords:** Accessible, inclusive interface, high contrast, large text (16px+), keyboard navigation, screen reader friendly, accessibility standards aware, focus state, semantic

**Best For:** Government, healthcare, education, inclusive products, large audience, legal compliance, public

**Key Effects:** Clear focus rings (3-4px), ARIA labels, skip links, responsive design, reduced motion, 44x44px touch targets

### Page Pattern

**Pattern Name:** Minimal Single Column

- **Conversion Strategy:** Single CTA focus. Large typography. Lots of whitespace. No nav clutter. Mobile-first.
- **CTA Placement:** Center, large CTA button
- **Section Order:** Hero headline > Short description > Benefit bullets (3 max) > CTA > Footer

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

```js
gsap.from(el, { opacity: 0, y: 12, duration: 0.35, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' } });
```

**Framework notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Keep the y offset small (8-16px) so it reads as a fade, not a slide
- ❌ Don't reveal below-the-fold content needed for SEO/crawlers as invisible-by-default without a no-JS fallback
- ⚡ toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ Ornate design
- ❌ Low contrast
- ❌ Motion effects
- ❌ AI purple/pink gradients

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist (Terverifikasi)

- [x] No emojis used as icons (use SVG Lucide icons instead)
- [x] All icons from consistent icon set (`lucide-react`)
- [x] `cursor-pointer` on all clickable elements
- [x] Hover states with smooth transitions (`150–300ms`)
- [x] Light mode: text contrast `4.5:1` minimum (WCAG AA/AAA)
- [x] Focus states visible for keyboard navigation (`3px` Kutai Gold `:focus-visible`)
- [x] `prefers-reduced-motion` respected
- [x] Responsive: `375px`, `768px`, `1024px`, `1360px` / `1440px`
- [x] No content hidden behind fixed navbars (`scroll-padding-top: calc(var(--header-height) + 22px)`)
- [x] No horizontal scroll on mobile (`scrollWidth === innerWidth === 375` verified)
