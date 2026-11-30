#!/usr/bin/env node
// Runs a command with TMP/TEMP pointed at ./.tmp. On this Windows machine, native tools
// (esbuild, workerd) are not allowed to write under %LOCALAPPDATA%\Temp, which breaks
// `opennextjs-cloudflare build` and the local Workers runtime. Usage: node scripts/local-tmp.mjs <cmd> [args…]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const tmp = resolve(".tmp");
mkdirSync(tmp, { recursive: true });
// One command string through the shell, so "a && b" works on Windows and POSIX alike.
const command = process.argv.slice(2).join(" ");
const child = spawn(command, {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, TMP: tmp, TEMP: tmp, TMPDIR: tmp },
});
child.on("exit", (code) => process.exit(code ?? 1));
