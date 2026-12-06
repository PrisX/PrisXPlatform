# Origin contract (platform ⇄ MPR)

The platform never runs a model. It forwards each chart job to the **origin**: the MPR service on
the GPU machine, reached through a Cloudflare Tunnel. `scripts/mock-origin.mjs` implements this
contract with fake charts so the platform can be developed without a GPU. `mpr serve` (on the
`sonata` branch of Maiperatorinator) serves the same routes with the real model. The routes are
internal and unversioned: the platform is their only client and moves with them.

## Authentication

Every request carries:

| Header | Value |
|---|---|
| `x-origin-secret` | `ORIGIN_SECRET` (shared between the Worker and the origin; the origin must reject anything else with 401) |
| `CF-Access-Client-Id`, `CF-Access-Client-Secret` | Only when the tunnel hostname is behind Cloudflare Access with a service token |

## Routes

All JSON. Times are seconds. Unknown job ids return `404 {"error": "not_found"}`.

### `GET /health`

```json
{ "ok": true, "busy": false, "queued": 0, "models": ["mpr-3.0", "mpr-2.2", "mpr-2.0"], "default_model": "mpr-3.0" }
```

### `POST /jobs`

`multipart/form-data` with two parts:

- `audio`: the song file as uploaded (mp3, wav, flac, ogg or m4a).
- `options`: a JSON string:

```json
{
  "platform_job_id": "chart_…",
  "model": "mpr-3.0",
  "title": "Song title",
  "artist": "Artist or null",
  "charts": [{ "difficulty": "MASTER", "level": 13.7 }, { "difficulty": "Re:MASTER", "level": 14.5 }],
  "rerank": "none",
  "controls": { "rhythm_mode": "locked", "inner_muri_penalty": 0.55 },
  "seed": null
}
```

- `model` `mpr-3.0` (default) = Aria 4.1 + 4.0 v2 ensemble + Embodied Sonata 3.0 Flagship (98.6M); `mpr-2.2` = Aria Next v3 + Embodied Sonata Next v2; `mpr-2.0` = legacy Aria 2.0 + Sonata 2.0 v2.1.
- `controls` (optional, `mpr-3.0` and `mpr-2.2`): `mpr-3.0` accepts `rhythm_mode` (`locked` | `joint`), `inner_muri_penalty`, `prior_logit_bias`, `type_prior_scale`, `tap_jack_penalty`, `rhythm_temperature`, `climax_gain`, `cfg_scale`, `era`, `version`, `charter`; `mpr-2.2` accepts `prior_logit_bias`, `fine_subdivision_bias`, `prior_gamma`, `rhythm_temperature`, `type_prior_scale`, `tap_jack_penalty`.
- `rerank` is `none` (default for all models) or `handsim2` (`mpr-2.0` only; `mpr-3.0` and `mpr-2.2` have built-in embodied two-hand modeling).
- `difficulty` is one of `BASIC`, `ADVANCED`, `EXPERT`, `MASTER`, `Re:MASTER`; `level` is the target constant (1.0–15.0).

Response `202`:

```json
{ "id": "origin-job-id", "status": "queued", "queue_position": 0 }
```

### `GET /jobs/{id}`

```json
{
  "id": "origin-job-id",
  "status": "running",
  "stage": "Sonata 2.0: MASTER",
  "queue_position": null,
  "error": null
}
```

`status` is one of `queued`, `running`, `succeeded`, `failed`, `cancelled`. `error` is a short,
user-safe message when `failed` (no stack traces or file paths: it is shown to API users).

### `POST /jobs/{id}/cancel`

Stops a queued or running job. Returns the job object (as above). Cancelling a finished job is a
no-op that returns its final state.

### `GET /jobs/{id}/result`

`application/zip` once `succeeded`, otherwise `409`. The zip holds:

- `maidata.txt`: one simai file with every requested difficulty (`&lv_N`, `&des_N`, `&inote_N`).
- `track.mp3`: the audio as the chart is timed to.

The origin should keep results for at least 24 hours; the platform copies each one to KV on first
sight and serves it from there for 7 days.

### `GET /jobs/{id}/log`

Internal, for the platform's admin area only (never forwarded to API users or shown in the
console). The tail of the job's generation log as plain text, up to about 20 KB:

```json
{ "id": "origin-job-id", "log": "…last lines of the generation log…" }
```

`404` for an unknown job. The platform treats any failure (404, offline, a missing route) as
"log not available"; it never retries or caches the log.
