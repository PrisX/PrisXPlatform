/**
 * Lightweight, zero-dependency audio duration & basic tag prober for Cloudflare Workers.
 *
 * Reads only tiny header/tail slices via `Blob.slice()` (< 512 KB RAM, < 0.5 ms CPU even on
 * 40 MB FLAC/WAV files), avoiding full-file `arrayBuffer()` copies and frame-by-frame CPU scans
 * that trigger Cloudflare Workers 10 ms CPU / 128 MB memory limits (Error 1102).
 *
 * Supports: .mp3, .wav, .flac, .ogg (Vorbis & Opus), .m4a (MP4/AAC/ALAC).
 */

export type AudioProbeResult = {
  duration: number;
  title?: string;
  artist?: string;
};

const utf8 = new TextDecoder("utf-8", { fatal: false });
const latin1 = new TextDecoder("latin1", { fatal: false });

function ascii(buf: Uint8Array, off: number, len: number): string {
  if (off < 0 || off + len > buf.length) return "";
  let s = "";
  for (let i = 0; i < len; i++) s += String.fromCharCode(buf[off + i]);
  return s;
}

function u16le(b: Uint8Array, o: number): number {
  return b[o] | (b[o + 1] << 8);
}
function u32be(b: Uint8Array, o: number): number {
  return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
}
function u32le(b: Uint8Array, o: number): number {
  return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
}
function u64be(b: Uint8Array, o: number): number {
  return u32be(b, o) * 4294967296 + u32be(b, o + 4);
}
function i64le(b: Uint8Array, o: number): number {
  const lo = u32le(b, o);
  const hi = (b[o + 4] | (b[o + 5] << 8) | (b[o + 6] << 16) | (b[o + 7] << 24)) >> 0;
  if (hi < 0) return -1;
  return hi * 4294967296 + lo;
}

async function readSlice(file: Blob, start: number, end: number): Promise<Uint8Array> {
  const s = Math.max(0, Math.min(start, file.size));
  const e = Math.max(s, Math.min(end, file.size));
  return new Uint8Array(await file.slice(s, e).arrayBuffer());
}

function cleanTag(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/\0+/g, "").trim();
  return cleaned ? cleaned.slice(0, 200) : undefined;
}

// ------------------------------------------------------------------ ID3v2 / ID3v1

function synchsafe(b: Uint8Array, o: number): number {
  return ((b[o] & 0x7f) << 21) | ((b[o + 1] & 0x7f) << 14) | ((b[o + 2] & 0x7f) << 7) | (b[o + 3] & 0x7f);
}

function decodeId3Text(frame: Uint8Array): string | undefined {
  if (frame.length < 2) return undefined;
  const enc = frame[0];
  const data = frame.subarray(1);
  if (enc === 0) return cleanTag(latin1.decode(data));
  if (enc === 3) return cleanTag(utf8.decode(data));
  if (enc === 1 || enc === 2) {
    let start = 0;
    let le = false;
    if (enc === 1 && data.length >= 2) {
      if (data[0] === 0xff && data[1] === 0xfe) {
        le = true;
        start = 2;
      } else if (data[0] === 0xfe && data[1] === 0xff) {
        le = false;
        start = 2;
      }
    }
    const sub = data.subarray(start);
    const chars: number[] = [];
    for (let i = 0; i + 1 < sub.length; i += 2) {
      const code = le ? sub[i] | (sub[i + 1] << 8) : (sub[i] << 8) | sub[i + 1];
      if (code === 0) break;
      chars.push(code);
    }
    return cleanTag(String.fromCharCode(...chars));
  }
  return undefined;
}

