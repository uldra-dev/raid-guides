# RAID GUIDE ARCHITECTURE MAP

## READ FIRST
For the LLM, not the operator. It says how a boss guide gets made and what has already been rejected.
Boss facts (damage, timers, positions) never live here. They live in that boss's own file.

## Entry gates (all three)
1. Decision, constraint or rejection? (not a boss fact)
2. Applies to 2+ bosses?
3. Absence → wrong guide or a reopened settled question?

Source tag per claim: (log) Warcraft Logs, (db) spell database, (game) operator tested, (sim), (guide) written guide, (calc) derived, (op) operator call.
Preference: game > log > db > sim > guide. (calc) is never better than its weakest input.
`[pending]` = decided or assumed, not tested in game yet.

## CORE CONSTRAINTS
0. **Standard raid (op 2026-12-24).** 10 people: 2 tanks, 2 healers, 3 melee, 3 ranged. Every guide places all 10.
   - **Role names, not class names (op 2026-12-24).** "Range", "Healer", "Melee", "Tank".
   - **Tanks never stand next to each other (op 2026-12-24).** One in front, the other at the side of the boss, ready to swap.
   - **Healers: one on each side of the boss, outside any frontal (op 2026-12-24).** Toward the tank or slightly behind the boss: whichever the two-healer logs show. The 3 range stand behind the boss. The tank must be in reach.
     Exception: one side is covered by bad ground. Then both healers stand on the clean side, with the range between them. (Amethrax, approved by the operator 2026-12-24; 73 of 77 cases in the logs.)
     Exception: teams that take turns with an orb need opposite sides, and the boss has no frontal. Then the range stand on the tank's side. (Del'lynar) [pending]
     Exception: the frontal is shared damage. Then everybody stands in front, inside it. (Umbrinoth) [pending]
   - **Another setup only when the ranked kills show it.** Say it at the top of the guide. (Umbrinoth: 1 tank and 3 healers in 143 of about 147 kills, none with 2-2-3-3.)
1. **Slack.** Every position survives a 3 yd mistake in any direction (operator range: 2-5). Below 3 = rejected, even if the math works. State the slack in the guide. (op)
2. **Rule over spot.** A position is a relation ("5 yd inside max range, spread around the boss"), not a coordinate. Test: can the raid lead say it in one breath? (op)
   - **Relation to people, not to the map (op 2026-12-24).** Nobody has a live map in game. Say where someone stands next to whom: "12 yards left of the middle range", "at his side, across from the second tank". "Stand in this area" is rejected.
   - Left and right always mean "when you look at the boss". One person is the anchor and goes first.
   - **Ranged at least 5 yd apart, always (op 2026-12-24).** With a splash mechanic: splash radius + 3.
3. **30 yd is max range for everyone.** Never assume range talents. No per-class min-maxing. Healers reach 40: spare room, not a plan. (op)
4. **A constraint only counts when it fires.** A blast every 51 s limits where people are at that second, not where they stand for the other 50.
5. **Forced movement is free movement.** Put repositioning inside a mechanic that already makes people move.
6. **Standing still is the default for ranged dps.** Extra walking has to beat the damage it costs per second. (sim)
7. **Unknown number → formula plus a test.** Never a confident timing built on a guess.
8. **An unscaled map gives directions, not yards.** Get the scale from the Warcraft Logs map bounds (step 0). No scale: rerun the layout at ±15%.
9. **Clearance.** Standing zones keep 5 yd from rocks and line-of-sight blockers. Boss stops keep 6 yd from walls, so melee fit behind him. (op, calc) The tank spot must be on floor that players used in the logs: check it at every boss stop. (Amethrax: 3 of 7 tank spots were off the floor, and the distance checks did not see it.) Check the floor in each direction: the map picture can look round when the floor is not. (Sonya: 52 yards on one side, 36 on the other.)
10. **Operator facts override research.** If a source contradicts one, say so once, then use the operator's.

