# Ravus and Darlissa: state for a fresh session
- Done and committed: guide, research, map, tools (first commit fbc9b15). One review was applied. A second review of the fixes was running when this was written: see the git log for whether its findings went in.
- All facts, sources and rejected layouts: `ravus.md`. Start there, not in the logs.
- The first session is over 300k tokens. Corrections go to a fresh one.
- Change positions: edit `tools/ravus_layout.mjs`, run `node tools/ravus_check.mjs` (must end with "all fine").
- Redraw: `node tools/draw_ravus.mjs out.html`, headless Edge screenshot at 1740x900, look at the picture.
- More logs: `tools/ravus_logs.js`. The saved file passed a syntax check only. Read the TRAP line about pools in its header.
- Only open point: not tested in game.
