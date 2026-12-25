# Well of Sorrow: state for a fresh session
- Done and committed: guide, research, map, tools (f62deb6, 98b56cc). Reviewer findings are applied. Only open point: not tested in game.
- All facts, sources and rejected layouts: `well_of_sorrow.md`. Start there, not in the logs.
- The first session is over 300k tokens. Corrections go to a fresh one.
- Change positions: edit `P` and `SPOT2` in `tools/sorrow_check.mjs`, run `node tools/sorrow_check.mjs` (closest pair must be 11+ yd).
- Redraw: `node tools/draw_sorrow.mjs out.html`, headless Edge screenshot at 1740x900, look at the picture.
- More logs: `tools/sorrow_logs.js` (its header explains the use). The saved file passed a syntax check only. The same functions ran in the browser, but the file was not pasted as a whole.
- Lines proposed for `_RAID_GUIDE_ARCH.md` and `CLAUDE.md` are proposed, not decided. They are in this session's report to the main agent:
  1. Read ordinary raids too: filter the ranking to a small server or region.
  2. Read the wipes in the same reports: the first 4 deaths show what must be bold.
  3. Count shared resources: supply against need for the whole fight, also with one wasted each time.
