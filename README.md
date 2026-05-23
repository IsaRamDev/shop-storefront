# 🛍️ HAVEN — Ecommerce Storefront

A fully functional ecommerce storefront built with React, featuring real product data, a working shopping cart, product filtering, and a polished editorial UI.

**[Live Demo →](https://your-vercel-url.vercel.app)** &nbsp;|&nbsp; **[Portfolio →](https://isaramdev.com)**

---

## Features

- **Real product catalog** from Fake Store API (20 products, 4 categories)
- **Category filtering** with pill tabs + keyword search + 5 sort options
- **Product detail modal** — image, description, rating, quantity picker
- **Fully functional cart** — add/remove/update quantities, running total
- **Free shipping progress bar** — dynamic threshold at $75
- **Loading skeletons** — smooth perceived performance on initial load
- **Accessible** — keyboard navigation, ARIA roles, Escape to close modals
- **Responsive** — mobile-first layout, works on any screen size

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 | Hooks, Context API, concurrent rendering |
| Build | Vite | Fast dev server, optimized output |
| Styling | Tailwind CSS v3 | Utility-first, consistent design tokens |
| Data | Fake Store API | Free, no auth, realistic product data |
| State | React Context + useReducer | Lightweight — no Redux needed at this scale |

---

## Architecture Decisions

### Global cart state with Context + useReducer
The cart is managed with `React.createContext` + `useReducer` rather than a library like Zustand or Redux. At this scale it's the right tool: pure React, zero dependencies, easy to test. The reducer handles `ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QTY`, and `CLEAR` with immutable updates. Derived values (item count, subtotal) are memoized with `useMemo` to avoid recalculation on unrelated renders.

### Client-side filtering vs. server-side
The Fake Store API doesn't support filtering or sorting parameters beyond category. All filter/sort logic lives in `useProducts.js` as derived computation from the full product list (20 items). This is the right tradeoff here — fetching 20 items once is faster than making a round-trip per filter change.

### Scroll lock on modal/drawer open
Both `ProductModal` and `CartDrawer` set `document.body.style.overflow = 'hidden'` on mount and restore it on unmount. This prevents the background from scrolling while an overlay is open, which is the correct UX pattern for modal dialogs.

### Semantic overlays with ARIA
Modals use `role="dialog"` and `aria-modal="true"`. Backdrops use `aria-hidden="true"`. All interactive elements have `aria-label` where the visible text alone isn't sufficient. Close buttons respond to `Escape` via `document.addEventListener` (cleaned up on unmount).

---

## Getting Started

```bash
npm install
npm run dev
```

Opens on `http://localhost:5173`.

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Sticky nav with search + cart button
│   ├── Hero.jsx          # Editorial hero banner
│   ├── FilterBar.jsx     # Category pills + sort dropdown
│   ├── ProductGrid.jsx   # Responsive grid, loading + empty states
│   ├── ProductCard.jsx   # Card with hover quick-add
│   ├── ProductModal.jsx  # Full product detail overlay
│   ├── CartDrawer.jsx    # Slide-in cart with line items + summary
│   └── StarRating.jsx    # SVG star rating component
├── context/
│   └── CartContext.jsx   # Cart state (Context + useReducer)
├── hooks/
│   └── useProducts.js    # Fetch + filter/sort logic
├── utils/
│   └── formatters.js     # Price + category formatters
├── App.jsx               # Root layout + state wiring
├── main.jsx              # Entry point
└── index.css             # Tailwind base + utilities
```

---

## Potential Next Steps

- [ ] Add `localStorage` persistence for cart across sessions
- [ ] Individual product pages with React Router
- [ ] Wishlist / favorites feature
- [ ] Checkout form with form validation
- [ ] Unit tests with Vitest + Testing Library

---

## License

MIT
