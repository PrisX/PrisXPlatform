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

// Tiny 8-second 440Hz/554Hz gentle pulse WAV for local RLHF player testing without GPU.
function makeMockWav(seconds = 8, sampleRate = 22050) {
  const numSamples = seconds * sampleRate;
  const dataBytes = numSamples * 2;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const beatEnv = Math.exp(-((t % 0.375) * 9));
    const s = Math.sin(2 * Math.PI * 440 * t) * beatEnv * 0.25;
    buf.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  return buf;
}
const MOCK_WAV_AUDIO = makeMockWav(8);
const MOCK_HEADER = "&title=Mock Chorus Clip\n&artist=PrisX Dev\n&wholebpm=160.00\n&first=1.000000\n&smsg=Mock RLHF Clip\n&lv_5=14\n&des_5=Mock";
const MOCK_SNIP_A = "(160){8}\n1,2,3,4,5,6,7,8,\n1-5[4:1],,8-4[4:1],,2/7,,3/6,,\n1,8,2,7,3,6,4,5,\n1b/8b,,,,\nE";
const MOCK_SNIP_B = "(160){8}\n8,7,6,5,4,3,2,1,\n8^3[4:1],,1^6[4:1],,2,7,3,6,\n4/5,,3/6,,2/7,,1/8,,\n1-4[4:1]/8-5[4:1],,,,\nE";
const MOCK_RLHF_CLIPS = [
  {
    clip_id: "mock_clip_001",
    song_title: "Mock Chorus Clip",
    song_artist: "PrisX Dev",
    song_hash: "mockhash001",
    difficulty: "MASTER",
    level: 14.0,
    slot: 5,
    bpm: 160,
    first_sec: 1.0,
    duration_sec: 8.0,
    bar_start: 16,
    bar_end: 20,
    model_a: "sonata-4.1-sft",
    model_b: "sonata-4.1",
    maidata_a: `${MOCK_HEADER}\n&inote_5=${MOCK_SNIP_A}\n`,
    maidata_b: `${MOCK_HEADER}\n&inote_5=${MOCK_SNIP_B}\n`,
    snippet_a: MOCK_SNIP_A,
    snippet_b: MOCK_SNIP_B,
    header_template: MOCK_HEADER,
    meta_a: { notes: 24, hs3_awk: 0.25, hs3_inf: 0 },
    meta_b: { notes: 22, hs3_awk: 0.34, hs3_inf: 0 },
    is_calibration: false,
    calibration_expected: null,
  },
];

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
  const stages = ["Timing", "Aria 4.1: onsets", ...job.options.charts.map((c) => `Sonata 4.1 SFT: ${c.difficulty}`)];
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
        models: ["sonata-4.1-sft", "sonata-4.1"],
        default_model: "sonata-4.1-sft",
      });
    }

    if (req.method === "GET" && path === "/rlhf/status") {
      return send(res, 200, {
        pool_dir: "mock/rlhf-pool",
        songs_dir: "mock/songs",
        songs_configured: true,
        songs_count: 2,
        clip_count: MOCK_RLHF_CLIPS.length,
        refilling: false,
      });
    }

    if (req.method === "GET" && path === "/rlhf/pool") {
      return send(res, 200, {
        status: {
          pool_dir: "mock/rlhf-pool",
          songs_dir: "mock/songs",
          songs_configured: true,
          songs_count: 2,
          clip_count: MOCK_RLHF_CLIPS.length,
          refilling: false,
        },
        clips: MOCK_RLHF_CLIPS,
      });
    }

    const clipAudioMatch = /^\/rlhf\/clips\/([^/]+)\/audio$/.exec(path);
    if (req.method === "GET" && clipAudioMatch) {
      return send(res, 200, MOCK_WAV_AUDIO, "audio/wav");
    }

    if (req.method === "POST" && path === "/rlhf/validate-edit") {
      const body = JSON.parse((await readBody(req)).toString("utf8"));
      const txt = String(body.maidata || "");
      const notes = (txt.match(/[1-8]/g) || []).length;
      return send(res, 200, {
        ok: notes >= 4,
        error: notes >= 4 ? null : "Chart must contain at least 4 notes.",
        note_count: notes,
        onset_count: Math.max(1, Math.floor(notes * 0.75)),
        slide_count: (txt.match(/[-<>^pqvszw]/g) || []).length,
        infeasible: 0,
        overload: 0,
        awkward_mean: 0.28,
        strict_defects: 0,
        warnings: [],
      });
    }

    if (req.method === "POST" && path === "/rlhf/generate-one") {
      const id = `mock_clip_${randomUUID().slice(0, 8)}`;
      const fresh = { ...MOCK_RLHF_CLIPS[0], clip_id: id, song_title: `Live Mock Clip (${id.slice(-4)})` };
      MOCK_RLHF_CLIPS.push(fresh);
      return send(res, 200, { ok: true, clip: fresh });
    }

    if (req.method === "POST" && path === "/rlhf/pool/refill") {
      return send(res, 202, { started: true, refilling: false, count: MOCK_RLHF_CLIPS.length, bars: 4 });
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