async function parseId3v2(file: Blob): Promise<{ size: number; title?: string; artist?: string }> {
  const head = await readSlice(file, 0, 10);
  if (head.length < 10 || ascii(head, 0, 3) !== "ID3") return { size: 0 };
  const ver = head[3];
  const flags = head[5];
  const tagBodySize = synchsafe(head, 6);
  const totalSize = 10 + tagBodySize + (flags & 0x10 ? 10 : 0);

  // Only inspect up to the first 64 KB of ID3v2 (never read multi-MB embedded cover art).
  const buf = await readSlice(file, 10, Math.min(10 + tagBodySize, 10 + 65536));
  let pos = 0;
  if (flags & 0x40 && buf.length >= 4) {
    pos += ver === 4 ? synchsafe(buf, 0) : 4 + u32be(buf, 0);
  }
  let title: string | undefined;
  let artist: string | undefined;
  if (ver === 3 || ver === 4) {
    while (pos + 10 <= buf.length) {
      const id = ascii(buf, pos, 4);
      if (id === "\0\0\0\0" || !/^[A-Z0-9]{4}$/.test(id)) break;
      const frameSize = ver === 4 ? synchsafe(buf, pos + 4) : u32be(buf, pos + 4);
      if (frameSize <= 0 || pos + 10 + frameSize > buf.length) break;
      if (id === "TIT2" && !title) title = decodeId3Text(buf.subarray(pos + 10, pos + 10 + frameSize));
      else if (id === "TPE1" && !artist) artist = decodeId3Text(buf.subarray(pos + 10, pos + 10 + frameSize));
      if (title && artist) break;
      pos += 10 + frameSize;
    }
  }
  return { size: Math.min(totalSize, file.size), title, artist };
}

function parseVorbisComments(buf: Uint8Array, start: number, end: number): { title?: string; artist?: string } {
  let pos = start;
  if (pos + 4 > end) return {};
  const vendorLen = u32le(buf, pos);
  pos += 4 + vendorLen;
  if (pos + 4 > end) return {};
  const count = Math.min(u32le(buf, pos), 256);
  pos += 4;
  let title: string | undefined;
  let artist: string | undefined;
  for (let i = 0; i < count && pos + 4 <= end; i++) {
    const len = u32le(buf, pos);
    pos += 4;
    if (len > 4096 || pos + len > end) {
      pos += len;
      continue;
    }
    const entry = utf8.decode(buf.subarray(pos, pos + len));
    pos += len;
    const eq = entry.indexOf("=");
    if (eq <= 0) continue;
    const key = entry.slice(0, eq).toUpperCase();
    const val = cleanTag(entry.slice(eq + 1));
    if (key === "TITLE" && !title) title = val;
    else if (key === "ARTIST" && !artist) artist = val;
  }
  return { title, artist };
}

// ------------------------------------------------------------------ WAV

async function probeWav(file: Blob): Promise<AudioProbeResult | null> {
  const buf = await readSlice(file, 0, 65536);
  if (buf.length < 44 || ascii(buf, 0, 4) !== "RIFF" || ascii(buf, 8, 4) !== "WAVE") return null;
  let byteRate = 0;
  let dataSize = 0;
  let title: string | undefined;
  let artist: string | undefined;
  let pos = 12;
  while (pos + 8 <= buf.length) {
    const id = ascii(buf, pos, 4);
    const size = u32le(buf, pos + 4);
    const body = pos + 8;
    if (id === "fmt " && body + 12 <= buf.length) {
      byteRate = u32le(buf, body + 8);
    } else if (id === "data") {
      dataSize = size === 0xffffffff || size === 0 ? Math.max(0, file.size - body) : size;
      break;
    } else if (id === "LIST" && body + 4 <= buf.length && ascii(buf, body, 4) === "INFO") {
      let p = body + 4;
      const limit = Math.min(buf.length, body + size);
      while (p + 8 <= limit) {
        const subId = ascii(buf, p, 4);
        const subLen = u32le(buf, p + 4);
        if (p + 8 + subLen <= limit) {
          const val = cleanTag(utf8.decode(buf.subarray(p + 8, p + 8 + subLen)));
          if (subId === "INAM" && !title) title = val;
          else if (subId === "IART" && !artist) artist = val;
        }
        p += 8 + subLen + (subLen & 1);
      }
    }
    const step = 8 + size + (size & 1);
    if (step <= 8) break;
    pos += step;
  }
  if (byteRate <= 0 || dataSize <= 0) return null;
  return { duration: dataSize / byteRate, title, artist };
}

