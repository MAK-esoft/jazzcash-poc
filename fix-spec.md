# JazzCash Clone — THEME FIX Spec (Patch, Not Rebuild)

> **For:** Claude Code (Fable 5 / Opus 4.8)
> **Mode:** **PATCH the existing project in place.** Do **NOT** re-scaffold, do **NOT** recreate components from scratch, do **NOT** run `create vite`. Edit existing files only.
> **Why this file exists:** The previous spec specified the wrong brand colour (purple). JazzCash's real brand is **RED + WHITE** (Jazz parent-brand red), with **yellow/gold** accents from the logo mark and a **near-black** for text/dark sections. This patch replaces the palette everywhere and fixes the specific landing-page issues that make it not feel like JazzCash.

---

## 0. Correct brand palette (this is the whole point)

Replace the entire `brand`/`accent` colour system. JazzCash is **red-primary, white surfaces, black text**, with a warm yellow accent used sparingly (logo, highlights).

```js
// tailwind.config.js  →  theme.extend.colors  (REPLACE the old brand/accent blocks)
colors: {
  brand: {
    DEFAULT: '#E11B22',   // JazzCash red (primary) — buttons, links, active states
    600:     '#C81319',   // hover/darker red
    700:     '#A50F14',   // pressed
    50:      '#FDECEC',   // red tint background / chips
  },
  gold: {
    DEFAULT: '#F5A623',   // logo yellow-gold accent (use sparingly)
    soft:    '#FEF3E0',
  },
  ink:     '#141414',     // headings / near-black
  charcoal:'#2A2A2A',     // dark sections background (footer, stats band)
  muted:   '#6B7280',     // secondary text
  surface: '#FFFFFF',     // primary surface = WHITE (not purple tint)
  soft:    '#F6F7F9',     // light grey section background
  line:    '#ECECEC',
},
```

Update shadows/gradients that referenced purple:

```js
boxShadow: {
  card: '0 4px 24px rgba(0,0,0,0.06)',
  cta:  '0 8px 24px rgba(225,27,34,0.28)',   // red-tinted CTA shadow
},
```

**Global find-and-replace across the whole `src/` tree** (do this first, then fix per-file):
- Any hardcoded purple hex (`#8A1E9E`, `#7A1FA2`, `#6A1B8C`, `#6D2E9E`, `#3F0E54`, `#F7F2FA`) → map to the new tokens:
  - purple primary → `brand.DEFAULT`
  - deep purple `#3F0E54` (dark sections) → `charcoal` (`#2A2A2A`)
  - purple tint `#F7F2FA` → `soft` (`#F6F7F9`) or `white`
- Tailwind utility classes: `*-purple-*`, `bg-brand` (if it resolved to purple), `from-brand-900`, `via-brand`, `text-brand` → re-point to the new red `brand` scale. Search for `purple`, `violet`, `fuchsia`, `#7A`, `#8A`, `#3F0E` and eliminate all of them.

> After this step, **zero purple/violet should remain anywhere.** Grep to confirm: `grep -rniE "purple|violet|fuchsia|#8a1e|#7a1f|#6a1b|#3f0e|#6d2e|#f7f2fa" src/` must return nothing.

---

## 1. Logo / wordmark fix (`components/common/Logo.tsx`)

The wordmark must read as JazzCash:
- **"Jazz"** in `ink` (near-black), **"Cash"** in `brand` red — Poppins ExtraBold, tight tracking, slight italic/slant on "Cash" to echo the real logo's motion.
- Mark to the left: a **red rounded circle** (`bg-brand`) containing a white lowercase **"j"** or a small dot-cluster; optionally a tiny gold dot accent. Keep it original (no downloaded JazzCash SVG).
- On dark backgrounds (footer/hero) provide a white-text variant via a `variant="light"` prop: "Jazz" white, "Cash" gold or white.

---

## 2. Navbar fix (`components/common/Navbar.tsx`)

- Background: **white**, text `ink`. Active/hover nav item underline or text in `brand` red.
- The **Login** button: solid **`brand` red**, white text, `rounded-full`, `shadow-cta`. Hover → `brand-600`.
- Dropdown carets and the search icon in `ink`/`muted`; hover red.
- Sticky, `shadow-card` on scroll. Remove any purple border/tint.

---

## 3. Hero fix (`components/landing/Hero.tsx`) — highest-impact

This is what makes it "feel like JazzCash." Current hero is wrong (purple gradient). Change to:

- **Background:** clean **white** (or very light `soft`) — JazzCash's hero is bright, not a dark purple gradient. Use red as an *accent*, not the whole background. Optionally a subtle red dot-pattern or a red angled shape/blob on the right behind the phone mock (use `brand` at low opacity, or a gold-to-red soft radial).
- **Eyebrow:** small `brand` red uppercase label.
- **Headline:** `ink`, huge Poppins bold — e.g. **"Pay Anyone, Anytime"**. Keep one keyword in `brand` red for emphasis (e.g. "Anytime" red).
- **Subline:** `muted`.
- **CTAs:** primary **Download App** = solid `brand` red, white text, `rounded-full`, `shadow-cta`; secondary **Go to Dashboard** = white bg + `brand` red border + red text → routes `/dashboard`.
- **Phone mock:** the in-phone wallet screen header uses `brand` red; action tiles use red/gold icons on white. No purple.
- Trust row + app-store badge placeholders below CTAs, muted.

