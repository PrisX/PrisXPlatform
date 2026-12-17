# Web mai Chart X — Embedded Player Attribution & License Notice

This directory (`public/player/`) contains a trimmed build of **Web mai Chart X** used as an
embedded, isolated chart preview player inside PrisX AI Platform.

- **Upstream project:** [Susuy0725/web-mai-chart-x](https://github.com/Susuy0725/web-mai-chart-x)
- **Author:** Susuy0725 and contributors
- **License:** GNU General Public License v3.0 (see [LICENSE](./LICENSE))

## Upstream Acknowledgments (preserved from Web mai Chart X)

Web mai Chart X builds upon and references the simai / Majdata ecosystem:
- **MajdataViewAlpha** (`LingFeng-bbben/MajdataViewAlpha`)
- **MajdataView** (`LingFeng-bbben/MajdataView`)
- **MajdataPlay** (`LingFeng-bbben/MajdataPlay`)
- **MajdataViewX** (`Susuy0725/MajdataViewX`)

## Modifications for PrisX AI Platform (`?embed=1`)

In accordance with GNU GPL v3.0 Section 5, the following modifications were made to the upstream
Web mai Chart X `_play` module (dated 2026-12-10):
1. Added `?embed=1` mode in `_play/index.html`, `_play/main.css`, and `_play/main.js` to accept
   same-origin `postMessage` chart payloads (`maidata.txt` + audio buffer), support keyboard
   Space / ArrowLeft / ArrowRight playback shortcuts, and hide non-preview chrome (Project Manager,
   Google Drive sync, Settings modal, and AutoPlay mode toggle) while keeping Play/Pause, Restart,
   Timeline scrubbing, Playback speed, Fullscreen, and Difficulty switching.
2. Added `editor.html?embed=1` mode (from upstream `index.html` + `Scripts/main.js`, dated 2026-12-17)
   to embed Web mai Chart X's visual timeline & syntax-highlighted simai editor inside the PrisX
   RLHF Arena via same-origin `postMessage` (`mpr-editor-load`, `mpr-editor-set-mode`,
   `mpr-editor-set-snippet`, `mpr-editor-changed`), hiding project/Drive/extension chrome and
   disabling IndexedDB persistence in embed mode.
3. Trimmed MP4-export-only `Scripts/mediabunny.cjs`, duplicate `.wav` sound files (keeping
   `.ogg`/`.mp3`), and substituted `Inter.ttf` for the `title` `@font-face` rule in `Styles/main.css`
   and `_play/main.css`.
