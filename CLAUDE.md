# Raid Guides (WoW Forever, 10-man)

Goal: one boss guide per session, made without the operator. The operator judges the finished guide.

- Read `_RAID_GUIDE_ARCH.md` in full, then `chillhowl_guide.md`, `chillhowl.md` and `chillhowl_map.png` in `Barrows Deeps/Chillhowl/` as the example.
- Ignore `Claude session map draft.png`: wrong scale.
- Output per boss in `Barrows Deeps/<Boss>/`: `<boss>_guide.md` (what the raid reads), `<boss>.md` (research), `<boss>_map.png`.

## Run
- `tools/wcl_replay.js`: paste into the built-in browser on a Warcraft Logs page. Set the encounter id at the top.
- `node tools/formation.mjs run`: does the formation fit? `node tools/boss_stops.mjs`: boss stops. Both hold Chillhowl's arena.
- `node tools/draw_chillhowl.mjs out.html` or `draw_tangleclaw.mjs`, then a headless Edge screenshot at 1740x900.
- Python is not installed here. Use Node.

## Status
- Chillhowl: approved by the operator 2026-12-24. Not tested in game.
- Elder Tangleclaw: made without the operator 2026-12-24. Waiting for the operator's judgement, not tested in game.
- Next: Khalith 3489, Well of Sorrow 3483, Amethrax 3484.
