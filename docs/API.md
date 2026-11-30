# PrisX AI API v1 (source of truth)

Base URL: `https://api.prisx.tech` (also answers at `https://platform.prisx.tech/v1/...`, and at
`http://localhost:3000/v1/...` in dev). Route handlers live in `src/app/v1/`. Business logic is in
`src/lib/jobs.ts`, `src/lib/apikeys.ts`, `src/lib/credits.ts`, `src/lib/access.ts`.

## Conventions

- **Auth**: `x-api-key: prx-…` or `Authorization: Bearer prx-…` (`authenticateKey` in `src/lib/apikeys.ts`).
  After the key, every request runs `checkAccess(userId)`; when refused → `403 permission_error`
  "Your Discord account no longer has access to the closed beta."
- **Errors** (Anthropic style, `src/lib/errors.ts`):
  `{"type":"error","error":{"type":"invalid_request_error","message":"…"}}`.
  Types and statuses: `invalid_request_error` 400, `authentication_error` 401,
  `insufficient_credits_error` 402, `permission_error` 403, `not_found_error` 404,
  `request_too_large` 413, `rate_limit_error` 429, `api_error` 500, `origin_unavailable_error` 503.
- **request-id**: every response carries a `request-id: req_…` header (use `newId("req")`).
- **CORS**: `access-control-allow-origin: *`, allow headers `x-api-key, authorization, content-type`,
  methods `GET, POST, OPTIONS`; answer `OPTIONS` with 204. No cookies are read on /v1.
- **Money**: credits are shown as US-dollar strings with two decimals (`"2.57"`), currency `"USD"`.
  Credits are a free closed-beta quota: they cannot be bought, sold, transferred or exchanged.
- Times are ISO 8601 UTC strings. Durations are seconds.

## Pricing

`$1.00` per minute of audio, **per chart** (difficulty), billed by the second, minimum 30 s per
chart, rounded up to the cent (`src/lib/pricing.ts`). Songs up to 8 minutes, files up to 40 MB
(mp3, wav, flac, ogg, m4a). Each new user starts with a one-time `$30.00` beta grant (`$10.00` for accounts granted before 2026-11-30). Failed or
cancelled jobs are refunded in full. One job in progress per user at a time.

Example: a 2:34 (154.2 s) song, MASTER only → 155 s → `$2.59`. MASTER + Re:MASTER → `$5.18`.

## Endpoints

### `GET /v1/models`

```json
{
  "object": "list",
  "data": [{
    "id": "mpr-2.0",
    "object": "model",
    "name": "MPR 2.0",
    "description": "MPR Aria 2.0 (when notes happen) with MPR Sonata 2.0 v2.1 (what and where each note is). Optional HandSim 2.0 reranking.",
    "components": { "aria": "2.0", "sonata": "2.0-v2.1", "handsim": "2.0" },
    "rerank_options": ["none", "handsim2"],
    "default_rerank": "none",
    "difficulties": ["BASIC", "ADVANCED", "EXPERT", "MASTER", "Re:MASTER"],
    "pricing": { "per_audio_minute_per_chart": "1.00", "currency": "USD", "min_billed_seconds": 30 }
  }]
}
```

### `POST /v1/charts` — create a chart job

`multipart/form-data`:

| Field | Required | Notes |
|---|---|---|
| `audio` | yes | the song file |
| `charts` | no | JSON array, e.g. `[{"difficulty":"MASTER","level":13.7},{"difficulty":"Re:MASTER"}]`. `level` optional (defaults: BASIC 5, ADVANCED 8, EXPERT 11.5, MASTER 13.7, Re:MASTER 14.5). Up to 5, no repeats. Default: one MASTER chart. |
| `difficulty` / `level` | no | shorthand for a single chart when `charts` is absent |
| `title`, `artist` | no | default: the file's tags, else the file name |
| `model` | no | default `mpr-2.0` |
| `rerank` | no | `none` (default) or `handsim2` |
| `seed` | no | non-negative integer |

Response `202` with the chart object (below). The cost is charged at creation.

### `POST /v1/charts/estimate` — price a request without creating it

Same body as create (only `audio` and `charts`/`difficulty`/`level` are read). Response `200`:

```json
{ "object": "estimate", "duration_seconds": 154.23, "billed_seconds": 155,
  "charts": [{ "difficulty": "MASTER", "level": 13.7 }],
  "cost": { "amount": "2.59", "currency": "USD" }, "balance": { "available": "30.00", "currency": "USD" } }
```

### `GET /v1/charts` — list jobs, newest first

Query: `limit` (1–100, default 20), `before` (a chart id, for the next page).
Response: `{ "object": "list", "data": [chart, …], "has_more": false }`.

### `GET /v1/charts/{id}` — one job (synced with the GPU worker on read)

### `POST /v1/charts/{id}/cancel` — cancel a queued or running job (refunded in full)

Returns the chart object. If the job had already finished, it is returned unchanged (a finished
job is not refunded).

### `GET /v1/charts/{id}/content` — download the result

`application/zip` with `maidata.txt` (every requested difficulty) and `track.mp3`. Available for 7
days after the job succeeds. `400 invalid_request_error` before it has succeeded.

### `GET /v1/balance`

```json
{ "object": "balance", "available": "7.41", "currency": "USD",
  "note": "Credits are a free usage quota for the PrisX AI closed beta. They cannot be bought, sold, transferred or exchanged." }
```

## The chart object (`serializeJob` in `src/lib/jobs.ts`)

```json
{
  "id": "chart_0mf3k2a1b9xYz…",
  "object": "chart",
  "status": "running",
  "stage": "Sonata 2.0: MASTER",
  "model": "mpr-2.0",
  "rerank": "none",
  "title": "Cross†Over (feat. LyuU)",
  "artist": "HyuN",
  "filename": "crossover.mp3",
  "duration_seconds": 154.23,
  "charts": [{ "difficulty": "MASTER", "level": 13.7 }],
  "seed": null,
  "cost": { "amount": "2.59", "refunded": "0.00", "currency": "USD" },
  "error": null,
  "result": null,
  "created_at": "2026-11-29T10:00:00.000Z",
  "started_at": "2026-11-29T10:00:05.000Z",
  "finished_at": null
}
```

`status`: `queued` → `running` → `succeeded` | `failed` | `cancelled`. When `succeeded`,
`result` is `{ "url": "https://api.prisx.tech/v1/charts/{id}/content", "bytes": 3389229, "expires_at": "…" }`.
A typical 3-minute song takes a few minutes; poll every 5–10 seconds.