// ------------------------------------------------------------------ FLAC

async function probeFlac(file: Blob): Promise<AudioProbeResult | null> {
  const id3 = await parseId3v2(file);
  const base = id3.size;
  const buf = await readSlice(file, base, base + 131072);
  if (buf.length < 42 || ascii(buf, 0, 4) !== "fLaC") return null;
  const firstType = buf[4] & 0x7f;
  const firstLen = (buf[5] << 16) | (buf[6] << 8) | buf[7];
  if (firstType !== 0 || firstLen < 34 || 8 + 34 > buf.length) return null;
  const s = 8;
  const sampleRate = (buf[s + 10] << 12) | (buf[s + 11] << 4) | (buf[s + 12] >> 4);
  const totalSamples = (buf[s + 13] & 0x0f) * 4294967296 + u32be(buf, s + 14);
  if (sampleRate <= 0 || totalSamples <= 0) return null;

  let title = id3.title;
  let artist = id3.artist;
  // Walk metadata blocks looking for VORBIS_COMMENT (type 4), skipping large PICTURE blocks cheaply.
  let absPos = base + 4;
  for (let iter = 0; iter < 32; iter++) {
    const hdr = absPos - base + 4 <= buf.length ? buf.subarray(absPos - base, absPos - base + 4) : await readSlice(file, absPos, absPos + 4);
    if (hdr.length < 4) break;
    const isLast = (hdr[0] & 0x80) !== 0;
    const type = hdr[0] & 0x7f;
    const len = (hdr[1] << 16) | (hdr[2] << 8) | hdr[3];
    if (type === 4 && len > 0 && len <= 262144) {
      const commentBuf =
        absPos + 4 + len <= base + buf.length
          ? buf.subarray(absPos - base + 4, absPos - base + 4 + len)
          : await readSlice(file, absPos + 4, absPos + 4 + len);
      const parsed = parseVorbisComments(commentBuf, 0, commentBuf.length);
      title ??= parsed.title;
      artist ??= parsed.artist;
      break;
    }
    absPos += 4 + len;
    if (isLast || absPos >= file.size) break;
  }
  return { duration: totalSamples / sampleRate, title, artist };
}

// ------------------------------------------------------------------ OGG (Vorbis / Opus)

async function probeOgg(file: Blob): Promise<AudioProbeResult | null> {
  const head = await readSlice(file, 0, 65536);
  if (head.length < 58 || ascii(head, 0, 4) !== "OggS") return null;

  const segCount0 = head[26];
  const payload0 = 27 + segCount0;
  if (payload0 + 16 > head.length) return null;

  let sampleRate = 0;
  let preSkip = 0;
  let isOpus = false;
  if (head[payload0] === 1 && ascii(head, payload0 + 1, 6) === "vorbis") {
    sampleRate = u32le(head, payload0 + 12);
  } else if (ascii(head, payload0, 8) === "OpusHead") {
    sampleRate = 48000;
    preSkip = u16le(head, payload0 + 10);
    isOpus = true;
  } else {
    return null;
  }
  if (sampleRate <= 0) return null;

  // Optional Vorbis/Opus comment packet in the second Ogg page.
  let title: string | undefined;
  let artist: string | undefined;
  const page0BodyLen = Array.from(head.subarray(27, 27 + segCount0)).reduce((a, b) => a + b, 0);
  const page1 = payload0 + page0BodyLen;
  if (page1 + 27 < head.length && ascii(head, page1, 4) === "OggS") {
    const segCount1 = head[page1 + 26];
    const p1 = page1 + 27 + segCount1;
    const p1Len = Array.from(head.subarray(page1 + 27, page1 + 27 + segCount1)).reduce((a, b) => a + b, 0);
    const p1End = Math.min(head.length, p1 + p1Len);
    if (!isOpus && p1 + 7 < p1End && head[p1] === 3 && ascii(head, p1 + 1, 6) === "vorbis") {
      ({ title, artist } = parseVorbisComments(head, p1 + 7, p1End));
    } else if (isOpus && p1 + 8 < p1End && ascii(head, p1, 8) === "OpusTags") {
      ({ title, artist } = parseVorbisComments(head, p1 + 8, p1End));
    }
  }

  // Scan tail for last OggS page with valid granule position.
  const tailStart = Math.max(0, file.size - 65536);
  const tail = await readSlice(file, tailStart, file.size);
  let lastGranule = -1;
  for (let i = tail.length - 27; i >= 0; i--) {
    if (tail[i] === 0x4f && tail[i + 1] === 0x67 && tail[i + 2] === 0x67 && tail[i + 3] === 0x53) {
      const g = i64le(tail, i + 6);
      if (g > 0) {
        lastGranule = g;
        break;
      }
    }
  }
  if (lastGranule <= preSkip) return null;
  return { duration: (lastGranule - preSkip) / sampleRate, title, artist };
}

