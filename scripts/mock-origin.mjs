#!/usr/bin/env node
// Mock MPR origin implementing docs/ORIGIN-CONTRACT.md with fake charts (no GPU, no dependencies).
// Env: PORT (18780), ORIGIN_SECRET (dev-origin-secret), MOCK_SECONDS (20), MOCK_FAIL=1 (jobs fail).
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const PORT = Number(process.env.PORT || 18780);
const SECRET = process.env.ORIGIN_SECRET || "dev-origin-secret";
const TOTAL_MS = Number(process.env.MOCK_SECONDS || 20) * 1000;
const FAIL = process.env.MOCK_FAIL === "1";
const SLOT = { BASIC: 2, ADVANCED: 3, EXPERT: 4, MASTER: 5, "Re:MASTER": 6 };

// ---------------------------------------------------------------- multipart

function parseMultipart(buf, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || "");
  if (!m) throw new Error("missing multipart boundary");
  const delim = Buffer.from("--" + (m[1] || m[2]));
  const parts = {};
  let pos = buf.indexOf(delim);
  while (pos !== -1) {
    let start = pos + delim.length;
    if (buf.subarray(start, start + 2).toString() === "--") break;
    if (buf.subarray(start, start + 2).toString() === "\r\n") start += 2;
    const next = buf.indexOf(delim, start);
    if (next === -1) break;
    const part = buf.subarray(start, next - 2); // strip the CRLF before the delimiter
    const split = part.indexOf("\r\n\r\n");
    if (split !== -1) {
      const head = part.subarray(0, split).toString("utf8");
      const name = /name="([^"]*)"/i.exec(head)?.[1];
      const filename = /filename="([^"]*)"/i.exec(head)?.[1];
      if (name) parts[name] = { filename, data: part.subarray(split + 4) };
    }
    pos = next;
  }
  return parts;
}

// ---------------------------------------------------------------- zip (STORE)

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeZip(files) {
  const chunks = [];
  const central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = (Math.max(now.getFullYear() - 1980, 0) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const { name, data } of files) {
    const nameBuf = Buffer.from(name, "utf8");
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(0, 8); // STORE
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBuf, data);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(0, 10);
    cen.writeUInt16LE(dosTime, 12);
    cen.writeUInt16LE(dosDate, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(data.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const centralBuf = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralBuf.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, centralBuf, end]);
}

// ---------------------------------------------------------------- jobs

const jobs = new Map();
const queue = []; // ids waiting, FIFO
let current = null; // running job
let timers = [];

const clean = (s) => String(s ?? "").replace(/[\r\n&]+/g, " ").trim();

function buildMaidata(job) {
  const o = job.options;
  const lines = [
    `&title=${clean(o.title)}`,
    `&artist=${clean(o.artist)}`,
    "&smsg=Mock chart from scripts/mock-origin.mjs — not model output",
    "&first=0",
  ];
  for (const c of o.charts) {
    const n = SLOT[c.difficulty];
    lines.push(`&lv_${n}=${c.level}`, `&des_${n}=${c.difficulty}`, `&inote_${n}=(120){4}1,2,3,4,5,6,7,8,E`);
  }
  return Buffer.from(lines.join("\n") + "\n", "utf8");
}

function view(job) {
  return {
    id: job.id,
    status: job.status,
    stage: job.stage,
    queue_position: job.status === "queued" ? queue.indexOf(job.id) + (current ? 1 : 0) : null,
    error: job.error,
  };
}

function startNext() {
  if (current || queue.length === 0) return;
  const job = jobs.get(queue.shift());
  current = job;
  job.status = "running";
  job.stage = "Timing";
  const stages = ["Timing", "Aria 4.1: onsets", ...job.options.charts.map((c) => `ChoreoBase v2: ${c.difficulty}`)];
  const step = TOTAL_MS / (stages.length + 1);
  stages.forEach((stage, i) => {
    timers.push(setTimeout(() => job.status === "running" && (job.stage = stage), step * i));
  });
  timers.push(setTimeout(() => finish(job), TOTAL_MS));
}

