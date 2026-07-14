# JazzCash Clone — Build Spec

> **For:** Claude Code (Fable 5 / Opus 4.8)
> **Deliverable:** A polished, single-page-feel React app with exactly **two routes** — a JazzCash-style **landing page** and a **placeholder dashboard** with realistic dummy data. No backend.
> **Intent:** It should *feel* like a real JazzCash product: same brand language, layout rhythm, and section structure as jazzcash.com.pk, but built with original assets and freshly-written copy.

---

## 0. Ground rules (read first)

- **No backend, no auth, no API calls.** Everything is static/dummy. State is in-memory (React state), no `localStorage`.
- **Recreate look & feel, not proprietary assets.** Do **not** download, hotlink, or bundle JazzCash's logo SVGs, marketing images, or verbatim marketing sentences from jazzcash.com.pk. Instead:
  - Build a **text/CSS wordmark** ("JazzCash" in the brand purple) or a simple original SVG mark.
  - Use **placeholder images** (solid brand-tint blocks, gradients, or free-to-use illustrations / `https://placehold.co`) where the real site uses photos.
  - Write **your own microcopy** in the same tone (concise, benefit-led). Sample copy is provided below — treat it as fill, rewrite freely.
- **Two routes only:** `/` and `/dashboard`. A "Login" / "Go to Dashboard" button on the landing page navigates to `/dashboard`. No real login screen.
- Match the brand's **bilingual flavour** lightly (occasional Roman-Urdu tagline is on-brand, e.g. "Pay Anyone, Anytime"), but keep the app English-first.

---

## 1. Tech stack

| Concern | Choice |
|---|---|
| Build tool | **Vite** + React 18 + TypeScript |
| Routing | **react-router-dom v6** (`createBrowserRouter`) |
| Styling | **Tailwind CSS** (configure brand tokens below) |
| Icons | **lucide-react** |
| Charts (dashboard) | **recharts** |
| Fonts | Google Fonts: **Poppins** (headings) + **Inter** (body) |
| State | Local React state only |

Project scaffold: `npm create vite@latest jazzcash-clone -- --template react-ts`.

---

## 2. Design system / brand tokens

Configure in `tailwind.config.js` under `theme.extend`. JazzCash's brand is a **deep purple/violet** with a warm **red-magenta** accent. Approximate; tune to taste.

```js
colors: {
  brand: {
    DEFAULT: '#8A1E9E',   // primary purple
    600:     '#7A1FA2',
    700:     '#6A1B8C',
    900:     '#3F0E54',   // deep purple for dark sections
  },
  accent: {
    DEFAULT: '#E4002B',   // JazzCash red accent
    soft:    '#FCE7EC',
  },
  ink:   '#1A1A1A',
  muted: '#6B7280',
  surface: '#F7F2FA',     // light purple-tinted background
  line:  '#ECECEC',
},
fontFamily: {
  display: ['Poppins', 'sans-serif'],
  sans:    ['Inter', 'sans-serif'],
},
borderRadius: { xl: '1rem', '2xl': '1.5rem' },
boxShadow: {
  card: '0 4px 24px rgba(138,30,158,0.08)',
  cta:  '0 8px 24px rgba(138,30,158,0.25)',
},
```

Design principles to follow:
- Generous whitespace, large rounded cards (`rounded-2xl`), soft purple shadows.
- Primary CTA = filled brand purple; secondary = outline. Rounded-full buttons.
- Section max-width `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- Subtle purple gradient hero (`from-brand-900 via-brand to-brand-600`).
- Mobile-first, fully responsive. Sticky navbar with shadow-on-scroll.

---

## 3. File structure

```
src/
  main.tsx
  App.tsx                 # router setup
  index.css               # tailwind + font imports
  routes/
    Landing.tsx
    Dashboard.tsx
  components/
    common/
      Navbar.tsx          # shared top nav (variant: 'landing' | 'app')
      Footer.tsx
      Button.tsx
      Logo.tsx            # CSS/SVG wordmark
    landing/
      Hero.tsx
      PillarsGrid.tsx     # "What you can do with JazzCash"
      WhyChoose.tsx
      RemittanceHighlights.tsx
      StatsBand.tsx
      DownloadCTA.tsx
    dashboard/
      Sidebar.tsx
      TopBar.tsx
      BalanceCard.tsx
      QuickActions.tsx
      StatCards.tsx
      SpendingChart.tsx
      TransactionsTable.tsx
      PromoCard.tsx
  data/
    pillars.ts
    dashboard.ts          # all dummy data lives here
  types.ts
