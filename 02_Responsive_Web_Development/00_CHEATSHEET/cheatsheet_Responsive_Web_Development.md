# Module 02 — Responsive Web Development Cheatsheet

---

## 1. Key Terminologies

### Core Concepts
- **Responsive Web Design:** Designing websites so layout, typography, and media automatically adapt to any screen size or orientation.
- **Landscape vs. Portrait:** **Landscape** has width > height (laptops, monitors, TVs); **Portrait** has height > width (smartphones).
- **UI (User Interface):** The visual layer users see and interact with (buttons, navbars, cards, typography).
- **UX (User Experience):** How intuitive, smooth, and effective it is for users to complete their goals on the site.
- **Mobile-First Design:** Designing for mobile viewports first and progressively scaling up for tablets and desktops.
- **DPR (Device Pixel Ratio):** Ratio between physical hardware pixels and CSS pixels (e.g., high-DPI/Retina screens map multiple physical pixels per CSS pixel).
- **Toggle Device Toolbar:** DevTools button (`Ctrl+Shift+M`) to preview and test layouts on specific phone/tablet dimensions.

### CSS Units
- **`px` (Pixels):** Fixed unit; does not scale automatically with parent or viewport size.
- **`%` (Percentage):** Relative to the **parent element's** dimensions.
- **`vw` / `vh` (Viewport Width / Height):** `1vw` = 1% of screen width; `1vh` = 1% of screen height.
- **`vmax` / `vmin`:** Picks whichever viewport dimension (`vw` or `vh`) is **larger** (`vmax`) or **smaller** (`vmin`).
- **`em`:** Relative to the **parent element's** `font-size` (e.g., `2em` inside a `20px` parent = `40px`).
- **`rem` (Root em):** Relative to the **root `<html>`** `font-size` (browser default `16px`, so `1rem = 16px`).
- **`ch` / `lh`:** `ch` = character width (based on `"0"`); `lh` = 1 line-height of the element.

### Layout Systems & Breakpoints
- **Flexbox (`display: flex`):** 1D layout system aligning children along a **Main Axis** (`justify-content`) and **Cross Axis** (`align-items`).
- **`flex-direction`:** `row` (default), `row-reverse`, `column`, `column-reverse` — swaps the Main and Cross axes when set to `column`.
- **`flex-wrap` & `flex-shrink`:** `flex-wrap: wrap` moves overflowing items to the next row; `flex-shrink: 0` stops items from shrinking below their set width.
- **CSS Grid (`display: grid`):** 2D layout system controlling **rows and columns simultaneously**.
- **`fr` (Fraction Unit):** Divides available grid space proportionally (`1fr 2fr`).
- **`grid-auto-flow`:** Controls auto-placement (`row`, `column`, or `dense` to fill gaps like Tetris).
- **Media Query (`@media`):** CSS rule that applies styles conditionally based on viewport width (`max-width`, `min-width`), `orientation`, or resolution.
- **CSS Variables (`:root`):** Custom properties (`--green: #24cfa6;`) reused via `var(--green)`.
- **Tailwind Breakpoints (Mobile-First):** Unprefixed = all/mobile, `sm:` ≥ `640px`, `md:` ≥ `768px`, `lg:` ≥ `1024px`, `xl:` ≥ `1280px`.

---

## 2. Important Code Snippets

### CSS Units Quick Reference
```css
.child   { width: 50%; }          /* 50% of parent width */
.hero-h1 { font-size: 5vw; }      /* 5% of viewport width */
.em-text { font-size: 2em; }      /* 2x parent font-size */
.rem-txt { font-size: 1.5rem; }   /* 1.5x root (16px) = 24px */
```

### Flexbox (1D) & Grid (2D)
```css
/* Flexbox: Navbar / Component */
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

/* Flexbox: Responsive Card Wrapping */
.cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
}

/* CSS Grid: 2D Page Layout */
.grid-layout {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 12px;
}
```

### Media Queries & Responsive Navbar Pattern
```css
/* Tablet & below */
@media (max-width: 800px) {
  .section1 {
    flex-direction: column-reverse;
  }
}

/* Mobile: Swap links for hamburger icon */
@media (max-width: 600px) {
  .nav-links { display: none; }
  .menu-icon { display: block; }
}

/* Range query */
@media (max-width: 600px) and (min-width: 500px) {
  .box { border-radius: 50%; }
}
```

### Tailwind CSS Mobile-First Responsiveness
```html
<h1 class="text-xl sm:text-3xl md:text-5xl lg:text-7xl whitespace-nowrap">
  Responsive Heading
</h1>
```

---

## 3. Interview Questions & Answers

1. **Q: Why does responsive web design matter for SEO and UX?**
   - **A:** Most users browse on mobile; non-responsive sites force zooming/horizontal scrolling, hurting **UX** and **user retention**, which directly lowers **SEO** rankings.

2. **Q: What is the difference between `px`, `%`, `vw`/`vh`, `em`, and `rem`?**
   - **A:** `px` is fixed; `%` is relative to the **parent**; `vw`/`vh` are relative to the **viewport**; `em` scales with the **parent's `font-size`**; `rem` scales with the **root `<html>` `font-size`** (default `16px`).

3. **Q: What is the difference between `vmin` and `vmax`?**
   - **A:** `vmin` uses the smaller of `vw` or `vh`, while `vmax` uses the larger of `vw` or `vh` — useful to prevent elements from becoming too tiny or oversized when orientation changes.

4. **Q: When should you choose Flexbox vs. CSS Grid?**
   - **A:** Use **Flexbox** for 1D components (navbars, button groups, card internals); use **CSS Grid** for 2D page-level layouts or dashboards where both rows and columns must align together.

5. **Q: What happens to `justify-content` and `align-items` when `flex-direction: column` is set?**
   - **A:** The Main Axis becomes **vertical** and the Cross Axis becomes **horizontal**, so `justify-content` controls vertical alignment and `align-items` controls horizontal alignment.

6. **Q: How do `flex-wrap: wrap` and `flex-shrink: 0` differ?**
   - **A:** `flex-wrap: wrap` moves overflowing items onto new lines, whereas `flex-shrink: 0` prevents flex items from compressing below their specified width.

7. **Q: What is the difference between `max-width` and `min-width` in `@media` queries?**
   - **A:** `max-width: 600px` targets viewports **600px or smaller** (desktop-first); `min-width: 640px` targets viewports **640px or larger** (mobile-first).

8. **Q: How does Tailwind CSS handle responsive breakpoints?**
   - **A:** Tailwind is **mobile-first**: unprefixed utilities apply to all screens starting from mobile, and prefixes (`sm:` 640px, `md:` 768px, `lg:` 1024px, `xl:` 1280px) override styles at larger widths.

9. **Q: How can you create a gradient/image-filled text effect in CSS?**
   - **A:** Apply `background` (image or gradient), set `background-clip: text` (`-webkit-background-clip: text`), and set `color: transparent`.
