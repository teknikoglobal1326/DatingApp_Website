# LoveVibe Website & Agency Portal — Remaining Tasks

> Full cross-repo checklist & home laptop setup is also in `DatingApp_Backend/REMAINING_TASKS.md`.

## Remaining in `DatingApp_Website`
- [ ] **Agency Auth:** Add Agency Login, Registration with KYC, and JWT cookie session handling (`audience: 'agency'`).
- [ ] **Wire Agency Dashboard:** Connect `src/features/agency/pages/AgencyDashboardPage.tsx` to `GET /api/v1/agency/*`.
- [ ] **Build Stubbed Agency Pages (`src/app/routes.tsx`):**
  - `My Mapped Hosts` (`/agency/hosts`)
  - `Host Applications Review` (`/agency/applications`)
  - `Host Invites (Link / QR)` (`/agency/invites`)
  - `Commission Statements` (`/agency/statements`)
  - `Agency Withdrawals` (`/agency/withdrawals`)
  - `Notifications` (`/agency/notifications`)
  - `Agency Profile` (`/agency/profile`)
- [ ] **Public Legal Pages:** Connect `/terms` (and Privacy / Guidelines) to `GET /api/v1/cms/:slug`.
