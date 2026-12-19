# Ping-Chi — Workspace Rules

Read `docs/blueprint.md` before planning or editing any files. Follow it as the single source of truth.

## Locked MVP Tech Stack (Do Not Swap)
- Framework: Next.js 16.5.3 (App Router, `src/proxy.ts`) + TypeScript
- Database: Neon PostgreSQL + Drizzle ORM + Zod
- Auth: Clerk (`@clerk/nextjs`)
- UI: Tailwind CSS v4 + shadcn/ui
- Email Alerts: Resend (`onboarding@resend.dev` for MVP dev)
- Testing & Quality: Vitest + ESLint + Prettier + Husky
- CI/CD & Hosting: GitHub Actions + Docker (CI Postgres) + Vercel

## Hard Rules
- MVP Database has **3 tables only**: `monitors`, `check_logs`, `incidents` (with cascade delete on `monitor_id`). No separate `users` table (store Clerk `user_id` on `monitors`).
- **Auto-Rollback Webhook** is deferred to v2 — do not add it in MVP.
- Keep backend logic split in: `src/lib/ssrf.ts`, `src/lib/pinger.ts`, `src/lib/evaluator.ts`, `src/lib/notifier.ts`, `src/lib/actions.ts`, and `src/app/api/cron/check/route.ts`.
- Never read, print, modify, or commit `.env.local` or secret keys.
- Use `src/proxy.ts` (Next.js 16) to protect `/dashboard(.*)` with Clerk; keep `/api/cron/check` outside Clerk auth and protected by `CRON_SECRET` Bearer token.
- Always start each milestone with a plain-English `/plan` before editing files. Never auto-approve terminal commands, migrations, or git pushes.