# PakkaDeal (পাক্কাডিল) — Round 1 Static Frontend Mockup

> **No fake orders. No fake sellers. Real escrow trust for Bangladesh.**

## What PakkaDeal Is

**PakkaDeal** is a trust-and-escrow platform designed for Bangladesh's social commerce, e-commerce, rental, and freelance markets. When two parties enter a deal (Buyer & Seller for online shopping, Tenant & Landlord for rental security deposits, or Client & Freelancer for service milestones), the buyer deposits the deal amount into PakkaDeal's escrow flow. Funds remain protected until the promised product is delivered and inspected (within a 72-hour confirmation window) or until both parties confirm handover—protecting against advance-payment scams and fake doorstep order refusals.

---

## Round 1 Submission Notice (100% Static Frontend Mockup)

This repository is the **Round 1 static frontend-only mockup** of PakkaDeal:

- **100% Static Export**: Built with Next.js (`output: 'export'`) and zero backend servers, databases, API routes, or external API keys.
- **Client-Side Mock Data & State**: All deals, fake bKash escrow payments, courier tracking timelines, disputes, ledger entries, notifications, and admin actions are powered by local JavaScript/TypeScript sample data (`frontend/lib/mockData.ts` & `frontend/lib/api.ts`) and persisted in browser React state / `localStorage`.
- **Preserved Pages & Flows**:
  1. **Landing Page** (`/`) — Platform overview, how it works, fees, FAQ, and demo navigation.
  2. **Seller – Create a Deal** (`/dashboard/new`) — Full deal creation form with frontend validation and instant demo deal link generation.
  3. **Buyer – Deal Link & Payment** (`/deal/[code]`) — Deal summary, fee breakdown, and simulated bKash escrow payment flow.
  4. **Order Tracking Timeline** (`/deal/[code]`) — Interactive courier tracking timeline (Steadfast, Pathao, RedX, Paperfly, eCourier) with simulated status progression.
  5. **Dispute Page** (`/dispute/[code]`) — Buyer/seller dispute & evidence submission form.
  6. **Admin Dashboard** (`/admin`) — Multi-view administrative console for overview KPIs, deals, payments, payouts, returns, disputes, users, ledger, notifications, and system settings.

---

## Planned Backend Architecture (Future Build Phase)

In the full production build phase, PakkaDeal will transition from this static mockup to a full-stack architecture:

- **API & Real-Time Layer**: Node.js + Express (or NestJS) REST API with Socket.IO for live deal status and notification updates.
- **Database & Financial Ledger**: PostgreSQL (e.g., Supabase / Render Managed Postgres) with an append-only double-entry escrow `ledger` table and deterministic settlement rules.
- **Payment Gateway Integration**: Regulated custodial escrow integration with Bangladesh PSPs/MFS providers (bKash Merchant Checkout, Nagad, SSLCommerz) under Bangladesh Bank guidelines.
- **Courier Webhooks**: Live webhook & API polling adapters for Steadfast, Pathao, RedX, Paperfly, and eCourier.
- **Authentication**: Phone OTP + Firebase Auth / JWT session management.
- **AI Dispute Assistance**: Multimodal evidence comparison (listing photo vs. unboxing photo) to summarize disputes for human admin arbitration (AI will never autonomously move funds).

---

## Team Members

| Name | Role | Focus Area |
|---|---|---|
| **Md Anik Hasan** | Team Lead & Full-Stack Developer | System Architecture, Escrow Flows, Frontend UI |
| *Team Member 2* | *Frontend / UI-UX Designer* | *Design System, Bilingual (BN/EN) UX* |
| *Team Member 3* | *Backend / Integration Engineer* | *Planned API, Courier & MFS Integrations* |

---

## AI Tools Used

- **Antigravity (Google DeepMind)** — Code refactoring, static frontend conversion, TypeScript verification, and documentation.
- **LLM Assistants** — UI/UX copywriting (Bangla & English) and edge-case brainstorming for Bangladesh social-commerce escrow workflows.

---

## Open-Source Libraries Used

- **Next.js** (`^16.4.6`) — React framework configured with `output: 'export'` for static site generation
- **React** & **React DOM** (`^19.3.1`) — UI component library and state management
- **TypeScript** (`5.6.3`) — Static type checking
- **Tailwind CSS** (`3.4.14`), **PostCSS** (`^8.5.33`), **Autoprefixer** (`10.4.20`) — Utility-first styling
- **next-themes** (`0.4.3`) — Dark/Light theme switching

---

## Running Locally & Deploying

```bash
cd frontend
npm install
npm run dev      # Local development server at http://localhost:3000
npm run build    # Generates static production export in frontend/out/
```

### Demo Accounts (1-Click Login at `/login`)

| Role | Mobile Number | Description |
|---|---|---|
| **Seller** | `01711223344` | Rahim Chowdhury (*Gadget Corner BD*) |
| **Seller / Landlord** | `01911223344` | Kamal Hossain (*Dhanmondi Rentals*) |
| **Buyer (Verified)** | `01755667788` | Nusrat Jahan |
| **Buyer (New)** | `01655667788` | Arifur Rahman |
| **Admin** | `01700000000` | PakkaDeal Official Support (`/admin`) |
