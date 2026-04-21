# GPU Oracle — marketing site

Next.js 15.5 App Router + React 19 + TypeScript.

## Pages

- `/` — landing page
- `/pricing` — plans + comparison + FAQ
- `/blog` — research index
- `/blog/watt-unit-of-compute` — featured article

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
npm run start
```

## Environment

Copy `.env.example` to `.env.local` and fill in:

- `NEWSLETTER_WEBHOOK_URL` — POST target for `/api/subscribe`. If unset, the route returns 200 and logs a dev note.
- `NEWSLETTER_WEBHOOK_BEARER_TOKEN` — optional bearer token sent as `Authorization: Bearer …`.
- `NEXT_PUBLIC_SITE_URL` — canonical URL (defaults to `http://localhost:3000`).
