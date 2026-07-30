# Clensta — D2C Skincare Prototype

A production-quality frontend prototype of a premium D2C skincare & hygiene
e-commerce site, built for a live product management project at IIM Udaipur.

## Stack
- Vite + React 18
- React Router v6 (client-side routing across all 14 pages)
- Plain CSS with a design-token system (`src/index.css`) — no UI framework
- In-memory cart & wishlist via React Context (no backend, no persistence)

## Run locally
```bash
npm install
npm run dev
```
Then open the printed local URL (usually `http://localhost:5173`).

To build for production:
```bash
npm run build
npm run preview
```

## Project structure
```
src/
  assets/            (reserved — all imagery is loaded from placehold.co at runtime)
  components/        Navbar, Footer, ProductCard, CategoryCard, ReviewCard,
                      DoseChip (signature UI element), StarRating, Newsletter,
                      Icons, ScrollToTop
  context/           CartContext, WishlistContext, ToastContext (in-memory only)
  data/              products.js — placeholder product/category/review catalogue
  pages/             Home, Shop, ProductDetails, AISkinAnalyzer,
                      UVProtectionAssistant, LoyaltyRewards, SmartRefillReminder,
                      Wishlist, Cart, Checkout, Login, About, Contact, FAQ, NotFound
  App.jsx            Route table
  main.jsx           Provider tree + router bootstrap
  index.css          Design tokens + all component/page styles
```

## Design system
- **Palette**: forest green `#1F3A2E`, guava `#E2536B`, ivory paper `#F2F0E8`,
  ink `#14231D`, sage mist `#DCE4DC`, dose gold `#C99A3E`.
- **Type**: Fraunces (display), Inter (body), IBM Plex Mono (data/dose labels).
- **Signature element**: the "dose chip" — a lab-label pill that shows an
  active ingredient and its exact percentage. It appears on the hero, product
  cards, product detail pages and the AI tools, reinforcing Clensta's
  "titrated, not guessed" positioning.

## Notes for the MBA/PM use case
- All checkout, login and payment flows are **UI only** — nothing is sent to
  a server, no payment gateway is wired up, and no order is actually placed.
- Cart and wishlist state live in memory (React Context) and reset on refresh.
- The AI Skin Analyzer, UV Protection Assistant, Loyalty Rewards and Smart
  Refill Reminder tools are simulated with local state/timers — they are
  frontend demonstrations of the intended product experience, not real
  ML/weather/loyalty integrations.
- Product imagery is generated on the fly via placehold.co so the project
  runs with zero local binary assets and no broken image links.
