# Raid Guides (WoW Forever, 10-man)

Goal: one boss guide per session, made without the operator. The done gate decides when a guide is ready for raid. Don't wait for the operator's opinion or ask for approval (operator 2026-12-25). The test is the raid.

**The evidence decides (operator 2026-12-25).** Ask two things: what does the evidence say, and does it agree with itself? If sources disagree, settle that first. A raid boss is a closed system with logs, so evidence works well here. It can still miss deep player tricks: those come from raid feedback.

- Read `_RAID_GUIDE_ARCH.md` in full, then the three approved cliff notes as the example: `chillhowl_guide.md`, `amethrax_guide.md`, `well_of_sorrow_guide.md`.
- Ignore `Claude session map draft.png`: wrong scale.
- Output per boss in `Barrows Deeps/<number>_<Boss>/` (numbered by the operator 2026-12-25, bosses in raid order): `<boss>_guide.md` (cliff notes, what the raid reads), `<boss>_details.md` (why and numbers), `<boss>.md` (research), `<boss>_map.png`.

## Sessions (operator 2026-12-24)
- **Main agent = router.** It starts one session per boss, passes the operator's corrections to the right boss session, and keeps Status below current. It does not research, verify or redo a boss. This keeps its context small.
- **The main agent sends unfinished work back.** If a boss report lists a gap that research can still close, it goes back to the boss session before the operator sees it (done gate, `_RAID_GUIDE_ARCH.md` step 7).
- **Boss session = one boss, start to finish.** It tests its own patterns on fresh kills. It writes only in its own boss folder, plus new files in `tools/` named after the boss, and commits only those.
- A boss session does not edit `_RAID_GUIDE_ARCH.md` or this file. It ends its report with the lines it would add. The main agent adds the ones that pass the entry gates.
- Boss sessions may run side by side (operator 2026-12-24, from Well of Sorrow on). Each one commits only its own files by path, and pauses longer between Warcraft Logs pages, because all sessions share one connection.
- A session that reaches 200k tokens saves its state to files and finishes in a fresh one.
- **Raid feedback** (operator 2026-12-25): the operator raids with a guide and sends the Warcraft Logs link. It goes to a fresh session for that boss, which reads the log first. What worked becomes (game) in the research file. What failed gets fixed in the guide and the map.

## Git (operator 2026-12-25)
- Public repo: github.com/uldra-dev/raid-guides. Push after every commit. Everything here is public: no player names, no secrets.
- Untested guides may be on GitHub, marked "not tested in game". The operator posted them in the guild's Discord by hand (2026-12-25). The bot (`discord/published.txt`) waits for the raid logs.

