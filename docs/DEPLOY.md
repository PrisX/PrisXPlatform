# Deploying on free plans

Everything below works without a credit card, except where noted. Nothing here uses R2, Cloudflare
Images, or Workers Paid.

## 1. Neon (database)

1. Create a project at https://neon.tech, region **AWS Asia Pacific 1 (Singapore)** (`ap-southeast-1`).
2. Connect, then copy the **pooled** connection string (host contains `-pooler`).
3. Put it in `.env.local` as `DATABASE_URL`, then run `npm run db:migrate`.

## 2. OAuth apps (Discord + optional Google)

**Discord**
1. https://discord.com/developers/applications, New Application.
2. OAuth2, Redirects, add both:
   - `https://platform.prisx.tech/api/auth/callback/discord`
   - `http://localhost:3000/api/auth/callback/discord`
3. Copy the Client ID and Client Secret. Scopes `identify`, `email` and `guilds.members.read` are
   requested by Better Auth; nothing to tick in the portal.

**Google (for invite-code sign-in & email-linked accounts)**
1. https://console.cloud.google.com/apis/credentials → Create OAuth client ID (Web application).
2. Authorized redirect URIs, add both:
   - `https://platform.prisx.tech/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google`
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` as Worker secrets. Accounts with the same
   verified email automatically link between Discord and Google.

## 3. Workers KV

```
npx wrangler login
npx wrangler kv namespace create CHARTS
```

Paste the printed `id` into `wrangler.jsonc` (`kv_namespaces[0].id`, replacing
`REPLACE_WITH_KV_NAMESPACE_ID`).

## 4. Secrets

One `npx wrangler secret put NAME` per secret (it prompts for the value):

| Secret | Value |
|---|---|
| `DATABASE_URL` | Neon pooled connection string |
| `BETTER_AUTH_SECRET` | `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"` |
| `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` | from step 2 |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | from step 2 (optional; enables Google sign-in) |
| `ORIGIN_URL` | `https://origin.example.com` (step 5) |
| `ADMIN_DISCORD_IDS` | comma-separated Discord user ids allowed into `/admin` |
| `ORIGIN_SECRET` | another long random string; the same value goes to the origin |
| `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET` | only if you use Cloudflare Access (step 5, option B) |

`PLATFORM_URL` and `API_URL` are plain vars in `wrangler.jsonc`. Use your own hostname wherever this guide says `origin.example.com`;
keeping the real one out of the repo means fewer scans of your GPU machine.

## 5. The origin behind a Cloudflare Tunnel

The GPU machine runs `mpr serve` (listening on `http://localhost:18777`). A named tunnel exposes it
without opening ports:

```
cloudflared tunnel login
cloudflared tunnel create mpr-origin
cloudflared tunnel route dns mpr-origin origin.example.com
```

`~/.cloudflared/config.yml`:

```yaml
tunnel: mpr-origin
credentials-file: C:\Users\<you>\.cloudflared\<tunnel-id>.json
ingress:
  - hostname: origin.example.com
    service: http://localhost:18777
  - service: http_status:404
```

Run it with `cloudflared tunnel run mpr-origin`.

Protect the hostname (pick one):

- **A. Shared secret (free, no card).** The Worker sends `x-origin-secret: <ORIGIN_SECRET>` on every
  request and the origin must reject anything else with 401 (the mock does this; `mpr serve` must
  too). This is the default path.
- **B. Cloudflare Access service token (optional).** Zero Trust has a free plan, but signing up may
  ask for a payment method; this is not confirmed here, so treat it as optional. If you use it:
  create an Access application for `origin.example.com` with a Service Auth policy, create a
  service token, and set `CF_ACCESS_CLIENT_ID` / `CF_ACCESS_CLIENT_SECRET`. Keep option A as well.

**Important:** real charts come from `mpr serve` on the Maiperatorinator `sonata` branch, which
implements [`ORIGIN-CONTRACT.md`](ORIGIN-CONTRACT.md) (`/health`, `/jobs`, ...). To test the
plumbing without a GPU, point `ORIGIN_URL` at the mock (`npm run origin:mock`); its charts are
placeholders.

## 6. Deploy

```
npm run deploy
```

This builds with OpenNext and publishes the Worker. The custom domains `platform.prisx.tech` and
`api.prisx.tech` come from `routes` in `wrangler.jsonc`; the zone `prisx.tech` must be on your
Cloudflare account, and Cloudflare creates the DNS records and certificates. Use `npm run preview`
to try the Workers build locally first.

## Free plan limits to keep in mind

- Workers: 100,000 requests/day, 10 ms CPU per request (audio is probed with `music-metadata` in
  the Worker; keep an eye on CPU errors for large files).
- KV: 1 GB storage, 1,000 writes/day (one per finished chart).
- Neon free: small storage and compute that suspends when idle (first request after a pause is slower).
