/**
 * Renders the social preview card to public/og.png. Run it by hand after changing the card
 * (`npm run og`) and commit the PNG. It's a static asset, so it costs nothing in the Worker bundle,
 * which is close to the 3 MB free-plan limit (an opengraph-image route would pull Satori and resvg
 * into it). The design follows the PrisX AI landing card (PrisXAI/src/lib/og.tsx); keep the colours
 * and the ring in step with it.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/dist/compiled/@vercel/og/index.node.js";

const SIZE = { width: 1200, height: 630 };
const BG = "#0d0d0c";
const FG = "#ece7dc";
const FG2 = "#a8a296";
const FG3 = "#8f897d";
const BUTTON_HUE = { 1: "#f2a65a", 2: "#7fd88c", 3: "#6fd1d6", 4: "#9b8cf5", 5: "#e58ad6", 6: "#6faef5", 7: "#f2d35a", 8: "#ef6f5f" };
const buttonAngle = (b) => ((22.5 + 45 * (b - 1)) * Math.PI) / 180;

async function fonts() {
  const file = (name) => readFile(path.join(process.cwd(), "assets", "og", name));
  const [sans, sansBold, serif, mono] = await Promise.all([
    file("hanken-grotesk-latin-400-normal.woff"),
    file("hanken-grotesk-latin-600-normal.woff"),
    file("lora-latin-400-normal.woff"),
    file("jetbrains-mono-latin-500-normal.woff"),
  ]);
  return [
    { name: "Sans", data: sans, weight: 400, style: "normal" },
    { name: "Sans", data: sansBold, weight: 600, style: "normal" },
    { name: "Serif", data: serif, weight: 400, style: "normal" },
    { name: "Mono", data: mono, weight: 500, style: "normal" },
  ];
}

/** "Pris", the grid X, "AI", then the product name, as in the console header. */
function Mark(size) {
  const gap = Math.max(1, Math.round(size * 0.04));
  const cell = Math.round((size * 0.7 - gap * 4) / 5);
  const box = cell * 5 + gap * 4;
  const rects = Array.from({ length: 25 }, (_, i) => {
    const r = Math.floor(i / 5);
    const c = i % 5;
    const on = r === c || r === 4 - c;
    return h("rect", { key: i, x: c * (cell + gap), y: r * (cell + gap), width: cell, height: cell, fill: FG, fillOpacity: on ? 1 : 0.14 });
  });
  return h(
    "div",
    { style: { display: "flex", alignItems: "center", fontSize: size, fontWeight: 600, color: FG, letterSpacing: "-0.02em" } },
    h("span", null, "Pris"),
    h("svg", { width: box, height: box, viewBox: `0 0 ${box} ${box}`, style: { marginLeft: size * 0.04 } }, rects),
    h("span", { style: { marginLeft: size * 0.28, fontWeight: 400, color: FG2 } }, "AI"),
    h("span", { style: { marginLeft: size * 0.5, paddingLeft: size * 0.5, borderLeft: `2px solid ${FG3}`, fontWeight: 400, color: FG2 } }, "Platform"),
  );
}

const CHARS = "12345678hb-/,<>^vpqszw12345678";
const STILL = [[8, 0.92], [1, 0.66], [3, 0.8], [6, 0.46], [4, 0.3], [2, 0.56], [7, 0.18], [5, 0.72]];

