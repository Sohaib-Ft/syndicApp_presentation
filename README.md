# SyndicApp — Live Startup Oral Presentation

An interactive, single-page presentation website built with React 18, Vite, Tailwind CSS 3, Framer Motion, GSAP ScrollTrigger, and Lenis. It works both as a scrollable SaaS showcase and as a keyboard-driven **Presenter Mode** for live class presentations.

---

## 1. Quick Start

### Install dependencies
```bash
npm install
```

### Run locally
```bash
npm run dev
```

### Production build
```bash
npm run build
npm run preview
```

---

## 2. Deploy to Vercel

This project is ready for zero-config deployment on Vercel:
1. Push this repository to GitHub (`origin` is already configured).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

---

## 3. Presenter Mode Shortcuts

Click **Start presenting** (or press **`P`** anywhere on the page) to switch between scrollable mode and full-screen slides:

| Key | Action |
| --- | --- |
| `P` | Toggle Presenter Mode on/off |
| `ArrowRight` / `ArrowDown` / `Space` | Next slide |
| `ArrowLeft` / `ArrowUp` | Previous slide |
| `N` | Show / hide bottom Speaker Notes panel |
| `F` | Toggle fullscreen |
| `Esc` | Exit Presenter Mode |

---

## 4. How to Customize

### Change the brand name
Open `src/config.js` and edit `BRAND_NAME`:
```js
export const BRAND_NAME = 'SyndicApp'; // Change to 'SyndicPro' or any name
```
Every section, navbar, browser preview, and document title reads this single constant.

### Edit slide texts
All presentation copy lives in `src/data/content.js`. Edit strings directly without touching any React component.

### Edit speaker notes
All 10 slide scripts (60–90 words of simple English each) live in `src/data/notes.js`.

### Replace prototype screenshots
Drop your real PNG screenshots inside `public/assets/screens/` with these exact filenames:
- `public/assets/screens/login.png`
- `public/assets/screens/dashboard.png`
- `public/assets/screens/payments.png`
- `public/assets/screens/complaints.png`

Until you add them, clean UI fallback previews are rendered automatically.

---

## 5. Everything I Still Need to Provide (Before Final Presentation)

Check off each item before presenting in class:

- [ ] **Real app screenshots**: Save `login.png`, `dashboard.png`, `payments.png`, and `complaints.png` in `public/assets/screens/`.
- [ ] **Live demo URL**: Replace `[INSERT DEMO LINK]` and `[INSERT-APP-URL]` in `src/config.js`.
- [ ] **Contact info**: Replace `[INSERT EMAIL]` and `[INSERT LINK]` in `src/config.js`.
- [ ] **Direct competitor names**: Replace `[INSERT REAL NAMES]` in `src/data/content.js` (`competitors` section) and verify the `"To verify"` cells in the comparison table.
- [ ] **SWOT sources**: Replace `[INSERT SOURCE]` in `src/data/content.js` (`swot` → `opportunities`) with real Moroccan sources (e.g., Law 18-00 / 106-12 on co-ownership, digital payment reports).
- [ ] **Final brand name check**: Confirm whether `BRAND_NAME` in `src/config.js` should be `"SyndicApp"` or `"SyndicPro"` to match your live app login screen.
