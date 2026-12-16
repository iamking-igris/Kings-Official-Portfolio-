# Michael Anyanwu • Portfolio

A Next.js App Router portfolio with a six-project gallery, Little King, an illustrated room, a notebook, a local pixel editor and a moderated guestbook.

## Production setup

Use a dedicated bot from [BotFather](https://t.me/BotFather). Open the bot in your personal Telegram account and press **Start**. Configure these variables in the Production environment of the Vercel project hosting the public site. Keep the values private.

| Variable | Value |
| --- | --- |
| TELEGRAM_BOT_TOKEN | Dedicated bot token from BotFather |
| TELEGRAM_ADMIN_ID | Your positive numeric Telegram user ID, not the bot ID or a username |
| DATABASE_URL | A dedicated TLS-enabled Postgres connection string, such as a pooled Neon URL, with permission to create tables |

Redeploy with these values. The first valid form submission initializes the tables and registers the Telegram webhook on the production domain. Send yourself one test postcard, then type `/panel` in the private chat. Production needs a public HTTPS address for `/api/telegram`. The app uses Vercel’s production domain, falling back to the site URL. Set the optional `PORTFOLIO_URL` before the first submission only if that domain needs overriding.

The webhook secret is derived from the bot token. The app does not replace another webhook. If moving domains or rotating the bot token, clear the old webhook for this dedicated bot first. Keep Vercel system environment variables enabled. Leave these secrets out of preview builds. The portfolio works without them, but submissions and the wall need a configured backend. No GitHub token, third-party form key or manual SQL migration is needed.

## Telegram control panel

- `/panel` shows unread contacts, pending notes and shortcuts. The inbox stores website submissions only. It does not access your email account.
- `/contact` shows private messages with the sender’s reply email. Mark them read in Telegram.
- `/pending` lists guest notes. Use Publish or Reject. Review personal details and consent before publishing. Use `/published` to unpublish or `/rejected` to restore a note to the queue.
- `/log` lists submissions, notification outcomes, read and moderation changes with Lagos timestamps. Older entries are paginated. If notification delivery fails after storage, retrieve the entry under All entries. No automatic retry sends duplicate messages.
- The guestbook loads only published guest notes. It refreshes on focus, on request and every 30 seconds while visible. Changes do not require a rebuild.
- Postgres stores messages, sender details and an event history. They persist until removed by the operator. Database access and the Telegram account should be limited to the site owner. Throttling uses a short-lived keyed hash of the visitor IP. Telegram actions require an authenticated webhook and the configured admin’s private chat.

## Local setup and tests

Use Node 22 or 24. Run `npm ci` and `npm run dev`. For a separate local backend, copy `.env.example` to `.env.local` with dedicated test credentials. Local mode does not register webhooks.

- `npm run test:inbox` exercises the schema and state changes with embedded PostgreSQL and simulated Telegram updates.
- `npm run lint` and `npm run build` check production code.
- Install Chromium via `npx playwright install chromium` or set `CHROMIUM_PATH` to an existing binary. Run `npm start` on port 3000 and `npm run test:browser` in a second terminal. The smoke test intercepts form and wall requests and sends no notifications.
- Edit projects in `src/data/projects.ts`. The illustrations and demos are local examples. The Dameen demo cannot post to the real platform. Avatar choices, achievements and theme preferences are browser-local.
