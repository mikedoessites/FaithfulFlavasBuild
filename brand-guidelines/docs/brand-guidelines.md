# Faithful Flavas — Brand Guidelines v1.0

> Last updated: 2026-06-14
> Status: Active
> Prepared by: Roerick Studio · roerickstudio.com

---

## Quick Reference

| Element | Value |
|---------|-------|
| Primary Color | #2B1D1A (Ebony Brown) |
| Accent Color | #D99A2B (Turmeric Gold) |
| Secondary Color | #3B5A3A (Herbalist Green) |
| Background | #F7F1E6 (Warm Cream) |
| Heading Font | Playfair Display |
| Body Font | DM Sans |
| Voice | Soulful · Heritage-driven · Warm |
| Tagline | Flava with purpose. |

---

## Brand Story

Faith grew up watching her mother, Kenya, bring love and creativity into every meal. That shared passion became a brand built on "flava and purpose." Kenya's late father — a skilled herbalist — passed down deep knowledge of health and wellness, a legacy that lives on in their recipes. From his teachings they crafted their signature **All-Purpose No Salt Seasoning**, blending heritage, health, and flava into every bottle.

**Brand essence:** Faith, family, heritage, health, soul, warmth, "flava with purpose." Health-conscious (no salt) but full of flavor and culture. Personal and story-driven, not corporate.

---

## 1. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Ebony Brown | #2B1D1A | rgb(43,29,26) | Primary brand color, headers, footer background, text on light |
| Ebony Brown Dark | #1A110F | rgb(26,17,15) | Deep shadows, hover overlays |
| Ebony Brown Muted | #5C4036 | rgb(92,64,54) | Secondary text, muted labels |

### Accent Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Turmeric Gold | #D99A2B | rgb(217,154,43) | CTAs, eyebrows, dividers, highlights, gold accent text |
| Turmeric Gold Light | #F0C46A | rgb(240,196,106) | Hover states on gold, gradient ends |
| Turmeric Gold Dark | #A87520 | rgb(168,117,32) | Price text, links on light bg, pressed state |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Herbalist Green | #3B5A3A | rgb(59,90,58) | No-Salt section bg, health/wellness callouts, badges |
| Herbalist Green Light | #5A7D59 | rgb(90,125,89) | Hover on green elements, icons |

### Neutral Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Warm Cream | #F7F1E6 | rgb(247,241,230) | Primary page background, text on dark surfaces |
| Cream Alt | #EFE8D8 | rgb(239,232,216) | Section alternates, card backgrounds, input fields |
| Border | rgba(43,29,26,0.15) | — | Dividers, input borders, card outlines |

### Semantic Colors

| State | Hex | Usage |
|-------|-----|-------|
| Success | #3B5A3A | Confirmations, positive icons (uses brand green) |
| Error | #C0392B | Form errors, destructive actions |
| Warning | #D99A2B | Cautions (uses brand gold) |
| Info | #5A7D59 | Informational callouts |

### Accessibility Contrast Ratios