## Run
- `tools/wcl_replay.js`: paste into the built-in browser on a Warcraft Logs page. Set the encounter id at the top.
- `tools/wcl_analyze.js`: paste after it. Spawn corners and real splash distance. Match spawns by npc id, not by name: some logs are not in English.
- `node tools/formation.mjs run`: does the formation fit? `node tools/boss_stops.mjs`: boss stops. Both hold Chillhowl's arena.
- `node tools/draw_chillhowl.mjs out.html` or `draw_tangleclaw.mjs`, then a headless Edge screenshot at 1740x900.
- `tools/khalith_logs.js`: paste after the two `wcl_` tools. `rank()` lists kills with date, setup and time. `load()` reads one kill. Encounter id 3489 is fixed in the code.
- `node tools/draw_khalith.mjs out.html` and `node tools/khalith_check.mjs`: Khalith's map and layout check.
- `tools/khalith_cleave.js`: paste after `khalith_logs.js`. Damage of a cleaver with the spiders close and apart.
- `tools/amethrax_logs.js`: paste after the two `wcl_` tools. Lists kills, reads timers, punches and stops. Map and check: `node tools/draw_amethrax.mjs out.html`, `node tools/amethrax_check.mjs` (positions in `tools/amethrax_layout.mjs`).
- `tools/sorrow_logs.js`: paste after the two `wcl_` tools. Kills by server, stacks, washes, adds, first deaths, wipes. The saved file passed a syntax check only. Map and check: `node tools/draw_sorrow.mjs out.html`, `node tools/sorrow_check.mjs`.
- `tools/dellynar_logs.js`: paste it alone. Orbs, sweeps, image jumps, first deaths. The saved file passed a syntax check only. Map and check: `node tools/draw_dellynar.mjs out.html`, `node tools/dellynar_check.mjs` (positions in `tools/dellynar_layout.mjs`).
- `tools/ravus_logs.js`: paste it alone. Kills, charms, marks, damage taken, wipes. The saved file passed a syntax check only. Map and check: `node tools/draw_ravus.mjs out.html`, `node tools/ravus_check.mjs` (positions in `tools/ravus_layout.mjs`).
- `tools/sonya_logs.js`: paste it alone. Timers, pattern test, totem, beams, tank swaps, first deaths. The saved file passed a syntax check only. Map and check: `node tools/draw_sonya.mjs out.html`, `node tools/sonya_check.mjs` (positions in `tools/sonya_layout.mjs`).
- `tools/umbrinoth_logs.js`: paste it alone. Slashes, marks, adds, explosions, first deaths. The saved file passed a syntax check only. Map and check: `node tools/draw_umbrinoth.mjs out.html` (screenshot 1740x920), `node tools/umbrinoth_check.mjs` (positions in `tools/umbrinoth_layout.mjs`).
- `tools/consumables_logs.js`: paste it alone. Consumables per class on all nine bosses. The saved file passed a syntax check only. Result: `Barrows Deeps/consumables_guide.md` and `consumables.md`.
- Room picture: `assets.rpglogs.com/img/warcraft/maps/<mapID>-map.png`, 600x400. The replay `maps` entry gives the mapID and the bounds, so also the scale.
- Python is not installed here. Use Node.

## Status
Ready for raid = passed the done gate. Verified = it worked in the operator's raid. The raid killed 5 bosses on 2026-12-27, without a combat log.
- **Cliff notes approved by the operator 2026-12-27: Chillhowl, Amethrax, Well of Sorrow.** The other six cliff notes are a rejected, too short version. Each needs a rewrite after the output contract.
- Chillhowl: verified, killed 2026-12-27.
- Elder Tangleclaw: made without the operator, approved by the operator 2026-12-24. Not tested in game.
- Khalith the Dreadspinner: made without the operator, rebuilt from the casts in 37 kills 2026-12-24. Approved by the operator 2026-12-24. Not tested in game. Corrections go to a fresh session (the first one is over 300k tokens).
- Amethrax: cliff notes approved after the raid 2026-12-27.
- Well of Sorrow: made without the operator 2026-12-24. Verified, killed 2026-12-27 in 3:48. Corrections go to a fresh session, which starts with `Barrows Deeps/5_Well of Sorrow/handover.md`.
- The raid has 9 bosses (Warcraft Logs zone 3003). The last four are locked: Del'lynar Songwood (3487), Ravus and Darlissa (3485), Sonya Darkhallow (3490), and the secret boss Umbrinoth (3488).
- Del'lynar Songwood: made without the operator 2026-12-24. Ready for raid. Not tested in game.
- Ravus and Darlissa: made without the operator 2026-12-24. Ready for raid. Not tested in game. Corrections go to a fresh session, which starts with `Barrows Deeps/7_Ravus and Darlissa/handover.md`.
- Sonya Darkhallow: made without the operator 2026-12-24. Ready for raid. Not tested in game. Corrections go to a fresh session, which starts with `Barrows Deeps/8_Sonya Darkhallow/handover.md`.
- Umbrinoth: made without the operator 2026-12-24. Needs 1 tank and 3 healers. Ready for raid. Not tested in game. Corrections go to a fresh session, which starts with `Barrows Deeps/9_Umbrinoth/handover.md`.
- No boss except Sonya changed after the 12-16 nerf (checked 2026-12-24: foreverchanges.pro, azerothguide.com).
- At most two boss sessions at a time on the logs, because all sessions read Warcraft Logs over one connection.
- The speed ranking (page 1-20) shows kill date and raid setup per row. The progress ranking shows release-week kill times. Neither needs a login.
