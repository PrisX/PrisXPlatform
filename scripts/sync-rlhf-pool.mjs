#!/usr/bin/env node
/**
 * Sync pre-generated RLHF clips from disk (`Maiperatorinator-sonata/state/rlhf-pool`)
 * directly into Neon Postgres `rlhf_clip` (idempotent on `origin_clip_id`).
 *
 * Usage: node scripts/sync-rlhf-pool.mjs [poolDir]
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { randomBytes } from "node:crypto";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL not set in .env.local");
  process.exit(1);
}

const poolDir = resolve(process.argv[2] || "C:/Users/owenl/C/Projects/Maiperatorinator-sonata/state/rlhf-pool");
if (!existsSync(poolDir)) {
  console.error(`Pool directory not found: ${poolDir}`);
  process.exit(1);
}

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function newId(prefix) {
  let rand = "";
  while (rand.length < 14) {
    for (const b of randomBytes(20)) {
      if (b < 248 && rand.length < 14) rand += ALPHABET[b % 62];
    }
  }
  return `${prefix}_${Date.now().toString(36).padStart(9, "0")}${rand}`;
}

const sql = neon(url);
const entries = readdirSync(poolDir, { withFileTypes: true }).filter((e) => e.isDirectory());
let scanned = 0;
let inserted = 0;

for (const entry of entries) {
  const dir = join(poolDir, entry.name);
  const metaPath = join(dir, "clip.json");
  const audioPath = join(dir, "clip.mp3");
  if (!existsSync(metaPath) || !existsSync(audioPath)) continue;
  const c = JSON.parse(readFileSync(metaPath, "utf8"));
  if (!c?.clip_id) continue;
  scanned += 1;

  const id = newId("clip");
  const rows = await sql`
    INSERT INTO rlhf_clip (
      id, origin_clip_id, song_title, song_artist, song_hash,
      difficulty, level, slot, bpm, first_sec, duration_sec,
      bar_start, bar_end, model_a, model_b, maidata_a, maidata_b,
      snippet_a, snippet_b, header_template, meta_a, meta_b,
      is_calibration, calibration_expected, active
    )
    VALUES (
      ${id}, ${c.clip_id}, ${c.song_title}, ${c.song_artist ?? null}, ${c.song_hash},
      ${c.difficulty}, ${Number(c.level)}, ${Number(c.slot)}, ${Number(c.bpm)},
      ${Number(c.first_sec)}, ${Number(c.duration_sec)},
      ${Number(c.bar_start)}, ${Number(c.bar_end)},
      ${c.model_a}, ${c.model_b}, ${c.maidata_a}, ${c.maidata_b},
      ${c.snippet_a}, ${c.snippet_b}, ${c.header_template},
      ${JSON.stringify(c.meta_a ?? {})}::jsonb,
      ${JSON.stringify(c.meta_b ?? {})}::jsonb,
      ${Boolean(c.is_calibration)}, ${c.calibration_expected ?? null}, true
    )
    ON CONFLICT (origin_clip_id) DO NOTHING
    RETURNING id
  `;
  if (rows.length > 0) inserted += 1;
}

const [{ n }] = await sql`SELECT count(*)::int AS n FROM rlhf_clip WHERE active = true`;
console.log(JSON.stringify({ poolDir, scanned, inserted, totalActive: Number(n) }, null, 2));
