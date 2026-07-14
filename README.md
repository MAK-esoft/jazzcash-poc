# JazzCash Clone — POC

A polished two-route React demo recreating the JazzCash look & feel — a marketing landing page (`/`) and a dummy-data wallet dashboard (`/dashboard`). No backend, no auth, no persistence. Built per [JazzCash-Spec.md](./JazzCash-Spec.md).

> Demo project with original assets and copy. **Not affiliated with JazzCash.**

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · react-router-dom v6 · lucide-react · recharts · Poppins/Inter (Google Fonts)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
```

## Structure

- `src/routes/` — `Landing.tsx`, `Dashboard.tsx`
- `src/components/common/` — Logo, Button, Navbar, Footer, StoreBadges
- `src/components/landing/` — Hero, PillarsGrid, WhyChoose, RemittanceHighlights, StatsBand, DownloadCTA
- `src/components/dashboard/` — Sidebar, TopBar, BalanceCard, QuickActions, StatCards, SpendingChart, PromoCard, TransactionsTable
- `src/data/` — all dummy data (swappable)
- `src/utils/format.ts` — PKR currency formatting
- `src/hooks/` — scroll-reveal + count-up animations
