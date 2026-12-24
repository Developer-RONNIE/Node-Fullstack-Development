# 05 — Project Introduction: Media Search App (React Part 2: Redux Toolkit)

- **Summary:** Architecture and setup guide for the Media Search Application — integrating Unsplash, Pexels, and Tenor APIs with Redux Toolkit, React Router DOM, `localStorage`, and React Toastify.

---

## 1. Features of the Media Search App
- **Unified Search Bar:** Search any keyword (controlled input with two-way data binding) and dispatch `setQuery` to Redux.
- **Multi-Source Tabs:** Switch seamlessly between **Photos** (Unsplash), **Videos** (Pexels), and **GIFs** (Tenor).
- **API Normalization:** Converts different API response structures into one clean card format (`{ id, type, title, thumbnail, src, url }`).
- **Saved Collection (`localStorage`):** Save favorite media items, prevent duplicates, remove individual items, or clear the entire collection — persisted across browser reloads.
- **Client-Side Routing & Feedback:** Separate **Search (`/`)** and **Collection (`/collection`)** pages via `react-router-dom`, plus toast notifications via `react-toastify`.

---

## 2. Packages & Environment Setup
Install the required packages in a Vite React project:
```bash
npm install @reduxjs/toolkit react-redux react-router-dom axios react-toastify
```

Create a `.env` file in your project root (outside `src/`):
```env
VITE_UNSPLASH_KEY=your_unsplash_access_key
VITE_PEXELS_KEY=your_pexels_api_key
VITE_TENOR_KEY=your_tenor_api_key
```
*(In Vite, environment variables must start with `VITE_` to be accessible via `import.meta.env.VITE_*`.)*
