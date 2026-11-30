#!/usr/bin/env node
/**
 * Build and deploy the Worker without local env files.
 *
 * OpenNext bundles .env, .env.production, .env.local and .env.production.local into the Worker
 * (.open-next/cloudflare/next-env.mjs). Production values live in Worker vars and secrets instead,
 * so this script moves those files aside during the build, puts them back afterwards, and refuses
 * to upload if the bundle still contains any env file value. Usage: node scripts/deploy.mjs [--dry-run]
 */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync } from "node:fs";
import { resolve } from "node:path";

const ENV_FILES = [".env", ".env.production", ".env.local", ".env.production.local"];
const dryRun = process.argv.includes("--dry-run");
const tmp = resolve(".tmp");
mkdirSync(tmp, { recursive: true });
// Native tools here cannot write under %LOCALAPPDATA%\Temp (see scripts/local-tmp.mjs).
const env = { ...process.env, TMP: tmp, TEMP: tmp, TMPDIR: tmp };
const run = (cmd) => execSync(cmd, { stdio: "inherit", env });

// Values that must never reach the bundle: everything in the local env files and the secrets file.
const secretValues = [];
for (const file of [...ENV_FILES, "secrets/production.env"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*[A-Z0-9_]+\s*=\s*(.+?)\s*$/);
    if (m && m[1].length >= 12) secretValues.push(m[1]);
  }
}

const moved = [];
try {
  for (const file of ENV_FILES) {
    if (existsSync(file)) {
      renameSync(file, `${file}.deploy-hidden`);
      moved.push(file);
    }
  }
  run("npx opennextjs-cloudflare build");
} finally {
  for (const file of moved) renameSync(`${file}.deploy-hidden`, file);
}

const bundled = readFileSync(".open-next/cloudflare/next-env.mjs", "utf8");
const leaks = secretValues.filter((v) => bundled.includes(v));
if (leaks.length) {
  console.error(`Refusing to deploy: ${leaks.length} local env value(s) found in the Worker bundle.`);
  process.exit(1);
}
console.log("Bundle check: no local env values in next-env.mjs.");

run(dryRun ? "npx wrangler deploy --dry-run --outdir .open-next/dry" : "npx opennextjs-cloudflare deploy");
