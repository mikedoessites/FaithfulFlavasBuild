# Faithful Flavas — Theme Setup Guide

Built by Roerick Studio. Follow this checklist to go from files to live site.

---

## Prerequisites
- Node.js 18+ installed
- Shopify CLI installed: `npm install -g @shopify/cli @shopify/theme`
- Collaborator access to the `faithfulflavas.myshopify.com` store (NOT the main login)

---

## Step 1 — Install Shopify CLI

```bash
npm install -g @shopify/cli @shopify/theme
shopify version  # confirm it's installed
```

---

## Step 2 — Navigate to the theme folder

```bash
cd FaithfulFlavasBuild/faithful-flavas-theme
```

---

## Step 3 — Authenticate and push as a NEW unpublished theme

```bash
shopify theme push --unpublished --store faithfulflavas.myshopify.com
```

This uploads the theme without publishing it. The live store keeps running on the current theme.

---

## Step 4 — Preview the theme

In Shopify Admin → Online Store → Themes, find "Faithful Flavas" in the unpublished themes list.  
Click **Preview** to see a live preview without affecting any customers.

---

## Step 5 — Configure content in Theme Editor

Open the theme editor (customize button on the preview). Fill in:

### Hero section
- Upload the Owners.webp or a food photo as the hero background image

### Featured Product
- Select the "All Purpose Seasoning" product from the product picker

### Our Story
- Upload `Owners.webp` as the primary image
- Upload `All Purpose Seasoning.webp` as the secondary image

### Shop Categories (5 cards)
- No-Salt Seasonings → upload `All Purpose Seasoning.webp`
- DFW Meal Prep → upload `Meal Prep.webp`
- Apparel → upload `"Got Flava" lounge dress.webp`
- Books → upload `31 day Wisdom Journal - Hard Copy.webp`
- Book an Experience → upload `The Pizza & Pumps Experience.webp`

### No-Salt Difference
- Upload a seasoning bottle photo as the visual

### DFW Callout
- Upload `Meal Prep.webp` or `Full Get Well Kit (DFW only).webp`

### Testimonials
- Replace all [PLACEHOLDER] entries with real customer reviews

### Footer
- Add Instagram, Facebook, TikTok URLs
- These also populate in the header footer section

---

## Step 6 — Assign templates

Shopify will auto-apply `collection.json` to collection pages and `product.json` to product pages.  
For the Contact page: In Admin → Online Store → Pages → Contact → select **page.contact** template.

---

## Step 7 — Test before publishing

- [ ] Place a test order through the full checkout flow
- [ ] Check on mobile (iOS and Android)
- [ ] Verify all navigation links work
- [ ] Confirm DFW collections show the local-only banner
- [ ] Check that all installed apps render (reviews, email pop-ups, etc.)
- [ ] Check accessibility: keyboard navigation, screen reader, color contrast

---

## Step 8 — Publish

In Shopify Admin → Online Store → Themes → click **Publish** on the Faithful Flavas theme.  
The old theme is automatically saved and can be restored in one click if needed.

---

## Rollback

The old theme remains intact in the unpublished themes list. To revert:  
Admin → Online Store → Themes → find the old theme → Publish.

---

## Product images

The product images in `FaithfulFlavasBuild/` should be uploaded directly to each product  
in Shopify Admin → Products. The theme renders them automatically via `product.featured_image`.

Available images:
- `All Purpose Seasoning.webp`
- `Sweet Mama Pie.webp`
- `Wholly Smoke.webp`
- `Green Juice.webp`
- `Meal Prep.webp`
- `Root Revival.webp`
- `8 mini Sweet Mama Pies.webp`
- `Full Get Well Kit (DFW only).webp`
- `Mini Get Well Kit (DFW only).webp`
- `"Eat it up" lounge dress.webp` / lounge tee
- `"Got Flava" lounge dress.webp`
- `627 Prayer & Pilates Event.webp`
- `The Pizza & Pumps Experience.webp`
- `31 day Wisdom Journal - Hard Copy.webp`
- `Meal Prep E-book.webp`
- `31 day Wisdom Journal - E BOOK.webp`
- `Owners.webp` — use in hero, Our Story, about pages

---

*Roerick Studio · michael@roerickstudio.com · roerickstudio.com*
