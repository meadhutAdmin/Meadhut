# Meadhut

Meadhut is a Nigerian freelance micro-task marketplace — workers complete small tasks posted by job creators and get paid in Naira. It's a manual-transfer model: no payment gateway. Users fund their wallet by transferring directly to the platform's bank account, and the admin manually confirms deposits and processes withdrawals.

Live site: [meadhut.vercel.app](https://meadhut.vercel.app)

## Tech Stack

- **Frontend:** React + Vite + TailwindCSS
- **Backend:** Supabase (Postgres, Auth, Storage, Row Level Security)
- **Routing:** React Router v6
- **Hosting:** Vercel

## Features

- **Auth** — Email/password and Google OAuth sign-up/sign-in, password reset, protected routes
- **Wallet** — Real-time balance, deposit requests (manual bank transfer + admin confirmation), withdrawal requests (min ₦3,000, atomic balance deduction)
- **Post a Job** — Create paid micro-tasks; cost is deducted from wallet atomically on posting
- **Browse Jobs** — Search and sort active jobs by category, payout, or recency
- **Job Details** — View full job info, submit proof of completion (text + image upload to Supabase Storage)
- **Jobs & Tasks** — Posters review and approve/reject worker submissions; approval triggers an atomic wallet payout to the worker
- **Settings** — Profile editing, password change, bank account management
- **Help & Support** — FAQ and support ticket submission

## Getting Started

### Prerequisites

- Node.js (v18+) and npm
- A Supabase project (free tier works for development)

### Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/Damigivenchy01/meadhut.git
   cd meadhut
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:
   ```
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   Both values are available in **Supabase Dashboard → Settings → API**.

4. Set up the database — run the SQL migrations in `Supabase Dashboard → SQL Editor` to create the required tables (`profiles`, `wallets`, `transactions`, `jobs`, `task_submissions`, `task_proof_files`, `bank_accounts`, `support_tickets`), triggers, RLS policies, and storage buckets (`avatars`, `proof-uploads`).

5. In Supabase, enable **Email** and **Google** providers under **Authentication → Providers**.

6. Start the dev server:
   ```bash
   npm run dev
   ```
   The app runs at `http://localhost:3000`.

## Build & Deploy

```bash
npm run build
```

This project is deployed on Vercel. Pushing to `main` triggers an automatic production deployment.

**Required environment variables on Vercel:**
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

**After deploying or changing your domain**, update these too:
- Supabase → Authentication → URL Configuration (Site URL + Redirect URLs)
- Google Cloud Console → OAuth Client → Authorized JavaScript origins

## Project Structure

```
src/
├── app/src/           # Logged-in application
│   ├── components/    # TopBar, Sidebar, modals (Deposit, Withdraw, Filter)
│   ├── pages/          # Dashboard, Wallet, PostJob, BrowseJobs, JobDetails,
│   │                    JobsAndTasks, Settings, HelpSupport
│   └── styles/
├── landingPage/        # Public marketing site
│   ├── components/     # Navbar, Footer
│   └── pages/          # Home, About, FAQ, Contact, SignUp, SignIn, etc.
├── layouts/             # AppLayouts, LandingPageLayout, NotFound
├── context/             # AuthContext (Supabase session/profile state)
├── components/           # Shared: ProtectedRoute, PublicOnlyRoute,
│                          OfflineBanner, ErrorBoundary
└── supabaseClient.js     # Supabase client init
```

## Database Overview

| Table | Purpose |
|---|---|
| `profiles` | Extended user data (linked to `auth.users`) |
| `wallets` | Per-user balance breakdown |
| `transactions` | Deposit/withdrawal/job payment/task earning history |
| `bank_accounts` | User's saved bank details for withdrawals |
| `jobs` | Posted micro-tasks |
| `task_submissions` | Worker proof submissions per job |
| `task_proof_files` | Uploaded proof images (Storage-linked) |
| `support_tickets` | Help & Support form submissions |

Money-moving actions (job posting, withdrawal requests, submission approval) run through atomic Postgres functions (`create_job`, `request_withdrawal`, `approve_submission`) rather than client-side multi-step writes, to prevent race conditions and partial failures.

## Known Limitations / Roadmap

- **Admin panel** — not yet built. Deposits and withdrawals currently sit as `pending` with no in-app way to confirm/process them; this must be done directly in Supabase Table Editor for now.
- **Notifications & dark mode** — UI toggles exist in Settings but aren't functionally wired up yet.
- **Mobile transaction table styling** — needs a card-based redesign for small screens.
- **Referral system & "Work Funds"** — wallet columns exist but no feature currently writes to them.

## License

Private project — not licensed for public use or redistribution.