# FDNY Travel Approval Request System

Migrated from ColdFusion/Oracle to Cloudflare Workers + React Router v7 + D1 + R2.

## Tech Stack

- **Runtime**: Cloudflare Workers
- **Framework**: React Router v7 (SSR, single fetch)
- **Database**: Cloudflare D1 (SQLite)
- **Storage**: Cloudflare R2 (document uploads)
- **Styling**: Tailwind CSS v4
- **Auth**: HMAC-signed session cookies

## Features

- End-user travel approval request workflow (create, edit, submit)
- Admin dashboard with filtering, sorting, pagination
- 11-status lifecycle: Draft, Submitted, Under Review, Approved, Denied, Returned, Receipts Received, Vouchers Submitted, Reimbursement, Closed, Cancelled
- Request detail views with print layouts (standard, mayor, checklist)
- 12+ report types (cost by COIB, purpose, fiscal year, destination, etc.)
- Document upload support via R2
- Role-based access (admin, readonly, end-user)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Set up environment

Copy the example env file and update the session secret:

```bash
cp .dev.vars.example .dev.vars
```

### Initialize the local database

```bash
npx wrangler d1 migrations apply tar-db --local
```

### Seed admin users

```bash
npx tsx db/seed.ts
# Copy the output SQL and run:
npx wrangler d1 execute tar-db --local --command "<paste SQL here>"
```

### Seed dummy data (optional)

```bash
npx wrangler d1 execute tar-db --local --file db/seed-dummy.sql
```

### Development

```bash
npm run dev
```

App available at `http://localhost:5173` (or 5174 if 5173 is in use).

### Deploy to Cloudflare

```bash
npm run deploy
```

## Default Credentials

| User | Username | Password | Role |
|------|----------|----------|------|
| Admin | travel | traveladmin321 | admin |
| Readonly | travelro | readonly | readonly |

## Project Structure

```
app/
  components/     # Reusable UI and form components
  lib/            # Server-side utilities (auth, db, validators)
  routes/         # React Router route modules
  types/          # TypeScript interfaces
db/
  migrations/     # D1 schema migrations
  seed.ts         # Admin user seed script
  seed-dummy.sql  # Sample data with celebrity names
workers/
  app.ts          # Cloudflare Worker entry point
```

## Changelog

### v2 (Feedback 1) - 2026-04-06

Based on user feedback comparing original ColdFusion app screenshots to the Cloudflare version:

**Personnel Form**
- Added "Additional Travelers?" Y/N radio button (required)
- Added "First Time Traveler" checkbox with W9 note
- Added "Copy preparer info from traveler" checkbox with auto-fill
- Added Preparer Contact E-Mail field

**Event Info**
- Day trips and single-day events now show only Event Date (no date range)

**Travel Info**
- Changed from multi-select checkboxes to single-select radio buttons
- 5 modes matching original: Airline, Train, City Vehicle, Personal Car, Rental Car
- Added conditional sub-fields per mode (Travel Cost, Est. Tolls, Est. Gas, Est. Mileage)
- Removed "Daily Return?" field (not in original)

**Lodging**
- Added Lodging Type radio (Hotel / Other Lodging / None)
- Added # of Rooms field and GSA Per Diem Rate field
- Added Total Cost auto-calculation
- Removed Address and Check-in/Check-out date fields

**Supplemental Accommodations (Other Costs)**
- Simplified from 12 fields to 4: Car Rental, Meals, Ground Transportation, Other
- Added 200-character description for Other costs

**Fiscal Impact (complete rebuild)**
- FDNY Accounts: Enterprise Account Y/N with conditional Car Rental Company
- Payment Method: 6 options with conditional Cardholder Name + Last 4 Digits
- Funding Source: 4 options (FDNY, Grants, Other Govt, Private Funds) with conditional Grant/Budget fields
- Initial Cost of Travel Born by Department (Y/N/Z, conditional on non-FDNY funding)
- Attendance on Department Time (Y/N)
- Guest Speaker (Y/N)

**Other**
- Expanded status workflow from 5 to 11 statuses matching original
- Fixed CSRF origin mismatch for load-balanced deployments
- Fixed single-checkbox validation bug
- Fixed dark mode white-on-white text on form inputs
- Added structured logging for observability alerts

### v1 - 2026-04-01

- Initial migration from ColdFusion/Oracle to Cloudflare Workers stack
- All core forms, admin dashboard, reports, print layouts
- Session-based auth for admin and end-users
- D1 database with full schema
- Dummy seed data with celebrity names