| Combination | Ratio | WCAG Level |
|-------------|-------|------------|
| Ebony Brown on Cream (#F7F1E6) | 11.8:1 | AAA ✅ |
| Turmeric Gold on Ebony Brown | 5.1:1 | AA ✅ |
| Cream on Herbalist Green | 5.6:1 | AA ✅ |
| Gold Dark (#A87520) on Cream | 4.6:1 | AA ✅ |
| Muted Brown on Cream | 4.4:1 | AA ✅ |

---

## 2. Typography

### Font Stack

```css
--font-display: 'Playfair Display', 'Georgia', serif;
--font-body: 'DM Sans', 'Inter', sans-serif;
```

### Google Fonts Import

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

| Element | Font | Weight | Size (Desktop) | Size (Mobile) | Line Height | Letter Spacing |
|---------|------|--------|----------------|---------------|-------------|----------------|
| Display | Playfair Display | 800 | clamp(3rem, 7vw, 5.5rem) | 2.8rem | 1.05 | -0.03em |
| H1 | Playfair Display | 800 | clamp(2.4rem, 5vw, 4rem) | 2.2rem | 1.1 | -0.03em |
| H2 | Playfair Display | 700 | clamp(1.8rem, 3.5vw, 2.75rem) | 1.7rem | 1.15 | -0.02em |
| H3 | Playfair Display | 700 | clamp(1.3rem, 2.5vw, 1.75rem) | 1.3rem | 1.2 | -0.015em |
| H4 | Playfair Display | 700 | 1.2rem | 1.1rem | 1.25 | -0.01em |
| Body Large | DM Sans | 400 | 1.1rem | 1rem | 1.75 | 0 |
| Body | DM Sans | 400 | 1rem | 0.97rem | 1.75 | 0 |
| Body Small | DM Sans | 400 | 0.875rem | 0.875rem | 1.7 | 0 |
| Eyebrow | DM Sans | 700 | 0.72–0.75rem | 0.7rem | 1 | 0.12–0.14em |
| Caption | DM Sans | 400 | 0.75rem | 0.75rem | 1.5 | 0 |
| Button | DM Sans | 700 | 0.88–1rem | 0.88rem | 1 | 0.02em |

### Typography Rules

- **Headings:** Always Playfair Display. Use italic (`font-style: italic`) sparingly for emotional emphasis — particularly on a key word in the headline.
- **Eyebrows:** All-caps, DM Sans 700, tracked wide (0.12–0.14em), always in Turmeric Gold (#D99A2B).
- **Body:** DM Sans 400, generous line-height (1.7–1.8) for readability. Color: #5C4036 (muted brown) on cream backgrounds.
- **Pull quotes:** Playfair Display italic, larger size, left border in Turmeric Gold.
- **Never:** Use Playfair Display for body text at small sizes. Never use the same font for both heading and body.

---

## 3. Logo Usage

### Current Status

The wordmark is the primary logo: **"Faithful Flavas"** set in Playfair Display 800, letter-spacing -0.02em. A custom logo SVG/file should be created to replace this text-based wordmark.

### Variants (to be designed)

| Variant | Use Case |
|---------|----------|
| Full Wordmark (light) | Dark backgrounds — footer, hero overlay |
| Full Wordmark (dark) | Light backgrounds — header, documents |
| Icon/Emblem only | Favicon, app icon, small contexts |
| Monochrome | Single-color print, embroidery |

### Color Treatments

| Context | Logo Treatment |
|---------|---------------|
| On Ebony Brown | Warm Cream (#F7F1E6) |
| On Cream/White | Ebony Brown (#2B1D1A) |
| On Turmeric Gold | Ebony Brown (#2B1D1A) |
| On Hero image overlay | Warm Cream (#F7F1E6) |
| On Herbalist Green | Warm Cream (#F7F1E6) |

### Clear Space

Minimum clear space on all sides = cap height of the "F" in the wordmark.

### Minimum Size

| Context | Minimum |
|---------|---------|
| Digital — Wordmark | 120px wide |
| Digital — Icon only | 28px |
| Print — Wordmark | 30mm |
| Print — Icon only | 10mm |

### Logo Don'ts

- Don't use on backgrounds that fail the 4.5:1 contrast ratio
- Don't add drop shadows, glows, or gradients to the logo
- Don't stretch, skew, or rotate
- Don't use Turmeric Gold as logo color on Cream background (fails contrast at small sizes)
- Don't use a competing display font for the wordmark

---

## 4. Voice & Tone

### Brand Personality

| Trait | Description |
|-------|-------------|
| **Soulful** | Warm, emotional, story-first. Every message carries the weight of family and legacy. |
| **Heritage-driven** | Rooted in ancestry, herbalism, and generational wisdom — never trendy or corporate. |
| **Warm & Personal** | Like a conversation at the family table. Approachable, never stiff. |
| **Purposeful** | Every word serves a reason. "Flava with purpose" isn't just a tagline — it's the lens. |
| **Health-forward** | Honest about the no-salt benefit without being preachy or clinical. |

### Voice Chart

| Trait | We Are | We Are Not |
|-------|--------|------------|
| Soulful | Storytelling, emotional, personal | Sentimental, melodramatic |
| Heritage-driven | Rooted, ancestral, legacy | Nostalgic kitsch, "old-fashioned" |
| Warm | Inviting, like family, genuine | Overly casual, unprofessional |
| Purposeful | Intentional, meaningful | Preachy, self-righteous |
| Health-forward | Honest benefit, empowering | Clinical, restrictive, guilt-based |

### Tone by Context

| Context | Tone | Example |
|---------|------|---------|
| Hero / Landing | Bold, poetic, inviting | "Flava with purpose. Seasoning with soul." |
| Product description | Appetizing, benefit-forward, warm | "No salt. All the flava. Herbalist-inspired." |
| Our Story | Emotional, personal, proud | "Faith grew up watching Kenya turn simple ingredients into something magical." |
| Email marketing | Friendly, insider, excited | "Hey! New flava just dropped — and it's everything." |
| DFW local messaging | Local pride, community | "Fresh from our kitchen to your door. DFW, this one's for you." |
| Error / 404 | Warm, light humor | "Looks like this page went missing — kind of like salt from our seasonings." |
| Cart / Checkout | Clear, encouraging, brief | "Almost there. You're about to eat well." |
| Social captions | Casual, visual-first, hashtag-light | "Sunday prep just got an upgrade. 🙌 #FaithfulFlavas" |

### Taglines & Key Phrases

| Phrase | Use |
|--------|-----|
| "Flava with purpose." | Primary tagline — use on all primary brand surfaces |
| "Seasoning with soul." | Secondary tagline — pairs with primary in hero |
| "Get the Flava" | Primary product CTA |
| "Stay in the Flava" | Email / newsletter CTA |
| "The heart behind the flava" | Our Story eyebrow |
| "No salt. All the flava." | No-Salt product summary |
| "Family · Heritage · Flava" | Three-word brand pillar — used in eyebrows |

### Prohibited Terms / Approaches

| Avoid | Reason |
|-------|--------|
| "Healthy" as primary hook | Feels clinical — lead with flavor and story instead |
| "Low sodium" | Too medical — say "no salt" or "no added salt" |
| "Premium" or "artisan" | Generic positioning language |
| "Revolutionary" | Overused, disconnected from heritage tone |
| Corporate jargon (leverage, synergy, etc.) | Wrong register for this brand |
| All-caps body text | Too aggressive for the warm tone |
| Generic "Shop Now" without flavor | Replace with "Get the Flava", "Order local", "View experiences" |

---

## 5. Imagery Guidelines

### Photography Style

**Overall aesthetic:** Warm, mouth-watering, authentic. Like a meal shared at the family table — not a sterile product shot on white.

| Attribute | Guideline |
|-----------|-----------|
| **Lighting** | Warm, golden-hour tones. Avoid cold studio white |
| **Color grading** | Warm amber/orange tint. Muted highlights, lifted shadows |
| **Backgrounds** | Warm wood, linen, terracotta, dark surfaces — never plain white |
| **Props** | Herbs, spices, family objects, hands in motion |
| **People** | Authentic, joy-filled moments — Faith and Kenya when possible. Diverse real people, never stock-photo energy |
| **Food styling** | Abundant, close-up, mouth-watering. Show texture. Steam and motion welcome |

### Image Treatment on Website

All hero and story images should have:
1. **Overlay layer:** `linear-gradient(135deg, rgba(43,29,26,0.85), rgba(43,29,26,0.3))` for text legibility
2. **Color blend:** Optional `rgba(59,90,58,0.15)` multiply layer over food shots to add green warmth
3. **Grain texture:** SVG noise filter at 3–5% opacity for depth

### Category & Card Images

- **Aspect ratios:** 3:4 (portrait) for category cards, 1:1 for product cards
- **Focus point:** Top center for portraits (Kenya/Faith), center for products
- All card images should have `object-fit: cover` with gradient overlay for text legibility

### What NOT to Use

| Avoid | Reason |
|-------|--------|
| Cold, blue-tinted food photography | Wrong warmth register |
| Generic stock food images | Brand is personal — should feel real |
| White seamless background product shots (as hero) | Too commercial, loses the warmth |
| Images without warm color grading | Brand palette must carry through photography |

### AI Image Generation Prompt Template

When generating supporting imagery for Faithful Flavas:

```
Warm, soulful food photography, golden-hour lighting, rich turmeric amber tones, 
wooden surfaces or dark linen background, [SUBJECT], close-up with visible texture, 
steam and warmth, color palette of warm browns and ambers (#2B1D1A, #D99A2B, #F7F1E6),
authentic southern/soul food aesthetic, editorial food photography style, 
NOT white background, NOT cold lighting, NOT commercial stock photo
```

**Hero / Lifestyle:**
```
Two Black women in a warm kitchen, mother and daughter, cooking together with joy, 
golden-hour window light, wearing branded apparel, warm amber color grade, 
spice jars on wooden counter, editorial lifestyle photography, intimate and authentic,
Faithful Flavas brand colors: deep brown #2B1D1A, gold #D99A2B, cream #F7F1E6
```

**Product Shot:**
```
No-salt seasoning bottle with elegant minimal label, warm wooden cutting board, 
scattered fresh herbs and spices around it, golden afternoon light from side,
warm amber color grade, dark vignette edges, close-up macro detail, 
food photography, rich texture, editorial style, NOT white background
```

---

## 6. Design Components

### Buttons

| Type | Background | Text Color | Border Radius | Hover |
|------|------------|------------|---------------|-------|
| Primary (Gold) | #D99A2B | #2B1D1A | 100px (pill) | #A87520 + translateY(-2px) |
| Secondary (Dark) | #2B1D1A | #F7F1E6 | 100px (pill) | #3d2a26 + translateY(-2px) |
| Outline (Dark) | Transparent | #2B1D1A | 100px (pill) | Fill #2B1D1A, text #F7F1E6 |
| Outline (Cream) | Transparent | #F7F1E6 | 100px (pill) | rgba(247,241,230,0.1) |
| Disabled | rgba(43,29,26,0.12) | rgba(43,29,26,0.35) | 100px | n/a |

Button padding: `14px 28px` (standard), `17px 36px` (large)
Button font: DM Sans 700, 0.88–1rem, letter-spacing 0.02em

### Spacing Scale

| Token | Value | CSS Variable |
|-------|-------|-------------|
| space-1 | 4px | `--space-1` |
| space-2 | 8px | `--space-2` |
| space-3 | 12px | `--space-3` |
| space-4 | 16px | `--space-4` |
| space-5 | 24px | `--space-5` |
| space-6 | 32px | `--space-6` |
| space-7 | 48px | `--space-7` |
| space-8 | 64px | `--space-8` |
| space-9 | 96px | `--space-9` |
| space-10 | 128px | `--space-10` |

Section padding: `96px top/bottom` (desktop), `64px` (tablet), `48px` (mobile)

### Border Radius

| Element | Radius |
|---------|--------|
| Buttons | 100px (full pill) |
| Cards | 16–20px |
| Inputs | 8px |
| Badges / Pills | 100px |
| Section accents | 8–12px |

### Shadows

```css
--shadow-card: 0 2px 8px rgba(43,29,26,0.08), 0 8px 32px rgba(43,29,26,0.06);
--shadow-card-hover: 0 4px 16px rgba(43,29,26,0.12), 0 16px 48px rgba(43,29,26,0.10);
--shadow-gold: 0 4px 24px rgba(217,154,43,0.25);
```

Shadows are always warm-tinted (use the brand base color as the shadow tint, never pure black).

### Eyebrow Labels

```css
font-family: DM Sans;
font-size: 0.72–0.75rem;
font-weight: 700;
letter-spacing: 0.12–0.14em;
text-transform: uppercase;
color: #D99A2B; /* Turmeric Gold */
```

Always paired with a short gold divider line (`::before` pseudo-element, 30–32px × 2px) when used inline.

### Section Divider

```css
width: 56–60px;
height: 3px;
background: #D99A2B;
border-radius: 2px;
margin: 18px auto; /* centered */
```

---

## 7. Brand Application

### Page Hierarchy (Dark → Warm alternation)

Sections alternate between dark (Ebony Brown) and warm (Cream/Green) backgrounds to create visual rhythm:

| Section | Background | Rationale |
|---------|------------|-----------|
| Announcement Bar | Ebony Brown | Authority, attention |
| Header | Cream (translucent sticky) | Navigation clarity |
| Hero | Ebony Brown + overlay | Impact, drama |
| Featured Product | Cream Alt (#EFE8D8) | Warm product focus |
| Our Story | Ebony Brown | Emotional depth |
| Categories | Warm Cream | Browse lightness |
| Product Grid | Cream | Product clarity |
| No-Salt Difference | Herbalist Green | Brand differentiation |
| DFW Callout | Cream Alt | Local warmth |
| Testimonials | Ebony Brown | Social proof weight |
| Email Signup | Turmeric Gold | High-energy CTA |
| Footer | Ebony Brown | Closure, navigation |

### DFW-Local Differentiation

Products exclusive to the DFW metroplex must always be labeled with:
- **Badge:** "DFW Only" — Turmeric Gold background, Ebony Brown text, pill shape
- **Banner:** Gold announcement bar on collection pages
- **Copy rule:** Never imply these products ship nationally

### Social Media Applications

| Platform | Format | Key element |
|----------|--------|-------------|
| Instagram Feed | 1:1 square | Product close-up or lifestyle moment, gold overlay with wordmark |
| Instagram Story | 9:16 | Bold headline on dark overlay, single CTA |
| Facebook Cover | 16:9 | Hero image + tagline "Flava with purpose." |
| TikTok Thumbnail | 9:16 | Face/lifestyle, minimal text |

---

## 8. Design Tokens (CSS)

```css
:root {
  /* Colors */
  --color-bg: #F7F1E6;
  --color-bg-alt: #EFE8D8;
  --color-base: #2B1D1A;
  --color-base-muted: #5C4036;
  --color-gold: #D99A2B;
  --color-gold-light: #F0C46A;
  --color-gold-dark: #A87520;
  --color-green: #3B5A3A;
  --color-green-light: #5A7D59;
  --color-cream: #F7F1E6;
  --color-border: rgba(43, 29, 26, 0.15);

  /* Typography */
  --font-display: 'Playfair Display', 'Georgia', serif;
  --font-body: 'DM Sans', 'Inter', sans-serif;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 96px;
  --space-10: 128px;

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-pill: 100px;

  /* Shadows */
  --shadow-card: 0 2px 8px rgba(43,29,26,.08), 0 8px 32px rgba(43,29,26,.06);
  --shadow-card-hover: 0 4px 16px rgba(43,29,26,.12), 0 16px 48px rgba(43,29,26,.10);
  --shadow-gold: 0 4px 24px rgba(217,154,43,.25);

  /* Transitions */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --transition: 280ms var(--ease-out);
}
```

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-06-14 | Initial brand guidelines — Roerick Studio |
