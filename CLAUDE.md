# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the project

There is no build, test, or lint tooling. Open `index.html` directly in a browser:

```bash
cmd //c start "" "index.html"   # from the project root, on Windows bash
```

The page is designed to work from `file://` — do not require a local server.

## Architecture

The app is **vanilla JS loaded as plain `<script>` tags**, not ES modules. This is deliberate: ES module imports are blocked by browsers under `file://`, so the project uses globals instead.

- **Script load order in `index.html` is load-bearing**: `game.js` → `ai.js` → `ui.js` → `main.js`. Later files reference globals defined in earlier ones (`Game`, `WIN_LINES`, `pickMove`, `renderBoard`, etc.). When adding a new file, add a `<script>` tag in the correct dependency position.
- Do not introduce `import`/`export` or `type="module"` without also switching to a local server workflow.

### Module responsibilities

- `js/game.js` — pure logic: `Game` class (board, currentPlayer, makeMove, findWinner, reset) and `WIN_LINES` constant. No DOM access.
- `js/ai.js` — `pickMove(board, aiMark)`: win → block → center → random. Reads `WIN_LINES` from `game.js`.
- `js/ui.js` — DOM rendering helpers (`renderBoard`, `setStatus`, `highlightWin`, `disableBoard`). Re-renders the board from scratch each move; uses `lastMoveIndex` to apply the `.placed` pop animation only to the most recent cell.
- `js/main.js` — entry point. Owns all mutable state (the `Game` instance, `score`, `lastMoveIndex`, `lastWinnerCounted`), wires DOM events, and orchestrates the turn loop. AI moves are scheduled via `setTimeout(takeAITurn, 350)` after a human move in vs-ai mode.

### Visual layer

- The cyberpunk parallax background uses three SVG strips in `assets/` (`city-far.svg`, `city-mid.svg`, `city-near.svg`) tiled horizontally on three fixed-position divs in `index.html`. Each layer animates `background-position-x` from 0 to -1200px at a different duration to fake parallax depth — the SVGs are 1200px wide for this reason.
- The 3×3 board uses `grid-template-rows: repeat(3, 1fr)` plus `aspect-ratio: 1/1` on `#board`. Both are required: without explicit row sizing, empty rows collapse and filled rows grow when cells get content.

## Git workflow

- Remote: `https://github.com/Tony940426/Claude-Code-Project-Two` (public).
- Convention: one commit per logical change so individual changes can be reverted. Don't bundle unrelated edits.
