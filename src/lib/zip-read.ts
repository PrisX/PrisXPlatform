/**
 * Minimal client-side ZIP reader for finished chart zips (`maidata.txt`, `track.mp3`, optional
 * `bg.*` cover art and `pv.*` background video). Supports STORE (0) and DEFLATE (8) using the
 * browser's built-in `DecompressionStream("deflate-raw")` with zero external dependencies.
 */

export type ExtractedChartZip = {
  maidata: string;
  audioBuffer: ArrayBuffer;
  audioMime: string;
  audioName: string;
  bgBuffer?: ArrayBuffer | null;
  bgMime?: string | null;
  bgName?: string | null;
  videoBuffer?: ArrayBuffer | null;
  videoMime?: string | null;
  videoName?: string | null;
};

const AUDIO_MIME: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".flac": "audio/flac",
  ".m4a": "audio/mp4",
};

const IMAGE_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

const VIDEO_MIME: Record<string, string> = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

function findEocd(view: DataView): number {
  const minOffset = Math.max(0, view.byteLength - 65557);
  for (let i = view.byteLength - 22; i >= minOffset; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      return i;
    }
  }
  return -1;
}

async function inflateRaw(compressed: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === "undefined") {
    throw new Error("This browser does not support built-in zip decompression.");
  }
  // Stream through Response + Blob so reading and writing run concurrently (avoids backpressure deadlock on multi-MB MP3s).
  const copy = new Uint8Array(compressed.byteLength);
  copy.set(compressed);
  const decompressed = new Blob([copy]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(decompressed).arrayBuffer());
}

export async function extractChartZip(buffer: ArrayBuffer): Promise<ExtractedChartZip> {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  const eocdOffset = findEocd(view);
  if (eocdOffset < 0) {
    throw new Error("Invalid chart zip archive.");
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const centralOffset = view.getUint32(eocdOffset + 16, true);
  const decoder = new TextDecoder("utf-8");

  let maidataBytes: Uint8Array | null = null;
  let audioBytes: Uint8Array | null = null;
  let audioName = "track.mp3";
  let audioMime = "audio/mpeg";
  let bgBytes: Uint8Array | null = null;
  let bgName: string | null = null;
  let bgMime: string | null = null;
  let videoBytes: Uint8Array | null = null;
  let videoName: string | null = null;
  let videoMime: string | null = null;

  let pos = centralOffset;
  for (let i = 0; i < totalEntries; i++) {
    if (pos + 46 > bytes.byteLength || view.getUint32(pos, true) !== 0x02014b50) {
      break;
    }
    const method = view.getUint16(pos + 10, true);
    const compSize = view.getUint32(pos + 20, true);
    const nameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const localHeaderOffset = view.getUint32(pos + 42, true);

    const rawName = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    const baseName = rawName.split("/").pop()?.toLowerCase() ?? "";
    pos += 46 + nameLen + extraLen + commentLen;

    const isMaidata = baseName === "maidata.txt";
    const audioExt = Object.keys(AUDIO_MIME).find((ext) => baseName.endsWith(ext));
    const isTrack = Boolean(audioExt && (baseName.startsWith("track") || !audioBytes));
    const imgExt = Object.keys(IMAGE_MIME).find((ext) => baseName.endsWith(ext));
    const isBg = Boolean(imgExt && (baseName.startsWith("bg") || baseName.startsWith("jacket") || !bgBytes));
    const vidExt = Object.keys(VIDEO_MIME).find((ext) => baseName.endsWith(ext));
    const isVid = Boolean(vidExt && (baseName.startsWith("pv") || baseName.startsWith("bg") || !videoBytes));

    if (!isMaidata && !isTrack && !isBg && !isVid) continue;

    if (localHeaderOffset + 30 > bytes.byteLength || view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
      throw new Error(`Corrupt zip entry: ${rawName}`);
    }
    const localNameLen = view.getUint16(localHeaderOffset + 26, true);
    const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const rawSlice = bytes.subarray(dataStart, dataStart + compSize);

    let extracted: Uint8Array;
    if (method === 0) {
      extracted = new Uint8Array(rawSlice.byteLength);
      extracted.set(rawSlice);
    } else if (method === 8) {
      extracted = await inflateRaw(rawSlice);
    } else {
      throw new Error(`Unsupported zip compression method (${method}) for ${rawName}.`);
    }

    if (isMaidata) {
      maidataBytes = extracted;
    } else if (isTrack && audioExt) {
      audioBytes = extracted;
      audioName = rawName.split("/").pop() || "track.mp3";
      audioMime = AUDIO_MIME[audioExt];
    } else if (isBg && imgExt) {
      bgBytes = extracted;
      bgName = rawName.split("/").pop() || `bg${imgExt}`;
      bgMime = IMAGE_MIME[imgExt];
    } else if (isVid && vidExt) {
      videoBytes = extracted;
      videoName = rawName.split("/").pop() || `pv${vidExt}`;
      videoMime = VIDEO_MIME[vidExt];
    }
  }

  if (!maidataBytes) {
    throw new Error("Chart zip is missing maidata.txt.");
  }
  if (!audioBytes) {
    throw new Error("Chart zip is missing the audio track.");
  }

  const sliceBuf = (arr: Uint8Array) =>
    arr.buffer.slice(arr.byteOffset, arr.byteOffset + arr.byteLength) as ArrayBuffer;

  return {
    maidata: decoder.decode(maidataBytes),
    audioBuffer: sliceBuf(audioBytes),
    audioMime,
    audioName,
    bgBuffer: bgBytes ? sliceBuf(bgBytes) : null,
    bgMime,
    bgName,
    videoBuffer: videoBytes ? sliceBuf(videoBytes) : null,
    videoMime,
    videoName,
  };
}