/** The landing hero's character ring, frozen (same construction as PrisXAI/src/lib/og.tsx). */
function asciiRing(cols, rows, cell) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cx = (cols * cell) / 2;
  const cy = (rows * cell) / 2;
  const r = Math.min(cols * cell, rows * cell) * 0.4;
  const buttons = [1, 2, 3, 4, 5, 6, 7, 8].map((b) => {
    const a = buttonAngle(b);
    return { a, x: cx + r * 1.08 * Math.sin(a), y: cy - r * 1.08 * Math.cos(a) };
  });
  const lane = (b, k) => {
    const a = buttonAngle(b);
    return { x: cx + r * 0.88 * k * Math.sin(a), y: cy - r * 0.88 * k * Math.cos(a) };
  };
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      const x = (col + 0.5) * cell;
      const y = (row + 0.5) * cell;
      const d = Math.hypot(x - cx, y - cy);
      const ang = Math.atan2(x - cx, cy - y);
      let a = rnd() < 0.55 ? 0.09 * (0.4 + rnd()) : 0;
      if (Math.abs(d - r * 1.13) < cell * 0.5) a = 0.8;
      else if (Math.abs(d - r * 1.08) < r * 0.05) a = 0.5;
      else if (Math.abs(d - r * 0.88) < cell * 0.5) a = 0.42;
      else if (d < r * 0.88 && d > r * 0.06) {
        for (const btn of buttons) {
          const da = Math.abs(Math.atan2(Math.sin(ang - btn.a), Math.cos(ang - btn.a)));
          if (da * d < cell * 0.5) a = Math.max(a, 0.16);
        }
      }
      for (const btn of buttons) if (Math.hypot(x - btn.x, y - btn.y) < r * 0.075 + cell * 0.2) a = 1;
      const c = { ch: CHARS[Math.floor(rnd() * CHARS.length)], a };
      for (const [b, k] of STILL) {
        const head = lane(b, k);
        const tail = lane(b, Math.max(0.06, k - 0.3));
        if (Math.hypot(x - head.x, y - head.y) < cell * 2) return { ch: String(b), a: 1, hue: BUTTON_HUE[b] };
        const vx = tail.x - head.x;
        const vy = tail.y - head.y;
        const t = ((x - head.x) * vx + (y - head.y) * vy) / (vx * vx + vy * vy);
        if (t > 0 && t < 1 && Math.hypot(x - (head.x + t * vx), y - (head.y + t * vy)) < cell * 0.7) {
          const lit = 0.85 * (1 - t);
          if (lit > c.a) Object.assign(c, { a: lit, hue: BUTTON_HUE[b] });
        }
      }
      return c;
    }),
  );
}

function Ring(cols, rows, cell) {
  return h(
    "div",
    { style: { display: "flex", flexDirection: "column", fontFamily: "Mono", fontSize: cell * 0.9, lineHeight: 1 } },
    asciiRing(cols, rows, cell).map((line, i) =>
      h(
        "div",
        { key: i, style: { display: "flex", height: cell } },
        line.map((c, j) =>
          h(
            "div",
            { key: j, style: { display: "flex", width: cell, height: cell, alignItems: "center", justifyContent: "center", color: c.hue ?? FG, opacity: c.a } },
            c.a >= 0.03 ? c.ch : "",
          ),
        ),
      ),
    ),
  );
}

const card = h(
  "div",
  { style: { display: "flex", width: "100%", height: "100%", background: BG, fontFamily: "Sans", position: "relative" } },
  h("div", { style: { display: "flex", position: "absolute", left: 640, top: 0 } }, Ring(40, 42, 15)),
  h(
    "div",
    { style: { display: "flex", flexDirection: "column", justifyContent: "space-between", position: "absolute", left: 72, top: 64, bottom: 60, width: 520 } },
    Mark(30),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      h("div", { style: { fontSize: 80, fontWeight: 600, color: FG, letterSpacing: "-0.035em", lineHeight: 1 } }, "Chart a song,"),
      h("div", { style: { fontFamily: "Serif", fontSize: 80, color: FG2, letterSpacing: "-0.02em", lineHeight: 1.15 } }, "with MPR 2.5."),
      h(
        "div",
        { style: { marginTop: 28, fontSize: 25, lineHeight: 1.45, color: FG2 } },
        "The PrisX AI API that turns audio into a maimai DX chart. Closed beta, non-commercial.",
      ),
    ),
    h("div", { style: { fontFamily: "Mono", fontSize: 20, color: FG3 } }, "platform.prisx.tech"),
  ),
);

const png = Buffer.from(await new ImageResponse(card, { ...SIZE, fonts: await fonts() }).arrayBuffer());
await mkdir("public", { recursive: true });
await writeFile("public/og.png", png);
console.log(`public/og.png: ${SIZE.width}x${SIZE.height}, ${(png.length / 1024).toFixed(0)} KB`);