```

---

## 4. Shared components

### 4.1 `Logo.tsx`
Text wordmark: "Jazz" in `ink`, "Cash" in `brand`, Poppins-bold, with a small rounded-square mark to its left (brand-filled, contains a white "J" or a lucide `Wallet` icon). Two sizes via prop.

### 4.2 `Navbar.tsx`
- **`variant="landing"`**: sticky, white bg, subtle shadow on scroll.
  - Left: Logo.
  - Center (desktop): nav items **Personal ▾**, **Business ▾**, **About**, **Careers**. Dropdowns can be simple hover menus listing the pillars/products from §6.2 (no routing — anchor links to sections or `#`).
  - Right: a search icon, and a filled **"Login"** button → navigates to `/dashboard`.
  - Mobile: hamburger → slide-in drawer.
- **`variant="app"`**: slim top bar used inside dashboard (see §7).

### 4.3 `Footer.tsx`
Dark brand-900 background. Columns mirroring the real site's footer groups:
- **Store Money**, **Move Money**, **Grow Money**, **Vibes**, **Borrow Money**, **Spend Money** — each a list of product names (plain `#` links).
- A **Contact** column with helpline numbers (use the dummy set in §8.5).
- Bottom row: wordmark (white), social icons (lucide: `Facebook`, `Twitter`, `Linkedin`, `Instagram`, `Youtube`), and "© JazzCash Clone — demo project. Not affiliated with JazzCash."

---

## 5. Routing (`App.tsx`)

```tsx
const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '*', element: <Navigate to="/" replace /> },
]);
```

---

## 6. Landing page (`/`)

Recreate the real site's section order and rhythm. Each section below → its own component. Add scroll-reveal fade-up animations (CSS or a tiny IntersectionObserver hook).

### 6.1 `Hero`
- Full-width brand gradient background, min-height ~ 88vh on desktop.
- Left column: eyebrow ("Pakistan's Leading Digital Wallet"), huge display headline **"Pay Anyone, Anytime"**, subline "Send, pay, and manage your money — all in one place.", two CTAs: **Download App** (filled white) and **Go to Dashboard** (outline white → `/dashboard`).
- Right column: a mock **phone frame** (CSS) showing a stylised wallet screen (balance + a couple of action tiles). Pure CSS/SVG, no real screenshot.
- Small trust row beneath CTAs: "Regulated by State Bank of Pakistan" + app-store badge placeholders.

### 6.2 `PillarsGrid` — "What you can do with JazzCash"
Section title + a responsive grid of **6 pillar cards** (icon, title, short line, tag). Data in `data/pillars.ts`:

```ts
export const pillars = [
  { key:'store',  title:'Store Money',  tag:'ONE ACCOUNT, MANY WAYS TO STORE',
    icon:'Wallet',  items:['NextGen Account','Digital Account','Freelance Account','Women Account'] },
  { key:'move',   title:'Move Money',   tag:'SEND, PAY & TRANSFER ANYTIME',
    icon:'Send',    items:['Money Transfer','Bill Payments','Mobile Load','Raast'] },
  { key:'grow',   title:'Grow Money',   tag:'SAVE MORE. GROW YOUR MONEY',
    icon:'TrendingUp', items:['Savings Plan','Salaam Investment','Insurance'] },
  { key:'borrow', title:'Borrow Money', tag:'QUICK ACCESS TO YOUR FUNDS',
    icon:'HandCoins', items:['ReadyCash Loan','ReadyLoad'] },
  { key:'spend',  title:'Spend Money',  tag:'UNLOCK PERKS, REWARDS & BENEFITS',
    icon:'ShoppingBag', items:['Marketplace','Buy Now Pay Later'] },
  { key:'vibes',  title:'Vibes',        tag:'SHOP, BOOK, PAY IN ONE PLACE',
    icon:'Sparkles', items:['GiftHub','Reward Hub'] },
];
```
Each card: brand-tinted icon chip, hover lift, arrow. On click → `#` (no route).

### 6.3 `WhyChoose`
Heading "Choose JazzCash — because when it comes to money, trust matters." A 2- or 3-up feature row: **Cards that suit your style** (Virtual · Women · Mastercard · PayPak), **Send or receive from anywhere**, **Fully secure & regulated**. Use icon + short original copy.

### 6.4 `RemittanceHighlights`
A 4-tile row: **International Remittance**, **Money Transfer**, **Bill Payments**, **Government Payments** — each a tile with placeholder image block + "Learn More" `#` link.

