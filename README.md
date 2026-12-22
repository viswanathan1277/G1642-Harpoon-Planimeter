# G1642 — Harpoon Planimeter

A single-screen 2D arcade planimeter set among sky-whale cloud docks. The player pairs opposite-polarity anchors, then traces a closed orthogonal boundary on a grid. The shoelace formula measures the enclosure in exact cell units.

## Run
No build step or runtime dependencies. Serve the project root with `npm run serve` (or any static HTTP server), then open http://localhost:8080.

## Controls
- Click two opposite-polarity anchors to lock a bridge.
- Click grid joints in order to trace the tether boundary.
- The trace must use adjacent grid joints and return beside its start.
- Press Enter to measure and seal the enclosure.
- Escape cancels the current trace; R restarts the current stage.
- Keyboard alternative: arrow keys move the cursor; Space adds its current grid joint.

## Stages
1. **Calm Cloud Docks** — one bridge, target area 12, generous time and cable slack.
2. **Split-Lane Array** — two bridges, target area 18, less time and tighter cable tolerance.

## Tests
Run `npm test` for the geometry logic checks.

## Implementation
Canvas rendering, input, game state, HUD, level data and geometry are separated under `src/`. GitHub Pages deployment is configured in `.github/workflows/pages.yml`.