---

## 4. Pillars grid fix (`components/landing/PillarsGrid.tsx`)

- Section on **white** or `soft` background.
- Each pillar card: white, `rounded-2xl`, `shadow-card`, hover lift.
- Icon chip: `bg-brand-50` (light red tint) with a `brand` red lucide icon. The `tag` line in `brand` red uppercase, small. Card title `ink`. Arrow in `brand` red.
- Keep the existing 6 pillars/data — only recolour.

---

## 5. Remaining landing sections — recolour only

- **WhyChoose:** icons in `brand` red; keep layout. If it used purple backgrounds, switch to white/`soft`.
- **RemittanceHighlights:** "Learn More" links in `brand` red; placeholder image blocks tinted `brand-50` or `gold.soft` instead of purple.
- **StatsBand:** background **`charcoal`** (`#2A2A2A`) or `brand` red — pick `brand` red for max JazzCash feel — white numbers, gold accent underline. Count-up stats: **1,500,000+** Businesses, **300,000+** Agents. CTA button white with red text on the red band (or gold).
- **DownloadCTA:** red or charcoal band, white text, white/gold CTA.

---

## 6. Footer fix (`components/common/Footer.tsx`)

- Background: **`charcoal`** (`#2A2A2A`) or near-black — JazzCash footer is dark, **not purple**.
- Column headings white/muted; links `muted` → hover white.
- Logo: `variant="light"`.
- Social icons muted → hover `brand` red.
- Keep the "© JazzCash Clone — demo project. Not affiliated with JazzCash." line.

---

## 7. Dashboard fix (`routes/Dashboard.tsx` + `components/dashboard/*`)

Recolour to red brand; keep all structure/data.

- **Sidebar:** background **`charcoal`/near-black** (dark neutral, not purple). Active nav item highlighted with a `brand` red left-border + red icon/text; inactive muted-white. Logo `variant="light"`.
- **BalanceCard:** gradient **red** (`from-brand-700 to-brand`) — NOT purple. White text, gold or white mini-buttons.
- **StatCards:** white cards, `shadow-card`. Up-delta pill = green (`#16A34A`), down-delta = `brand` red. Sparklines use `brand` red stroke.
- **SpendingChart (recharts):** series colours = `brand` red (primary) + `gold` (secondary) + neutral grey; category donut palette = shades of red/gold/grey (no purple defaults). Set `stroke`/`fill` explicitly so recharts doesn't fall back to its default blues/purples.
- **QuickActions:** action tiles white with `brand`-red (or gold) icons on `brand-50` chips.
- **TransactionsTable:** debit amounts `brand` red, credit amounts green. Status badges: Completed green, Pending `gold`, Failed `brand` red. Filter chips: active chip `bg-brand text-white`, inactive `bg-soft`.
- **PromoCard:** red or gold promo card, white/ink text, CTA in contrasting colour.
- **TopBar:** account-level chip `bg-brand-50 text-brand`; notification dot `brand` red.

---

## 8. Global CSS / fonts sanity (`index.css`)

- Confirm Poppins (display) + Inter (body) are imported and applied (`font-display` on headings, `font-sans` on body). If the previous build shipped default system fonts, that also hurts the "feel" — fix it.
- Set `body { @apply bg-white text-ink font-sans; }`.
- Selection colour: `::selection { background: #FDECEC; color:#141414; }`.

---

## 9. Do-NOT list

- Do NOT re-run the scaffolder or regenerate `package.json`/router — they exist.
- Do NOT rename routes; `/` and `/dashboard` stay.
- Do NOT introduce a real backend/auth.
- Do NOT reintroduce any purple/violet anywhere.
- Do NOT download JazzCash's real logo SVGs or marketing images; keep original wordmark + placeholders, just recoloured.

---

## 10. Acceptance criteria (verify after patching)

1. `npm run dev` runs with **zero console errors**; no visual regressions in layout.
2. `grep -rniE "purple|violet|fuchsia|#8a1e|#7a1f|#3f0e|#f7f2fa" src/` → **no matches**.
3. Landing hero is **bright (white) with red accents**, headline in `ink` with a red keyword, primary CTA solid red.
4. Navbar Login button is solid **red**; footer + sidebar are **dark neutral (charcoal)**, not purple.
5. Wordmark reads "**Jazz**"(black) "**Cash**"(red) with a red mark.
6. Dashboard BalanceCard is a **red** gradient; recharts series are red/gold/grey (no default blue/purple); debit=red, credit=green.
7. At a glance the app reads unmistakably as a **JazzCash (red)** product on both routes.

---

### Execution order for the agent
1. Patch `tailwind.config.js` tokens (§0) → global grep-and-replace to kill purple.
2. Fix `Logo`, `Navbar`, `Footer` (shared) — §1, §2, §6.
3. Fix `Hero` (§3) — biggest perceptual win — then `PillarsGrid` (§4) and remaining sections (§5).
4. Fix dashboard components (§7).
5. Run the grep + acceptance checks (§10). Report the grep output as proof no purple remains.