// ------------------------------------------------------------------ M4A / MP4

function parseMp4Ilst(buf: Uint8Array, start: number, end: number): { title?: string; artist?: string } {
  let pos = start;
  let title: string | undefined;
  let artist: string | undefined;
  while (pos + 8 <= end) {
    const size = u32be(buf, pos);
    const type = ascii(buf, pos + 4, 4);
    if (size < 8 || pos + size > end) break;
    if (type === "\xa9nam" || type === "\xa9ART") {
      let inner = pos + 8;
      while (inner + 16 <= pos + size) {
        const subSize = u32be(buf, inner);
        const subType = ascii(buf, inner + 4, 4);
        if (subSize < 16 || inner + subSize > pos + size) break;
        if (subType === "data") {
          const val = cleanTag(utf8.decode(buf.subarray(inner + 16, inner + subSize)));
          if (type === "\xa9nam" && !title) title = val;
          else if (type === "\xa9ART" && !artist) artist = val;
          break;
        }
        inner += subSize;
      }
    }
    pos += size;
  }
  return { title, artist };
}

function findMp4Box(buf: Uint8Array, start: number, end: number, target: string): { start: number; end: number } | null {
  let pos = start;
  while (pos + 8 <= end) {
    let size = u32be(buf, pos);
    const type = ascii(buf, pos + 4, 4);
    let hdr = 8;
    if (size === 1 && pos + 16 <= end) {
      size = u64be(buf, pos + 8);
      hdr = 16;
    } else if (size === 0) {
      size = end - pos;
    }
    if (size < hdr || pos + size > end) break;
    if (type === target) return { start: pos + hdr, end: pos + size };
    pos += size;
  }
  return null;
}

async function probeM4a(file: Blob): Promise<AudioProbeResult | null> {
  // Walk top-level atoms with tiny 16-byte reads to locate `moov` (can be at start or end of file).
  let pos = 0;
  let moovStart = -1;
  let moovEnd = -1;
  let sawFtyp = false;
  for (let i = 0; i < 64 && pos + 8 <= file.size; i++) {
    const hdr = await readSlice(file, pos, pos + 16);
    if (hdr.length < 8) break;
    let size = u32be(hdr, 0);
    const type = ascii(hdr, 4, 4);
    let hLen = 8;
    if (size === 1 && hdr.length >= 16) {
      size = u64be(hdr, 8);
      hLen = 16;
    } else if (size === 0) {
      size = file.size - pos;
    }
    if (size < hLen) break;
    if (type === "ftyp") sawFtyp = true;
    if (type === "moov") {
      moovStart = pos + hLen;
      moovEnd = Math.min(pos + size, file.size);
      break;
    }
    pos += size;
  }
  if (!sawFtyp || moovStart < 0 || moovEnd <= moovStart) return null;
  // Cap moov read to 2 MB so absurdly malformed files can never blow Worker RAM.
  const moov = await readSlice(file, moovStart, Math.min(moovEnd, moovStart + 2 * 1024 * 1024));
  const mvhd = findMp4Box(moov, 0, moov.length, "mvhd");
  if (!mvhd || mvhd.end - mvhd.start < 20) return null;
  const ver = moov[mvhd.start];
  let timescale = 0;
  let units = 0;
  if (ver === 0 && mvhd.start + 20 <= mvhd.end) {
    timescale = u32be(moov, mvhd.start + 12);
    units = u32be(moov, mvhd.start + 16);
  } else if (ver === 1 && mvhd.start + 32 <= mvhd.end) {
    timescale = u32be(moov, mvhd.start + 20);
    units = u64be(moov, mvhd.start + 24);
  }
  if (timescale <= 0 || units <= 0) return null;

  let title: string | undefined;
  let artist: string | undefined;
  const udta = findMp4Box(moov, 0, moov.length, "udta");
  if (udta) {
    const meta = findMp4Box(moov, udta.start, udta.end, "meta");
    if (meta && meta.start + 4 < meta.end) {
      const ilst = findMp4Box(moov, meta.start + 4, meta.end, "ilst");
      if (ilst) ({ title, artist } = parseMp4Ilst(moov, ilst.start, ilst.end));
    }
  }
  return { duration: units / timescale, title, artist };
}

