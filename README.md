# GETURS.EARN — Version 1.0 starter

A responsive Next.js App Router starter for the GETURS.EARN public website, member dashboard and administrator dashboard.

## Included in this build

- Dark charcoal and electric-blue visual identity
- Responsive public homepage
- Member dashboard shell with left sidebar
- Separate `/admin` interface shell
- Login and registration preview pages
- Sample interface states clearly labelled as development-only
- Supabase client dependencies and environment template

## Important status

This is a frontend development starter, **not a production earning or payment platform**. Authentication, authorization, database persistence, reward verification, payment processing and withdrawal workflows are not yet active. Do not accept activation fees, store real member data, promise earnings or process withdrawals using this starter.

## Run in GitHub Codespaces

1. Create a GitHub repository named `geturs-earn`.
2. Upload/extract this project into the repository root.
3. Open the repository in GitHub Codespaces.
4. In the terminal run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the forwarded port 3000 preview.

## Next development milestones

1. Connect Supabase Auth and create the `profiles` table.
2. Enforce member/admin roles server-side; protect every `/admin` route and API.
3. Create the financial ledger with immutable entries and reconciliation.
4. Implement activity submissions and server-verified rewards.
5. Add country/currency settings and provider integrations only after approval.
6. Add tests, monitoring, backups and production deployment controls.

## Supabase environment

Copy `.env.example` to `.env.local` and add the Supabase project URL and public anon key. Never put a Supabase service-role key in a `NEXT_PUBLIC_` variable or client-side code.

## Route map

- `/` public homepage
- `/login` login preview
- `/register` registration preview
- `/dashboard` member overview
- `/admin` administrator overview

Other sidebar destinations are navigation placeholders and will be implemented in subsequent milestones.
