# Oído

[![UI and i18n smoke](https://github.com/dokarpov/oido-site/actions/workflows/ui-smoke.yml/badge.svg)](https://github.com/dokarpov/oido-site/actions/workflows/ui-smoke.yml)

**A browser-first service-commerce layer for independent hospitality and service businesses.** Oído turns menus and service lists into mobile customer experiences: QR storefronts, ordering, optional tips, feedback and merchant reporting. Merchants keep their existing POS.

## How it works

1. **Capture.** The merchant uploads a menu or service list; Oído detects the items and flags uncertain prices for review.
2. **Publish.** The offer becomes a multilingual storefront available by QR code and link.
3. **Serve.** Guests browse without installing an app, place orders, add extras, split the bill, leave a tip and send feedback.
4. **Learn.** The merchant sees orders, top items, service times and feedback in one dashboard.

## Onboarding and pricing

No one-time setup fee. Monthly subscription tiers: Solo €39, Venue €79 and Commerce €129, before VAT. Step-by-step integration documentation targets standard onboarding in under one hour; timing is to be measured in merchant pilots. Production payments and bookings are not assumed available.

## Public site

- **For businesses:** https://dokarpov.github.io/oido-site/
- **For investors and partners:** https://dokarpov.github.io/oido-site/investors/

The business form sends submissions through FormSubmit.co to diego@sinthetic.io with a copy to dokarpov@gmail.com. The investor form opens a prepared email to Diego with Daria in CC. Cloudflare Pages/Workers functions handle edge locale detection and runtime translation.

The site is available in English, Spanish and Catalan, with automatic locale selection and a compact language menu. Layouts are checked at 320, 375, 390, 430, 768 and 1440 px.

## Team

Daria Karpova, CPO: product strategy, merchant onboarding, AI-assisted products and international launches.
Diego Arredondo García, CEO & CTO: company direction, engineering and payments architecture.

## Repository layout

```text
index.html             Business landing page
investors/index.html   Investor and partner overview
.nojekyll              Bypasses Jekyll processing for static hosting
README.md              Project notes
```

## Preview and publishing

Open `index.html` locally in a browser to preview the business page, and `investors/index.html` for the investor version. GitHub Pages publishes the `main` branch from `/(root)`, normally within a few minutes of a commit. No build step or package manager is required.

To publish a change, update the relevant HTML file on `main`, then check the GitHub Actions **pages build and deployment** workflow and the public URL.

## Contacts

Business and investor conversations: **diego@sinthetic.io**.

© 2026 Oído. All rights reserved.