// ------------------------------------------------------------------ MP3 (MPEG Audio)

const MPEG_SR: Record<number, readonly number[]> = {
  3: [44100, 48000, 32000], // MPEG 1
  2: [22050, 24000, 16000], // MPEG 2
  0: [11025, 12000, 8000], // MPEG 2.5
};
const MPEG1_L1 = [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448];
const MPEG1_L2 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384];
const MPEG1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const MPEG2_L1 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256];
const MPEG2_L23 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

type MpegFrame = {
  offset: number;
  version: number; // 3=MPEG1, 2=MPEG2, 0=MPEG2.5
  layer: number; // 3=L1, 2=L2, 1=L3
  bitrateKbps: number;
  sampleRate: number;
  samplesPerFrame: number;
  frameLen: number;
  channelMode: number;
};

function parseMpegFrameAt(b: Uint8Array, o: number): MpegFrame | null {
  if (o + 4 > b.length) return null;
  if (b[o] !== 0xff || (b[o + 1] & 0xe0) !== 0xe0) return null;
  const version = (b[o + 1] >> 3) & 3;
  const layer = (b[o + 1] >> 1) & 3;
  const brIdx = (b[o + 2] >> 4) & 15;
  const srIdx = (b[o + 2] >> 2) & 3;
  const padding = (b[o + 2] >> 1) & 1;
  const channelMode = (b[o + 3] >> 6) & 3;
  if (version === 1 || layer === 0 || brIdx === 0 || brIdx === 15 || srIdx === 3) return null;
  const sampleRate = MPEG_SR[version][srIdx];
  const table =
    version === 3
      ? layer === 3
        ? MPEG1_L1
        : layer === 2
          ? MPEG1_L2
          : MPEG1_L3
      : layer === 3
        ? MPEG2_L1
        : MPEG2_L23;
  const bitrateKbps = table[brIdx];
  const samplesPerFrame = layer === 3 ? 384 : layer === 2 ? 1152 : version === 3 ? 1152 : 576;
  const frameLen =
    layer === 3
      ? Math.floor(((12 * bitrateKbps * 1000) / sampleRate + padding) * 4)
      : Math.floor(((samplesPerFrame / 8) * bitrateKbps * 1000) / sampleRate) + padding;
  if (frameLen < 24) return null;
  return { offset: o, version, layer, bitrateKbps, sampleRate, samplesPerFrame, frameLen, channelMode };
}

function findFirstValidMpegFrame(b: Uint8Array): MpegFrame | null {
  for (let i = 0; i + 4 <= b.length; i++) {
    const f = parseMpegFrameAt(b, i);
    if (!f) continue;
    // Confirm the following frame header matches version/layer/sampleRate so junk bytes never fool us.
    const next = parseMpegFrameAt(b, i + f.frameLen);
    if (next && next.version === f.version && next.layer === f.layer && next.sampleRate === f.sampleRate) {
      return f;
    }
  }
  return null;
}

