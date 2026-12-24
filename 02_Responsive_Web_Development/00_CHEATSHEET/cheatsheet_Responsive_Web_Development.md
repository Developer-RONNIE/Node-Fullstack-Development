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

1. **[Easy | Common] Why does responsive web design matter for SEO and UX?**
   - **A:** Most users browse on mobile; non-responsive sites force zooming or horizontal scrolling, hurting **UX** and **user retention**, which directly lowers **SEO** rankings.

2. **[Easy | Common] What is the purpose of `<meta name="viewport" content="width=device-width, initial-scale=1.0">`?**
   - **A:** It instructs mobile browsers to match the page width to the device's screen width and set the initial zoom level to 100%, rather than rendering a zoomed-out desktop page.

3. **[Easy | Common] What is the difference between `px`, `%`, `vw`/`vh`, `em`, and `rem`?**
   - **A:** `px` is fixed; `%` is relative to the **parent**; `vw`/`vh` are relative to 1% of the **viewport**; `em` scales with the **parent's `font-size`**; `rem` scales with the **root `<html>` `font-size`** (default `16px`).

4. **[Medium | Rare] What is the difference between `vmin` and `vmax`?**
   - **A:** `vmin` uses 1% of the smaller viewport dimension (`vw` or `vh`), while `vmax` uses 1% of the larger dimension — useful to keep elements proportional across portrait and landscape orientations.

5. **[Easy | Common] When should you choose Flexbox vs. CSS Grid?**
   - **A:** Use **Flexbox** for 1D components (navbars, button groups, card internals); use **CSS Grid** for 2D page-level layouts or dashboards where both rows and columns must align together.

6. **[Medium | Common] What happens to `justify-content` and `align-items` when `flex-direction: column` is set?**
   - **A:** The Main Axis becomes **vertical** and the Cross Axis becomes **horizontal**, so `justify-content` controls vertical alignment and `align-items` controls horizontal alignment.

7. **[Medium | Common] How do `flex-wrap: wrap` and `flex-shrink: 0` differ?**
   - **A:** `flex-wrap: wrap` moves overflowing items onto new lines, whereas `flex-shrink: 0` prevents flex items from compressing below their specified width.

8. **[Medium | Common] What does `fr` mean in CSS Grid (`grid-template-columns: 1fr 2fr`)?**
   - **A:** `fr` stands for **fractional unit** — it distributes remaining available space inside the grid container proportionally (here, column 2 gets twice the free space of column 1).

9. **[Medium | Common] How can you build a responsive grid in CSS without media queries?**
   - **A:** Use `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));`, which automatically wraps columns onto new rows whenever items shrink below `240px`.

10. **[Easy | Common] What is the difference between `max-width` and `min-width` in `@media` queries?**
    - **A:** `max-width: 600px` targets viewports **600px or smaller** (desktop-first); `min-width: 640px` targets viewports **640px or larger** (mobile-first).

11. **[Medium | Common] What is the difference between Mobile-First and Desktop-First design?**
    - **A:** Mobile-First styles small screens by default and layers enhancements upward with `min-width` queries (better for performance and progressive enhancement); Desktop-First starts wide and scales down with `max-width`.

12. **[Easy | Common] How does Tailwind CSS handle responsive breakpoints?**
    - **A:** Tailwind is **mobile-first**: unprefixed utilities apply to all screens starting from mobile, and prefixes (`sm:` 640px, `md:` 768px, `lg:` 1024px, `xl:` 1280px) override styles at larger widths.

13. **[Medium | Rare] How do you make images responsive without distorting their aspect ratio?**
    - **A:** Set `max-width: 100%; height: auto;` for natural scaling, or use `width: 100%; height: 100%; object-fit: cover;` inside fixed-aspect containers.

14. **[Difficult | Rare] What is the difference between `clamp()`, `min()`, and `max()` in responsive CSS?**
    - **A:** `clamp(minVal, preferred, maxVal)` locks a fluid value (like `clamp(1.2rem, 3vw, 2.5rem)`) between a minimum and maximum bound, enabling fluid typography without multiple media queries.

15. **[Medium | Rare] How can you create a gradient/image-filled text effect in CSS?**
    - **A:** Apply `background` (image or gradient), set `background-clip: text` (`-webkit-background-clip: text`), and set `color: transparent`.

16. **[Easy | Common] What is the difference between `width: 100%` and `width: 100vw`?**
    - **A:** `100%` is relative to the **parent** container's width, whereas `100vw` is relative to the **entire browser viewport** (and can cause horizontal overflow if a vertical scrollbar is present).

17. **[Medium | Common] Why should you avoid fixed `px` widths on layout containers?**
    - **A:** Fixed pixel widths (like `width: 900px`) do not shrink on smaller screens and cause horizontal scrolling; prefer `width: 100%; max-width: 900px;`.

18. **[Medium | Common] What is the difference between `align-items` and `align-content` in Flexbox?**
    - **A:** `align-items` aligns items within a **single** flex line, whereas `align-content` distributes space **between multiple wrapped lines** (only has effect when `flex-wrap: wrap` is active).

19. **[Medium | Rare] What does `flex: 1` shorthand expand to?**
    - **A:** `flex: 1` sets `flex-grow: 1`, `flex-shrink: 1`, and `flex-basis: 0%`, allowing flex items to grow and share available space equally.

20. **[Medium | Common] What is the difference between `auto-fit` and `auto-fill` in CSS Grid?**
    - **A:** Both create as many tracks as fit inside `repeat(..., minmax(...))`, but `auto-fit` collapses empty tracks so existing items stretch to fill the row, while `auto-fill` preserves empty tracks.

21. **[Easy | Common] What is the difference between `gap` in Flexbox/Grid and `margin`?**
    - **A:** `gap` adds spacing **only between** items without adding extra outer space on the edges, avoiding uneven margins at the start/end of rows.

22. **[Medium | Rare] What does `aspect-ratio: 16 / 9` do in modern responsive CSS?**
    - **A:** It maintains a consistent width-to-height ratio automatically as an element scales, preventing layout shifts while images or videos load.

23. **[Medium | Common] How do you hide an element only on mobile screens using Tailwind CSS?**
    - **A:** Use `hidden md:block` — since Tailwind is mobile-first, `hidden` applies on small screens and `md:block` displays it starting at `768px`.

24. **[Difficult | Rare] What are CSS Container Queries (`@container`), and how do they differ from Media Queries?**
    - **A:** Media queries (`@media`) respond to the **viewport** size, whereas Container Queries (`@container`) let a component adapt its styles based on its **parent container's** size.

25. **[Medium | Common] Why is `overflow-x: hidden` sometimes used carefully during responsive debugging?**
    - **A:** It hides accidental horizontal scrollbars, though best practice is to fix the root cause (e.g., oversized fixed-width elements or `100vw` issues) rather than masking overflow.

26. **[Easy | Common] What is the default root `font-size` in most browsers, and what does `1.5rem` equal?**
    - **A:** The default `<html>` font-size is `16px`, so `1.5rem` equals `24px` (`1.5 * 16`).