## PROCESS (in order)
Runs without the operator from start to finish. The done gate (step 7) decides, not the operator's approval (op 2026-12-25). The raid is the test.
The order in short (op 2026-12-24): list the mechanics, split them into concerns per role, map the whole fight with its phases, go from there.
0. **Arena.** Replay positions from about 10 kills (`tools/wcl_replay.js`) show the floor raids really use, in yards. The replay `maps` entry gives the map bounds, so also the scale. Checked on Chillhowl: 98.6% of 7,465 positions were inside the operator's red line. An operator boundary still wins when there is one.
1. **Facts.** Each ability: reach, damage, timer, what it forces. One line and one source tag each. Keep spells that fire together as separate entries.
2. **Logs.** Fast kills (rankings page 1) and slower ones (page 15-20). The ranking holds only the top 1,000, so none of them is a normal raid. Measure timers, boss stops, distance to boss, distance to the nearest person, who gets hit by what. Before proposing any trick, not after.
   **Start from rank 1 (op 2026-12-24).** Copy where the top kills stand, then change only what breaks a constraint above. Name each change.
   **Read every kill with our exact setup first.** That is 2-2-3-3 in the ranking rows. Khalith had 17 in the top 1,000, and they showed a plan the one-tank kills hid.
   **Read ordinary raids too.** Filter the ranking to a small server or region (`rank(page, server, region)` in `tools/sorrow_logs.js`): it lists slow kills with our setup. Fast raids skip mechanics that slower raids must do. (Well of Sorrow: in fast raids almost only tanks washed, in ordinary raids everybody.)
   **Read the wipes.** The same reports hold the failed pulls. The first 4 deaths show what the guide must make bold.
   **Read the casts per player (op 2026-12-24).** The abilities people use give the strategy away: who slows, who taunts and when, who cures, who uses a defensive or a speed boost. Positions alone miss this.
   **Raid damage: check resistances (op 2026-12-24).** When the whole raid takes heavy magic or poison damage, name the resistance potion and the raid buffs that lower it. Look for them in the kills' casts and buffs. (Khalith: the operator had to add this.) Compare players with and without the buff before the guide promises that it helps. (Amethrax: Mark of the Wild made no visible difference.)
   **Split per role.** For each mechanic: what does the tank, healer, melee and range have to do about it? Empty is an answer.
   **Map the phases.** One timeline from pull to kill. A phase that changes the fight gets its own positions and its own picture.
   **How long does the fight last now?** Compare kill times today with release week, and check nerf dates. A mechanic that comes after the kill gets one line, not a plan. Use only kills after the last nerf. Blizzard's notes can miss a hotfix: also check foreverchanges.pro and azerothguide.com, and compare one ability's damage by date. (Sonya: -25% on 12-21, in none of Blizzard's posts.) If phases start at a health percent, count timers from the phase start, not from the pull.
   **Test every pattern on fresh kills.** Find it in about 10, then check it on 5 or more kills you have not looked at. Tangleclaw: 32 of 38 totems and 33 of 33 bolts held.
   **Test the reason, not only the pattern.** Compare raid damage with and without the trick, and split it by the classes that gain from it. An average over all raids hides a gain only some have. (Khalith: no gain from keeping the spiders together over 37 kills, but raids with and without a cleaving warrior were mixed.)
   **Compare whole formations, not only positions.** Sort the kills by formation and count the failures in each. Kill time alone hides the difference. (Umbrinoth: same kill times, but too few people in the shared hit 3 of 194 times against 52 of 269.)
   **Split a trick by phase before the guide promises it.** (Sonya: Grounding Totem worked 39 of 39 times in the light, 7 of 13 in the last phase.)
   **Look for the odd raid.** An attack that never lands, or one raid that takes much less damage: find what they do or which buffs they have at the pull. (Sonya: the totem. Umbrinoth: a Resist Fire buff. No written guide had the totem.)
   **Random target: count who never gets picked.** (Khalith: her own melee, 2 of 107 picks.)
   **A mechanic picks "someone far away": rank it.** Rank all players by distance at that second. Then place the groups so that the right people are always the farthest. (Ravus: 313 of 327 charms took one of the 3 farthest.)
3. **Frames.** The first one is always "kill it before the mechanic matters". Write at least 3 different ways to handle the fight before optimizing one. Always include "ignore the mechanic and heal it" and "move with the boss".
4. **Slack check.** Score each frame on slack first, walking second. Drop everything under 3 yd. Check it at the moment a mechanic starts, with a 2 sec reaction, not only once people are in place. Check it again after each forced move, not only at the start. (Ravus: the first check said "all fine" while moved people stood in pools.) Test the running paths too: does the straight way cross old bad ground?
   Pick the frame yourself. The rejected ones go in the boss file with slack and failure.
5. **Fail check.** One person is late, one stands wrong, one is dead. Does it wipe or just cost healing?
   **Walk one full round and the start of the next with all 10 people, second by second.** Who has the boss, who taunts, where does everybody go back to? (Del'lynar: the first version said nothing about the time after the sweep, and the second tank stood too close to the orb line.)
   **Count shared resources.** If a mechanic gives a limited number of cures, soaks or puddles, calculate supply against need for the whole fight, also with one wasted each time. (Well of Sorrow: 3 puddles every 40 sec.)
6. **Write.** Output contract below. The boss file is part of the output: save it, then check that it exists. (Chillhowl was called done, but `chillhowl.md` never existed.)
7. **Done gate (op 2026-12-24).** List what is not proven. Anything logs, guides or a calculation can still settle is unfinished work: send subagents to find it, then fix the guide. A layout that breaks a core constraint is not done either. Only "not tested in game" may be left when the operator sees it. (Khalith was handed over with a taunt plan seen in 1 kill and 1.4 yd of slack.)
   **Write down what you would tell the raid to watch on the first pull, then answer it from the logs (op 2026-12-24).** Compare kills with wipes. (Well of Sorrow: "does the second tank get all 3 adds right away?" had an answer in the logs, and it changed the guide.)
   **Say why each role stands where it stands (op 2026-12-24).** You have to understand the fight to draw the map. No reason for a position = not understood yet.

Stop rule: two operator corrections on the same layout = the frame is wrong. Go back to step 3, don't patch.

## OUTPUT CONTRACT (op 2026-12-27, replaces the long format)
**Four files per boss.** `<boss>_guide.md` = cliff notes, what to do. `<boss>_details.md` = why, with numbers. `<boss>.md` = research. `<boss>_map.png`. No fact stands in both guide and details.
**The center: three approved cliff notes** (Chillhowl, Amethrax, Well of Sorrow). Read them before writing. Match their length and tone.

**Every point can fail in two directions. Check all of them together, never only the last correction.** (Three corrections in a row each swung to the opposite mistake.)

| Point | Too much | Too little | Right |
|---|---|---|---|
| Length | same fact twice, work shown, things every raider knows | a needed number is gone | one action per line |
| Precision | a spot nobody can find | "a bit" | exact yards, stacks, seconds |
| Control | how to move, what to press | no goal | end state plus deadline: "be 20 yards away by the time the pull ends" |
| Reason | every line explained | a surprising rule without one | the reason holds the instruction: "Spread out: Ice spikes hit everybody within 5 yards" |

- **Positions: only by what people see in the room.** Wall, pillar, boss, a circle on the floor. A rule that works every time beats a list of stops. Numbered stops belong on the map.
- **Class ability: only if the raid is in trouble without it.** (Aspect of the Wild on Khalith.) If only that player suffers, leave it out.
- **No timers that DBM shows.** Only Umbrinoth has none (enrage only).
- **Per mechanic: who gets hit, and does anyone die?** Put it under the role it hits. Nobody dies: one short line under `## WE CAN HEAL THROUGH` at the bottom.
- **Judge danger from ordinary raids, not from top kills.** The guild is average. (Amethrax: 1 death in 54 top kills, 16 in 20 ordinary kills.)
- Order: title, one line on what the fight is, EVERYONE, roles, the phase, WE CAN HEAL THROUGH. `## ` headings, because the Discord bot reads them. No `||spoilers||`. Under 2,000 characters.
- Write in a fresh session with the examples and this table. A session full of failed versions repeats them.
- One picture with two halves. Left: the formation around the boss, by role name. Right: the real map, with the names of walls, pillars and doors on it.
- Unverified numbers go in the research file and the reply to the operator, not in the raid's guide.

## REJECTED: PATTERN GRAVEYARD
Looked right, failed. Do not revisit without new evidence. (all 2026-12, Chillhowl)

**Exact boss stops on Chillhowl.** The raid did not use them (game). What worked: start at the back wall, then to the edge of the frost circle.

**An addon that sets all markers with one button.** Blizzard's placing function takes no coordinates (Forever source). A smaller version that guides the raid lead to a spot is possible, not tested.

**One perfect spot for the whole fight.** Everyone inside range and outside the blast at every boss stop. Works on paper with 0 to 0.5 yd of slack, so one step wrong gets hit.

**Exact dots per player.** Precise to the yard on a map with no known scale. Nobody can find the spot, and the map can't prove it.

**Patching a frame instead of dropping it.** Several maps in a row improved the same "range spot" idea. Each was better, all shared the flaw.

**Treating a once-per-minute blast as a permanent wall.** Forced people into a thin ring all fight and created most of the difficulty.

**Guessing the arena edge from the map.** Put a boss stop on a line the operator never wanted to cross.

**A zone squeezed between a hazard and a rock.** Passed every distance check, still unusable: one step back loses line of sight.

**Positioning built on a talent nobody takes.** Standing outside the pull needed Hawk Eye. Check what raiders really run first.

**Trap weaving for ranged hunters.** About 800 damage per trap vs about 650 lost per second of walking (sim). Top 10 hunters: one used a trap, once (log). Allowed: one before the pull.

**Planning around a short self-buff.** Sniper Shot's +10 yd covers 3 shots at most. Not a position.

**Late exit from a pull with unknown strength.** Measure the pull first: distance to the boss over time in the replay. Chillhowl: 4.5 yd/s (log), so 5 sec was too late and 3 sec is safe.

**A map scale guessed by eye.** The first Chillhowl map drew "20 yard" circles that were 28.5 real yards. Every zone on it was wrong.

**"Stand in this zone" for ranged.** The zone was too small for 5 people at 5 yd, and nobody could find it in game (op 2026-12-24).

**Spreading melee because it looks better on paper.** Stacked melee take most of the extra splash, but no top kill spreads them and the raid lives (log, op). Check first whether the damage kills anyone.

**A guide for the release version.** Chillhowl took about 4 minutes in release week and 1:06 to 1:41 in top kills two weeks later (log). The first guide planned stops nobody reaches (op 2026-12-24).

**Claiming a log agrees without checking the setup.** The 3 fastest kills had 1 healer and 1 tank, so they proved nothing for 2 healers. Compare the same setup.

**Copying a guide's yard number.** Two guides said Chain Lightning jumps 5 yd. The logs show about 12, so 5 yd of spread does nothing. Measure how far people stood apart when they were hit, and when they were not.

**Missing where things spawn.** Measure spawns from the direction the boss faces, not from the map. Tangleclaw's totems have fixed corners and no guide says so. (WCL x/y is not mirrored: positive angle = the boss's left.)

**Trusting one guide for a number.** Guides disagreed on slows, spike damage and rotation. Two sources, or mark it `[pending]`.

## MEASURING FROM LOGS
- Use the built-in browser on public Warcraft Logs pages. Downloads from a script get a bot check: don't work around it.
- About 16 kills per boss, with pauses, plus any other kills with our exact setup (Khalith: 37 in total, no bot check). More than that: the official API, which needs the operator to make a key.
- Match spells by id. Some logs have no spell names.
- Never save player names.
- **Check what a log line counts before you trust it.** (Ravus: a "cast" fired each time someone stepped into a pool, so it did not count pools.)
- **Damage before reductions hides debuffs.** To find hits that a debuff made bigger, use the damage people really took. (Del'lynar: the first check found no double hits, the real count in kills was 6.)
- **A "death" in a log can be a hunter's Feign Death.** Check if they act again later before you count it. (Khalith: 3 of 3 were fake.)

## MEASURING IN GAME (only what logs can't show)
- **Yards:** `UnitPosition("player")` gives real yards in the open world (game, RangeProbe). `[pending]` inside raids: retail blocks it there. Test once with `/rp pos`.
  - If it works: stand on two landmarks and every raid map gets a scale. Stand still in a pull for 3 sec and you get its speed.
  - If not: use spell range checks between two players.
- **Real range is longer than the tooltip.** Ranged minimum is 8 yd on the tooltip, 10.5 measured (game, RangeProbe). `[pending]` whether max range gets the same +2.5, and how much a boss-sized hitbox adds.

## NOT PROVEN YET
Killed in the operator's raid on 2026-12-27, without a log: five bosses. Cliff notes approved: Chillhowl, Amethrax, Well of Sorrow. The layouts of the others are not tested in game.
