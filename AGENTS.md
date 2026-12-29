# AGENTS.md

> **فارسی، برای omid:** این فایل «راهنمای پروژه برای هوش مصنوعی» است. هر دستیار هوش مصنوعی (Claude، ChatGPT/Codex، Gemini، Cursor، Copilot و…) که آدرس این مخزن را بگیرد، اول این فایل را می‌خواند تا بفهمد پروژه چیست، کجای کد چه کاری می‌کند و چطور باید روی آن کار کند. توضیح کامل امکانات به فارسی در `README.md` است. اگر چیزی در پروژه عوض شد، این فایل را هم به‌روز کنید.

This is the entry point for any AI agent working on this repository. Read it fully before changing anything. `README.md` (Persian) is the detailed feature reference; this file is the map. `CLAUDE.md` only points here, so keep everything in this one file.

## 1. What this project is

**Modiret (مدیرت)**, repo name `smarto`: a mobile-first, Persian (RTL) SaaS for small businesses in Iran. A business owner signs up, picks their business type and gets a management panel built for it: sales, appointments, orders, customers, stock, team, finance, tasks.

- Live site: https://modiret.ir (hosted on **Liara**, an Iranian PaaS; app name `smarto1`).
- Owner: omid (GitHub `omidnmz`). The user-facing language is Persian; code, comments and commits are English.
- Business types (`TYPE_LABEL` in `public/app.js`): `store`, `shop` (online shop), `cafe`, `restaurant`, `repair`, `retail` (supermarket), `dental`, `gold` (jewellery), `realestate`, `cars` (car showroom), `salon`, `clinic`, `building` (residential complex), `complex` (commercial complex). Twelve read-only sample panels are shown to everyone.
- Plans: **basic** (default), **Pro**, **VIP**. Every plan is monthly with the first month free. Pro/VIP features are locked on the server, not only hidden in the UI.
- Side products shown on the landing page: **Gymet** (gym/coaching app, separate site https://gymet.modiret.ir, intro at `/gymet`) and **Tournamento** (beach-tennis tournament platform, intro at `/tournamento`, demo app at `/tournamento/app`, old `/sahelcup` links redirect). Tournamento is a front-end demo only and stores nothing. Gymet users can sign in with their Modiret account (`server/sso.js`): Modiret hands the browser back to Gymet with an HMAC-signed note, no server-to-server call.

## 2. Tech stack

- **Node.js ≥ 20** (Liara runs 22), ES modules (`"type": "module"`).
- **Fastify 5** server, **PostgreSQL** via `pg`. Only dependencies: `fastify`, `@fastify/{compress,cookie,rate-limit,static}`, `pg`, `vazirmatn` (font). Keep it that way unless there is a strong reason.
- **Front end: plain HTML/CSS/JS, no framework, no build step.** `public/` is served as-is.
- Tests: Node's built-in `node --test`, against a real throwaway Postgres.
- SMS: **Kavenegar** (Iranian SMS provider). Without its keys, login codes are printed to the server log and club SMS are recorded as test sends.

## 3. Repository map

```
server/                 Fastify back end
  index.js              App setup, static files, the generic document API (/api/col, /api/doc, /api/stream, /api/history)
  config.js             Startup checks of env vars (refuses to start in production with a weak SESSION_SECRET)
  db.js, migrate.js     Postgres pool; runs numbered migrations at startup
  migrations/NNN_*.sql  Schema. Add the next number for a change; never edit a file that already ran
  store.js              Document store on top of Postgres: read/write/delete, history, live-update bus
  access.js             WHO may read/write WHAT: allowed collections (WS_COLS), role-only collections (ROLE_ONLY), admin check
  policy.js             Finer per-role rules on records (beyond which collections a role opens)
  validate.js           Shape checks on records (amounts, dates, size)
  plans.js, costs.js    Pro/VIP locking; cost control (recipes, food cost, stock that follows sales)
  subscription.js       Monthly subscription, paidUntil, read-only after expiry (402 subscription_expired)
  auth.js               Phone + password sign-up/login, SMS one-time codes, sessions, admin 2FA (totp.js)
  invites.js            Invite codes (owners get one from the admin; staff get one from their owner)
  admin.js, metrics.js  Platform admin panel and pilot usage metrics
  sales.js, appts.js, cashup.js, approvals.js   Server-side business rules (stock, double-booking, till closing, manager approval)
  club.js, sms.js, smsqueue.js   Customer club SMS (queued, retried), login SMS
  public.js             Public business page /b/<slug>, online booking/orders, VIP custom domains
  brand.js              Panel logo/colour, private demo links /d/<id>
  receipts.js           Shareable receipts /r/<token>
  export.js, xlsx.js    "Download all my data" (Excel/JSON), tiny dependency-free xlsx writer
  retention.js          Scheduled deletion of old data (every 6 h)
  pow.js                Invisible proof-of-work check against bots on sign-up/public forms
  sso.js                "Sign in to Gymet with Modiret": /sso/gymet page and a signed hand-off token (GYMET_SSO_SECRET)
  seed.js               Loads sample panels from seed/samples.json at every start
public/
  index.html, app.js, app.css   The whole panel as one single-page app (app.js is large, ~3.3k lines)
  api.js                Client data layer (Firestore-like doc/collection API over the REST endpoints + live stream)
  brand.js              Builds the colour palette from one brand colour
  b.html, b.js, b.css   Public business page
  tournamento.js        Tournamento intro and demo app
  pow.js                Client side of the bot check
  sso.html, sso.js      Sign-in page that sends the person back to Gymet
  img/                  Images (gymet screenshots, etc.)
seed/samples.json       Data for the sample panels
proposals/              One-off proposal pages for prospective clients
scripts/                migrate.js, seed.js (manual runs)
test/                   api.test.js (main suite), db, smsqueue, browser tests
.github/workflows/      test.yml (CI on every PR), deploy.yml (deploy to Liara on push to main)
liara.json              Liara app config
.env.example            All environment variables, with comments
```

## 4. Core concepts (read before touching data or permissions)

- **Workspace = one business panel.** Data lives in path-addressed documents, Firestore style: `workspaces/<wsId>/<collection>/<docId>`. Other top-level paths: `requests`, `jobtypes`. Paths are validated in `parsePath` (`server/access.js`).
- **Collections per business type** are listed in `public/app.js` (`STORE_COLS`, `APPT_COLS`, `FOOD_COLS`, …) and the union is `WS_COLS` in `server/access.js`. A new collection must be added to both.
- **Roles** per workspace: `owner`, `gm`, `manager`, plus type-specific ones (`cashier`, `waiter`, `kitchen`, `front`, `staff`, `seller`, `agent`, `accountant`, `board`, …). The owner can "view as" any role. `salaries` is owner/gm only; `costs` is owner/gm/manager (and board/accountant in buildings). See `ROLE_ONLY`.
- **Platform admin** = the phone number(s) in `ADMIN_PHONE` (comma-separated), with optional TOTP 2FA. Sees every business, approves new business types, upgrades and renewals.
- **Server is the source of truth for rules.** The UI hides things, but every permission, plan lock, subscription check and stock change must also be enforced in `server/`. Never rely on the UI alone.
- **Live updates** go through an in-memory event bus, so the app must run as a **single instance**.
- **Samples** are read-only, reloaded at every start, and viewable without login.

## 5. Running and testing

```bash
npm install
cp .env.example .env            # fill DATABASE_URL, SESSION_SECRET, ADMIN_PHONE
export $(grep -v '^#' .env | xargs)
npm start                       # http://localhost:3000  (npm run dev to auto-restart)

TEST_DATABASE_URL=postgres://localhost/smarto_test npm test   # needs an empty, disposable DB
```

CI (`.github/workflows/test.yml`) runs `npm test` against Postgres 16 on every PR. Keep it green.

## 6. Deploying

- Merging to `main` deploys automatically to Liara (`deploy.yml`, needs the `LIARA_API_TOKEN` repo secret). **So merging to main = changing production.** Ask the owner before merging.
- Manual: `npm i -g @liara/cli && liara login && liara deploy`.
- Production env vars are set in the Liara panel (see README, "انتشار روی لیارا"). Never commit real values; `.env` is git-ignored.

## 7. How to work in this repo

- Work on a branch and open a pull request against `main`; never push to `main` directly.
- Commit messages: short English summary of the user-visible change (see `git log`).
- Keep the front end framework-free and build-free. Match the existing compact style in `public/app.js`.
- All user-facing text is **Persian**, written plainly. Use Persian digits/wording the way existing screens do; the server treats Persian and Latin digits the same for phones and passwords.
- Schema changes: add `server/migrations/<next number>_<name>.sql`. Never edit an applied migration.
- New Pro/VIP feature: lock it in `server/plans.js` / `costs.js`, not only in the UI.
- New role-restricted data: add it to `ROLE_ONLY` / `policy.js` and add a test in `test/api.test.js`.
- When you change behaviour described in `README.md`, update the README in the same PR (it is the product documentation). If you change retention periods, also change the privacy text (see the comment in `server/retention.js`).
- Iran context: some foreign services are blocked or unreliable from Iran. Prefer things that work inside Iran (Liara, Kavenegar, self-hosted fonts). Don't add Google Fonts, reCAPTCHA or similar external dependencies to pages.

## 8. Things outside this repository

The project also has design files, screenshots, plans and reports that are **not** in Git (a shared project folder in the owner's Claude workspace): logo and T-shirt print files, landing-page drafts, a security/ops audit (`modiret-audit`), a services catalogue and an AI-dashboard service plan, screenshots for Gymet, Sahel Cup/Tournamento, the Kish real-estate demo, and others. If a task refers to them, ask the owner to share the file.

## 9. Keeping this file useful

Update this file in the same PR whenever you add a top-level folder, a server module, a business type, an env variable, or change how to run, test or deploy. Keep it a map, not a copy of the README.