### 6.5 `StatsBand`
Dark brand band with 2 big animated count-up stats:
- **1,500,000+** Businesses
- **300,000+** Agents
Plus a "Download Now" CTA and app-store badge placeholders. (Count-up on scroll into view.)

### 6.6 `DownloadCTA`
Final call-to-action strip before footer: phone mock + "Get the app" + badges.

---

## 7. Dashboard (`/dashboard`)

A convincing **placeholder consumer wallet dashboard**. Layout: fixed **left sidebar** + main content with a **top bar**. All numbers dummy (from `data/dashboard.ts`). Fully responsive (sidebar collapses to a bottom nav or drawer on mobile).

### 7.1 `Sidebar`
- Brand-900 background, Logo at top (white).
- Nav items (lucide icons, purely visual — active state on "Dashboard"): **Dashboard**, **Send Money**, **Bill Payments**, **Mobile Load**, **Cards**, **Savings**, **Loans**, **Transactions**, **Settings**.
- Bottom: user avatar + name + "Log out" (→ back to `/`).

### 7.2 `TopBar`
- Left: page title "Dashboard" + subtle greeting "Assalam-o-Alaikum, Muhtashim 👋".
- Right: search field, notification bell (with dot), account-level chip (e.g. **"Level 2 · Verified"**), avatar.

### 7.3 Main grid (desktop: 12-col)

**Row A**
- `BalanceCard` (span 4): large — "Available Balance" **Rs. 84,250.00**, masked toggle (eye icon), account number "0300-XXXXXXX", two mini buttons "Add Money" / "Withdraw". Brand-gradient card.
- `QuickActions` (span 8): grid of 8 action tiles (icon + label): Send Money, Mobile Load, Pay Bills, Scan QR, Request, Cards, Savings, Marketplace.

**Row B — `StatCards`** (4 cards, span 3 each):
- **Money In (this month)** Rs. 142,300 · ▲ 12.4%
- **Money Out (this month)** Rs. 98,650 · ▼ 3.1%
- **Cashback Earned** Rs. 1,240 · ▲ 8.0%
- **Savings Balance** Rs. 25,000 · ▲ 5.5%
Each: label, big value, delta pill (green up / red down), tiny sparkline (recharts `<Line>`), icon.

**Row C**
- `SpendingChart` (span 8): recharts **area/bar chart** "Spending — last 6 months" (Feb–Jul) with values from dummy data. Include a small legend and a category donut/pie beside or below it (Bills, Transfers, Shopping, Mobile, Other).
- `PromoCard` (span 4): brand promo — "Get ReadyCash up to Rs. 50,000 instantly" with CTA `#`.

**Row D — `TransactionsTable`** (full width):
- Card titled "Recent Transactions" with a filter chip row (All / Sent / Received / Bills) — visual only, may filter the dummy array client-side for realism.
- Columns: **Merchant/Party** (avatar/icon + name), **Type**, **Date**, **Status** (badge), **Amount** (red for debit, green for credit, signed).
- 8–10 rows from dummy data (§8.4). Status badges: Completed (green), Pending (amber), Failed (red).

### 7.4 Mobile behaviour
Sidebar → slide-in drawer via hamburger, or a fixed bottom tab bar (Dashboard / Send / QR / Cards / Menu). Stat cards stack; chart scrolls.

---

## 8. Dummy data (`data/dashboard.ts`)

Make it feel Pakistani and JazzCash-authentic. Suggested seed (adjust freely):

### 8.1 User
```ts
export const user = {
  name: 'Muhtashim Ali',
  phone: '0300-1234567',
  level: 'Level 2 · Verified',
  avatarInitials: 'MA',
  balance: 84250.0,
};
```

### 8.2 Stat cards
```ts
export const stats = [
  { key:'in',      label:'Money In',        value:142300, deltaPct:12.4, dir:'up'   },
  { key:'out',     label:'Money Out',       value:98650,  deltaPct:3.1,  dir:'down' },
  { key:'cashback',label:'Cashback Earned', value:1240,   deltaPct:8.0,  dir:'up'   },
  { key:'savings', label:'Savings Balance', value:25000,  deltaPct:5.5,  dir:'up'   },
];
```

