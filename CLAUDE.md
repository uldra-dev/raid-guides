# Raid Guides (WoW Forever, 10-man)

Goal: one boss guide per session, made without the operator. The operator judges the finished guide.

- Read `_RAID_GUIDE_ARCH.md` in full, then `Barrows Deeps/Chillhowl/chillhowl.md` and `chillhowl_map.png` as the example.
- Ignore `Claude session map draft.png`: wrong scale.
- Output per boss: `Barrows Deeps/<Boss>/<boss>.md` and `<boss>_map.png`.

## Run
- `tools/wcl_replay.js`: paste into the built-in browser on a Warcraft Logs page. Set the encounter id at the top.
- `node tools/formation.mjs run`: does the formation fit? `node tools/boss_stops.mjs`: boss stops. Both hold Chillhowl's arena.
- `node tools/draw_chillhowl.mjs out.html`, then a headless Edge screenshot at 1740x900.
- Python is not installed here. Use Node.

## Status
- Chillhowl: remade from 9 logs 2026-12-24. Not yet judged by the operator, not tested in game.
- Elder Tangleclaw: next. Log data confirmed readable (encounter 3486).
