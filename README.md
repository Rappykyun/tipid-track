# TipidTrack

Pinoy-friendly utang ledger for sari-sari stores and micro-enterprises.

## MVP Features

- Owner account registration/login (single owner/store)
- Customer records (`pangalan`, `mobile`, `barangay/sitio`, `notes`)
- Transaction ledger:
  - `PAUTANG` adds to customer balance
  - `BAYAD` subtracts from customer balance
  - Payments are applied FIFO to open debts
- Due dashboard:
  - Overdue
  - Due today
  - Upcoming 7 days
- Customer ledger timeline
- CSV exports (`customers`, `ledger`)
- Mobile-first UI with Taglish copy

## Tech Stack

- Next.js App Router + TypeScript + Tailwind v4
- SQLite via Node `node:sqlite` (`DatabaseSync`)
- `pnpm` scripts for app, migration, seed, and tests

## Quick Start

1. Install dependencies

```bash
pnpm install
```

2. Copy env

```bash
cp .env.example .env
```

3. Run migration and seed

```bash
pnpm db:migrate
pnpm db:seed
```

4. Start app

```bash
pnpm dev
```

Open `http://localhost:3000`.

Demo credentials after seed:

- Email: `demo@tipidtrack.ph`
- Password: `password123`

## Environment

- `DATABASE_URL`: SQLite path (supports `file:` prefix)
  - Local default: `file:./data/tipid-track.sqlite`
  - Production example: `file:/data/tipid-track.sqlite`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/me`
- `GET /api/customers`
- `POST /api/customers`
- `GET /api/customers/:customerId`
- `PATCH /api/customers/:customerId`
- `POST /api/transactions`
- `GET /api/customers/:customerId/transactions?cursor=...`
- `GET /api/dashboard/due?windowDays=7`
- `GET /api/reports/export.csv?type=customers|ledger`
- `GET /api/health`

## Scripts

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm db:migrate`
- `pnpm db:seed`
- `pnpm test`
- `pnpm test:e2e`

## Deployment (Self-hosted SQLite)

Use Docker + mounted volume for database persistence.

```bash
docker compose up -d --build
```

Volumes:

- `./data:/data` for SQLite DB
- `./backups:/backups` for backup files

Daily backup command:

```bash
DATABASE_URL=file:/data/tipid-track.sqlite BACKUP_DIR=/backups ./scripts/backup.sh
```