### 8.3 Charts
```ts
export const monthlySpend = [
  { month:'Feb', in:118000, out:92000 },
  { month:'Mar', in:126500, out:88400 },
  { month:'Apr', in:134200, out:101300 },
  { month:'May', in:129900, out:95600 },
  { month:'Jun', in:151000, out:110200 },
  { month:'Jul', in:142300, out:98650 },
];

export const spendByCategory = [
  { name:'Bills',     value:34200 },
  { name:'Transfers', value:28900 },
  { name:'Shopping',  value:18450 },
  { name:'Mobile',    value:9800  },
  { name:'Other',     value:7300  },
];
```

### 8.4 Transactions
```ts
export const transactions = [
  { id:'TX-90231', party:'K-Electric Bill',        type:'Bill Payment',   date:'12 Jul 2026', status:'Completed', amount:-4820,  dir:'debit'  },
  { id:'TX-90228', party:'Ayesha Khan',             type:'Money Transfer', date:'12 Jul 2026', status:'Completed', amount:-6000,  dir:'debit'  },
  { id:'TX-90224', party:'Jazz Load — 0301...',     type:'Mobile Load',    date:'11 Jul 2026', status:'Completed', amount:-500,   dir:'debit'  },
  { id:'TX-90219', party:'Salary — ESoftSols',      type:'Received',       date:'10 Jul 2026', status:'Completed', amount:120000, dir:'credit' },
  { id:'TX-90215', party:'Daraz Wallet',            type:'Marketplace',    date:'09 Jul 2026', status:'Completed', amount:-3299,  dir:'debit'  },
  { id:'TX-90211', party:'SNGPL Gas Bill',          type:'Bill Payment',   date:'08 Jul 2026', status:'Pending',   amount:-2140,  dir:'debit'  },
  { id:'TX-90208', party:'Raast — Bilal Ahmed',     type:'Received',       date:'07 Jul 2026', status:'Completed', amount:8500,   dir:'credit' },
  { id:'TX-90204', party:'ReadyCash Repayment',     type:'Loan',           date:'06 Jul 2026', status:'Completed', amount:-5250,  dir:'debit'  },
  { id:'TX-90201', party:'Foodpanda',               type:'Marketplace',    date:'05 Jul 2026', status:'Failed',    amount:-1450,  dir:'debit'  },
  { id:'TX-90198', party:'Savings Plan Top-up',     type:'Savings',        date:'04 Jul 2026', status:'Completed', amount:-10000, dir:'debit'  },
];
```

### 8.5 Contact (footer, demo)
Helpline `111-124-444`, Retailer `1344`, WhatsApp `111-124-444`. Label the footer clearly as a demo.

### 8.6 Formatting
Add a `formatPKR(n: number)` util → `Rs. 84,250` (Intl.NumberFormat `en-PK`, no decimals for whole amounts, `+`/`-` sign for transaction amounts, colour by `dir`).

---

## 9. Non-goals

- No real authentication, OTP, biometric, or MPIN flows (a decorative MPIN keypad on the dashboard is fine but non-functional).
- No form submissions that hit a server.
- No state persistence across reloads.
- No pages beyond `/` and `/dashboard`.

---

## 10. Acceptance criteria

1. `npm install && npm run dev` boots with **zero console errors**.
2. Visiting `/` renders the full landing page (all 6 sections + navbar + footer), fully responsive at 375px, 768px, 1280px.
3. Landing "Login" / "Go to Dashboard" buttons route to `/dashboard`; dashboard "Log out" routes back to `/`.
4. `/dashboard` renders sidebar + top bar + all dashboard widgets with the dummy data; charts render via recharts; transaction amounts are colour-coded and currency-formatted.
5. Brand tokens applied consistently (purple primary, red accent, Poppins/Inter). It reads as a JazzCash-family product at a glance.
6. No JazzCash proprietary logo files / marketing images / verbatim copy are bundled; wordmark and imagery are original/placeholder. Footer carries the "demo project, not affiliated" line.
7. Unknown routes redirect to `/`.

---

## 11. Nice-to-haves (only if time permits)

- Scroll-reveal + count-up animations on landing stats.
- Balance show/hide toggle on `BalanceCard`.
- Client-side filter on the transactions table via the filter chips.
- Light/dark toggle in the dashboard top bar (the real site has a theme switcher).
- A non-functional "Scan QR" modal with a decorative QR block.

---

### Handoff note
Start with the design tokens + shared components (`Logo`, `Button`, `Navbar`, `Footer`), then build Landing section-by-section top-to-bottom, then the Dashboard. Keep all dummy data in `data/` so it's swappable later. Prefer composition and small components over one large file.
