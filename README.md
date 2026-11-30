# PrisX AI Platform

Closed-beta platform for **MPR 2.0** (MPR Aria 2.0 + MPR Sonata 2.0 v2.1), a model that makes maimai
charts from a song. People sign in with Discord, get a free usage quota ("credits"), create API
keys, and submit songs from the console or the public REST API. The platform never runs a model: it
forwards each job to the **origin** (the MPR service on a GPU machine, reached through a Cloudflare
Tunnel) and stores the finished zip for 7 days.

- Next.js 16 (App Router), deployed to **Cloudflare Workers** with OpenNext
- **Neon** Postgres through Drizzle (HTTP driver), auth with Better Auth (Discord)
- Finished zips in **Workers KV**
- Everything runs on free plans; no R2, Images, or Workers Paid

## Hosts

One Worker serves two hosts (`src/proxy.ts`):

| Host | Serves |
|---|---|
| `platform.prisx.tech` | the console (sign-in, keys, charts), `/docs`, and also `/v1/*` |
| `api.prisx.tech` | only `/v1/*` (anything else is a JSON 404; `/` redirects to the docs) |

In local dev everything is on `http://localhost:3000` (`/v1/...` works there).

## Local development

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in: a Neon `DATABASE_URL` (pooled), a
   `BETTER_AUTH_SECRET`, a Discord OAuth app (`DISCORD_CLIENT_ID/SECRET`), and
   `DEV_SKIP_DISCORD_GATE=1` if your Discord account is not in the beta server.
3. In one terminal: `npm run origin:mock` (fake GPU origin on `:18780`; env `MOCK_SECONDS`,
   `MOCK_FAIL=1`, `PORT`, `ORIGIN_SECRET`).
4. `npm run db:migrate`
5. `npm run dev`, then open http://localhost:3000.

Check the API end to end with a key from the console:

```
PRISX_API_KEY=prx-... node scripts/smoke-api.mjs path/to/song.mp3 [MASTER,Re:MASTER]
```

Other scripts: `npm run typecheck`, `npm run lint`, `npm run preview` (local Workers build),
`npm run deploy`.

## Docs

- [`docs/API.md`](docs/API.md): the public REST API (source of truth)
- [`docs/ORIGIN-CONTRACT.md`](docs/ORIGIN-CONTRACT.md): what the GPU origin must implement
- [`docs/DEPLOY.md`](docs/DEPLOY.md): free-plan deployment step by step

## Layout

- `src/app/v1/` public API routes, `src/lib/v1.ts` shared wrapper (request-id, CORS, auth)
- `src/lib/` business logic: `jobs`, `credits`, `pricing`, `apikeys`, `access`, `origin`
- `src/db/` Drizzle schema; `drizzle/` migrations
- `scripts/mock-origin.mjs`, `scripts/smoke-api.mjs`

## License

The code is under the [Apache License 2.0](LICENSE). The PrisX names, logos and written content are not; see [NOTICE](NOTICE) for what is excluded.