function finish(job) {
  if (job.status !== "running") return;
  if (FAIL) {
    job.status = "failed";
    job.stage = null;
    job.error = "The chart service could not process this song (mock failure).";
  } else {
    job.result = makeZip([
      { name: "maidata.txt", data: buildMaidata(job) },
      { name: "track.mp3", data: job.audio },
    ]);
    job.status = "succeeded";
    job.stage = "Done";
  }
  release(job);
}

function release(job) {
  if (current === job) {
    current = null;
    for (const t of timers) clearTimeout(t);
    timers = [];
  }
  startNext();
}

function cancel(job) {
  if (job.status === "queued") {
    queue.splice(queue.indexOf(job.id), 1);
    job.status = "cancelled";
    job.stage = null;
  } else if (job.status === "running") {
    job.status = "cancelled";
    job.stage = null;
    release(job);
  }
}

// ---------------------------------------------------------------- http

function send(res, status, body, type = "application/json") {
  const payload = Buffer.isBuffer(body) ? body : Buffer.from(JSON.stringify(body));
  res.writeHead(status, { "content-type": type, "content-length": payload.length });
  res.end(payload);
}

const MAX_BODY = 80 * 1024 * 1024;

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error("body too large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

const server = createServer(async (req, res) => {
  try {
    if (req.headers["x-origin-secret"] !== SECRET) return send(res, 401, { error: "unauthorized" });
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname.replace(/\/+$/, "");

    if (req.method === "GET" && path === "/health") {
      return send(res, 200, {
        ok: true,
        busy: current !== null,
        queued: queue.length,
        models: ["mpr-2.5", "mpr-2.5-sft", "mpr-2.2", "mpr-2.0"],
        default_model: "mpr-2.5",
      });
    }

    if (req.method === "POST" && path === "/jobs") {
      const parts = parseMultipart(await readBody(req), req.headers["content-type"]);
      if (!parts.audio || !parts.options) return send(res, 400, { error: "audio and options are required" });
      let options;
      try {
        options = JSON.parse(parts.options.data.toString("utf8"));
      } catch {
        return send(res, 400, { error: "options must be JSON" });
      }
      if (!Array.isArray(options.charts) || options.charts.length === 0 || options.charts.some((c) => !SLOT[c?.difficulty])) {
        return send(res, 400, { error: "options.charts must list valid difficulties" });
      }
      const job = {
        id: randomUUID(),
        status: "queued",
        stage: null,
        error: null,
        options: {
          ...options,
          title: options.title || parts.audio.filename || "Untitled",
          artist: options.artist || "Unknown",
        },
        audio: parts.audio.data,
        result: null,
      };
      jobs.set(job.id, job);
      queue.push(job.id);
      startNext();
      return send(res, 202, { id: job.id, status: job.status, queue_position: view(job).queue_position ?? 0 });
    }

    const m = /^\/jobs\/([^/]+)(?:\/(cancel|result))?$/.exec(path);
    if (m) {
      const job = jobs.get(decodeURIComponent(m[1]));
      if (!job) return send(res, 404, { error: "not_found" });
      if (req.method === "GET" && !m[2]) return send(res, 200, view(job));
      if (req.method === "POST" && m[2] === "cancel") {
        cancel(job);
        return send(res, 200, view(job));
      }
      if (req.method === "GET" && m[2] === "result") {
        if (job.status !== "succeeded") return send(res, 409, { error: "not_ready", status: job.status });
        return send(res, 200, job.result, "application/zip");
      }
    }
    return send(res, 404, { error: "not_found" });
  } catch (error) {
    console.error(error);
    return send(res, 500, { error: "internal" });
  }
});

server.listen(PORT, () => {
  console.log(`mock origin on http://localhost:${PORT} (secret "${SECRET}", ${TOTAL_MS / 1000}s/job, fail=${FAIL})`);
});
