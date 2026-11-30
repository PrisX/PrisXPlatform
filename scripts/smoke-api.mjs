#!/usr/bin/env node
// End-to-end check of the public API. Usage:
//   PRISX_API_KEY=prx-... [API_URL=http://localhost:3000] node scripts/smoke-api.mjs path/to/song.mp3 [MASTER,Re:MASTER]
import { readFile } from "node:fs/promises";
import { basename } from "node:path";

const API = (process.env.API_URL || "http://localhost:3000").replace(/\/+$/, "");
const KEY = process.env.PRISX_API_KEY;
const [audioPath, difficulties = "MASTER"] = process.argv.slice(2);
if (!KEY || !audioPath) {
  console.error("Usage: PRISX_API_KEY=prx-... node scripts/smoke-api.mjs <audio file> [MASTER,Re:MASTER]");
  process.exit(2);
}

const headers = { "x-api-key": KEY };
const summary = [];

async function call(method, path, body) {
  const response = await fetch(`${API}${path}`, { method, headers, body });
  const requestId = response.headers.get("request-id");
  if (!requestId) throw new Error(`${method} ${path}: no request-id header`);
  return response;
}

async function json(method, path, body) {
  const response = await call(method, path, body);
  const data = await response.json();
  if (!response.ok) throw new Error(`${method} ${path} -> ${response.status} ${JSON.stringify(data)}`);
  return data;
}

function form() {
  return bytes.then((buf) => {
    const f = new FormData();
    f.append("audio", new Blob([buf]), basename(audioPath));
    f.append("charts", JSON.stringify(difficulties.split(",").map((difficulty) => ({ difficulty: difficulty.trim() }))));
    return f;
  });
}

const bytes = readFile(audioPath);

const models = await json("GET", "/v1/models");
summary.push(`models: ${models.data.map((m) => m.id).join(", ")}`);

const before = await json("GET", "/v1/balance");
summary.push(`balance before: $${before.available}`);

const estimate = await json("POST", "/v1/charts/estimate", await form());
summary.push(`estimate: ${estimate.duration_seconds}s audio, ${estimate.billed_seconds}s billed, $${estimate.cost.amount}`);

let job = await json("POST", "/v1/charts", await form());
summary.push(`created: ${job.id} (cost $${job.cost.amount})`);

const started = Date.now();
let last = "";
while (!["succeeded", "failed", "cancelled"].includes(job.status)) {
  await new Promise((r) => setTimeout(r, 5000));
  job = await json("GET", `/v1/charts/${job.id}`);
  const line = `${job.status}${job.stage ? ` / ${job.stage}` : ""}`;
  if (line !== last) console.log(`[${Math.round((Date.now() - started) / 1000)}s] ${line}`);
  last = line;
}
summary.push(`finished: ${job.status} after ${Math.round((Date.now() - started) / 1000)}s`);
if (job.status !== "succeeded") {
  console.log(summary.join("\n"));
  throw new Error(`job ${job.status}: ${job.error?.message ?? "no message"} (refunded $${job.cost.refunded})`);
}

const content = await call("GET", `/v1/charts/${job.id}/content`);
if (!content.ok) throw new Error(`content -> ${content.status}`);
const zip = Buffer.from(await content.arrayBuffer());
if (zip.subarray(0, 2).toString("latin1") !== "PK") throw new Error("result is not a zip (no PK header)");
summary.push(`download: ${zip.length} bytes, starts with PK, ${content.headers.get("content-type")}`);

const after = await json("GET", "/v1/balance");
summary.push(`balance after: $${after.available}`);
const list = await json("GET", "/v1/charts?limit=5");
summary.push(`list: ${list.data.length} chart(s), has_more=${list.has_more}`);

console.log("\n" + summary.join("\n"));
console.log("OK");
