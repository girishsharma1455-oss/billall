# billall

# InvoiceFlow AI — Landing Website

Public marketing website for InvoiceFlow AI, kept separate from the admin app (`../frontend`) and API (`../backend`). It has its own frontend and backend folders:

```text
landing/
├── frontend/   # Next.js 15 + React 19 marketing site (port 3002)
└── backend/    # Express + TypeScript lead-capture API (port 4010)
```

## What's included

- Hero, product preview, features, how-it-works, audit showcase, security, pricing, FAQ, CTA band, footer.
- **Book a walkthrough** form that submits to the landing backend (`POST /api/leads`) with validation, honeypot, and per-IP rate limiting. Leads are stored in `landing/backend/data/leads.json`.
- Links to the main app: sign in, register, privacy policy, and terms pages, controlled by `NEXT_PUBLIC_APP_URL`.
- No dummy data: leads start empty and the admin listing is disabled until you set `ADMIN_TOKEN`.

## Run locally

### 1. Landing backend (port 4010)

```bash
cd landing/backend
npm install
copy .env.example .env   # optional; defaults work out of the box
npm run dev
```

- `GET /health` — health check + lead count
- `POST /api/leads` — public lead capture (`name`, `email`, optional `company`, `teamSize`, `message`, `source`; hidden `website` honeypot)
- `GET /api/leads` — list leads; requires `ADMIN_TOKEN` set in `.env` and sent as `Authorization: Bearer <token>` or `x-admin-token: <token>`

### 2. Landing frontend (port 3002)

```bash
cd landing/frontend
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3002`.

Frontend env vars:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_LANDING_API_URL=http://localhost:4010
```

## CI/CD

Two GitHub Actions workflows under `.github/workflows/`:

- **`ci.yml`** — Runs on every push and PR to `main`. Typechecks the backend, lints + typechecks + builds the frontend.
- **`cd.yml`** — Triggered after CI passes on `main`. Builds Docker images and pushes to GitHub Container Registry (`ghcr.io`).

## Production notes

- Deploy `landing/frontend` to Vercel/Netlify (or any Next.js host) and `landing/backend` to Render/Railway/Fly.io/VPS with a persistent disk for `landing/backend/data/leads.json`.
- Set `NEXT_PUBLIC_APP_URL` to the public admin app URL (e.g. `https://app.your-domain.com`) and `NEXT_PUBLIC_LANDING_API_URL` to the public landing API URL (e.g. `https://api.your-domain.com`).
- Set `CORS_ORIGINS` on the landing backend to the landing site origin and set a long random `ADMIN_TOKEN` to enable lead listing.
- Point the marketing domain (e.g. `https://your-domain.com`) at the landing frontend; update Google OAuth branding/privacy/terms URLs accordingly.
