# DESHI — Sustainable Bangladeshi Jute Lifestyle Storefront

> *Woven by hands. Made for life.*

DESHI is a design-led, direct-to-consumer sustainable jute lifestyle e-commerce application built with React, TypeScript, Vite, and Tailwind CSS, featuring full Bangladeshi Taka (`৳`) pricing, division/district shipping zones, Cash on Delivery & SSLCommerz checkout flows, artisan storytelling, and an unlinked internal admin console.

---

## 1. Local Setup

```bash
npm install
npm run dev      # Starts development server on port 3000
npm run build    # Builds production bundle into dist/
npm run lint     # Runs TypeScript type checking (tsc --noEmit)
```

---

## 2. Folder Structure

```text
src/
├── components/          # Reusable UI (Header, Footer, ProductCard, CartDrawer, SearchOverlay, SafeImage, Logo)
├── context/             # StoreContext (Cart, Wishlist, Orders, Language EN/বাং, Toast, User state)
├── data/
│   ├── bangladeshLocations.ts   # All 8 divisions + 64 districts & Dhaka Metro areas
│   ├── products.ts              # All 20 products + 4 categories (single source of truth)
│   └── siteContent.ts           # Hero/editorial photos, artisan collectives, testimonials, FAQs
├── i18n/                # EN / Bangla dictionary for primary navigation & headings
├── pages/               # Route pages (Home, Shop, ProductDetail, Cart, Checkout, TrackOrder, Artisans, etc.)
├── services/            # Data abstraction layer ready to swap for Firebase / SSLCommerz / Courier APIs
│   ├── authService.ts
│   ├── orderService.ts
│   └── productService.ts
├── types/               # TypeScript domain interfaces
└── utils/               # Taka formatter, BD phone validator, SEO meta/JSON-LD hook, analytics hooks
```

---

## 3. Customizing Products & Images

- **Product catalog**: Edit `src/data/products.ts` (`CATEGORIES` and `INITIAL_PRODUCTS`). Every product supports `price`, optional `compareAtPrice` (automatically shows strikethrough & `-X%` badge), `details`, `artisanNote`, `images` (3 angles), and `stock`.
- **Site & Artisan photography**: Edit `src/data/siteContent.ts`. All images render via `SafeImage` with lazy loading and an automatic warm-sand DESHI fallback if any remote asset fails.
- **Note on local demo storage**: Catalog edits, reviews, cart, wishlist, and orders persist in `localStorage` (`deshi_*_v1` keys). Clear browser `localStorage` if you reset `INITIAL_PRODUCTS`.

---

## 4. Production Integration Roadmap

The service layer is intentionally isolated so you can swap `localStorage` for live infrastructure without rewriting UI components:

1. **Firebase (Firestore, Auth & Storage)**:
   - Replace `readProductsFromStorage` / `writeProductsToStorage` in `src/services/productService.ts` with Firestore `products` queries.
   - Replace `readOrders` / `writeOrders` in `src/services/orderService.ts` with Firestore `orders`.
   - Swap `src/services/authService.ts` for Firebase Phone OTP (`+880`), Email, or Google Sign-In, and guard `/admin` using Firebase Auth custom claims (`admin: true`).
2. **SSLCommerz Payment Gateway (Bangladesh)**:
   - Add a backend Express endpoint (`/api/sslcommerz/init` and `/api/sslcommerz/ipn`) to sign transactions using `SSLCOMMERZ_STORE_ID` and `SSLCOMMERZ_STORE_PASSWD` in server environment variables and verify payment status before marking `paymentStatus: 'Paid'`.
3. **Courier Logistics (Pathao, Steadfast, RedX)**:
   - Hook status updates (`Packed` / `Shipped`) in `orderService.updateOrderStatus` to server webhooks that create parcel consignments and store tracking IDs.
4. **SMS & Email Notifications**:
   - Trigger transactional order SMS (SSL Wireless / BulkSMS BD) and invoices (Resend / SendGrid) upon order placement.
5. **Stronger SSR SEO**:
   - Current routes use client-side `<title>`, OpenGraph meta tags, and Schema.org JSON-LD via `src/utils/seo.ts` (`HashRouter` for universal static preview compatibility). For full crawlable server-side HTML per product page, migrate routes to Next.js App Router or add static pre-rendering with clean history URLs.

---

## 5. Unlinked Routes (Testing Notes)

- **`#/admin`**: Internal inventory & order management console (`noindex`, passcode: `deshi2025`). Not linked in any public navigation or footer.
- **`#/corporate`**: Standalone gifting & custom commission landing page (`noindex`). Completely unlinked from the public storefront.