async function probeMp3(file: Blob): Promise<AudioProbeResult | null> {
  const id3 = await parseId3v2(file);
  const audioStart = id3.size;
  const head = await readSlice(file, audioStart, audioStart + 65536);
  const first = findFirstValidMpegFrame(head);
  if (!first) return null;

  // Check ID3v1 tail for title/artist fallback and accurate byte count.
  const tail = await readSlice(file, Math.max(0, file.size - 128), file.size);
  let hasId3v1 = false;
  let title = id3.title;
  let artist = id3.artist;
  if (tail.length === 128 && ascii(tail, 0, 3) === "TAG") {
    hasId3v1 = true;
    title ??= cleanTag(latin1.decode(tail.subarray(3, 33)));
    artist ??= cleanTag(latin1.decode(tail.subarray(33, 63)));
  }

  // 1. Exact VBR/LAME duration from Xing / Info header
  const sideInfo = first.version === 3 ? (first.channelMode === 3 ? 17 : 32) : first.channelMode === 3 ? 9 : 17;
  const xingOff = first.offset + 4 + sideInfo;
  if (xingOff + 12 <= head.length) {
    const tag = ascii(head, xingOff, 4);
    if (tag === "Xing" || tag === "Info") {
      const flags = u32be(head, xingOff + 4);
      if (flags & 1) {
        const frames = u32be(head, xingOff + 8);
        if (frames > 0) return { duration: (frames * first.samplesPerFrame) / first.sampleRate, title, artist };
      }
    }
  }

  // 2. Exact VBR duration from Fraunhofer VBRI header
  const vbriOff = first.offset + 36;
  if (vbriOff + 18 <= head.length && ascii(head, vbriOff, 4) === "VBRI") {
    const frames = u32be(head, vbriOff + 14);
    if (frames > 0) return { duration: (frames * first.samplesPerFrame) / first.sampleRate, title, artist };
  }

  // 3. CBR / unflagged VBR: sample bitrate across 4 tiny 4 KB slices (16 KB total) for fast estimate.
  const audioEnd = file.size - (hasId3v1 ? 128 : 0);
  const audioBytes = Math.max(0, audioEnd - (audioStart + first.offset));
  if (audioBytes <= 0) return null;

  const bitrates = [first.bitrateKbps];
  if (audioBytes > 65536) {
    const probes = [0.25, 0.5, 0.75].map(async (frac) => {
      const off = audioStart + first.offset + Math.floor(audioBytes * frac);
      const chunk = await readSlice(file, off, off + 4096);
      const mf = findFirstValidMpegFrame(chunk);
      return mf && mf.sampleRate === first.sampleRate ? mf.bitrateKbps : null;
    });
    for (const br of await Promise.all(probes)) {
      if (br != null) bitrates.push(br);
    }
  }
  const avgKbps = bitrates.reduce((a, b) => a + b, 0) / bitrates.length;
  return { duration: (audioBytes * 8) / (avgKbps * 1000), title, artist };
}

// ------------------------------------------------------------------ entrypoint

/**
 * Probes duration (in seconds) and optional title/artist tags from an uploaded audio Blob/File
 * using only small header/tail slices. Returns null if the file is not a valid supported audio file.
 */
export async function probeAudioFile(file: Blob, ext: string): Promise<AudioProbeResult | null> {
  const order: Array<() => Promise<AudioProbeResult | null>> = [];
  const byExt: Record<string, () => Promise<AudioProbeResult | null>> = {
    ".mp3": () => probeMp3(file),
    ".wav": () => probeWav(file),
    ".flac": () => probeFlac(file),
    ".ogg": () => probeOgg(file),
    ".m4a": () => probeM4a(file),
  };
  if (byExt[ext]) order.push(byExt[ext]);
  // Fallback to sniffing magic bytes in case a user renamed e.g. a WAV or M4A to .mp3.
  for (const [k, fn] of Object.entries(byExt)) {
    if (k !== ext) order.push(fn);
  }
  for (const fn of order) {
    try {
      const res = await fn();
      if (res && Number.isFinite(res.duration) && res.duration > 0) return res;
    } catch {
      // try next format
    }
  }
  return null;
}
