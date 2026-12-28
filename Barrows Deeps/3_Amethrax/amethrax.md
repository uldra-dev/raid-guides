# AMETHRAX: research

Research only: numbers, sources, reasons. What the raid reads is `amethrax_guide.md` with `amethrax_map.png`.

**Last nerf: 2026-12-16** (posted 12-17 01:45 UTC). Source: Blizzard forum thread 2403040, post 27. Health -20%, melee -20%, Crystal Breaker -20%, Geode Pulse -25%, Unstable Amethyst -25%, Jagged Wounds 20 to 15 s. Posts 28 and 29 (12-17 and 12-18, the newest) do not touch him. The logs agree: he has 685,872 health in all 40 kills.

## Facts

(log) = 40 kills on Warcraft Logs, read 2026-12-24, all with our exact setup (2 tanks, 2 healers, 3 melee, 3 range), 106 to 133 s long, killed 2026-12-17 to 12-24. The top of the ranking holds about 230 kills with our setup. Rank 1 was read too (1 tank, 1 healer, 89 s): same walk, same timers. Where a line says "28 kills", the last 12 were not measured for it. (spell) = Wowhead spell data.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Geode Pulse | whole raid, any distance | 1,005, then 137 per s for 5 s, Arcane. About 10% is resisted | lands 0:08, 0:20, then 1:12, 1:24, 2:13. A third one at 0:32 in 8 of 40 kills | healing | log |
| Amethyst Attunement | crystal circle, 25 yd around where he stands | see Unstable Amethyst | cast 0:30 to 0:33, then 1:31 | walk | log |
| Amethyst Expulsion | the same, a second circle | same | cast 1:01 to 1:04, then 2:01 | walk | log |
| Unstable Amethyst | inside the circle | 390-488 per s, Arcane | starts 4.1 s after the cast (median), never ends | stay out | log, guide |
| Crystal Breaker | cone in front, at most 34° to each side of his target, 41 yd deep or more | 3,825 median on a fresh tank, 5,344 with Jagged Wounds, max 7,138 | 0:41, 0:50, 1:00, then 1:41, 1:51, 2:01. 1 s cast | swap | log |
| Knockback of the Breaker | who is hit | the tank ends up 3 to 12 yd away in half of the hits, 20+ in 1 of 10 | each Breaker | back to the wall | log, spell |
| Jagged Wounds | who was hit by the Breaker | +50% Breaker damage for 15 s | each Breaker | swap | spell, log |
| Threat wipe | - | - | each Breaker | taunt, stop damage | log, guides |
| Melee | tank | median about 900, max 2,588 | constant | tank healing | log |

- 290 of 291 timer checks held.
- **Third Pulse** lands at 0:32. The first cast then starts at 0:32 too (normally 0:30) and there are only two Breakers (0:43, 0:53). The second cast stays at 1:01. The next loop also starts 2 s late (1:33, 1:44, 1:54).
- **The circle is 25 yd.** 8 to 25 s after the cast, 261 of 262 checks from 14 to 23 yd burned. At 24 yd 50 of 67, at 26 yd 18 of 171 (15 kills). One guide (umbralmarket) names 25 yd too. He never moves during the cast, so the circle is where he stood.
- **The circle never goes away.** Everybody inside an old circle burned at every age the logs show (up to 29 s). Guides: all fight. Nobody in the logs walks back in, so the guide just says never go there.
- Only these four things hurt anyone: melee, Pulse, circle, Breaker. The small floor crystals that guides mention did no damage in the logs.
- No adds, no interrupt, no dispel, no phase change (log, guides).
- One player died in 40 kills (a mage at 1:44). The 9 other "deaths" are hunters who used Feign Death, most of them right after the second Breaker.
- Raids pull him in different places: north, west and south side (log).

## Who dies (14 more kills and 1 wipe, read 2026-12-27)

14 kills of 129 to 130 s, the slow end of the ranking, killed 12-20 to 12-27.
- **No deaths.** The 3 "deaths" were range players who acted again later (Feign Death). With the 40 kills above: 1 death in 54.
- **Breaker:** every hit was on a tank. Median about 3,900, max 6,315.
- **Crystals:** most melee take 1 to 7 ticks per fight. One took 24 ticks over the fight and lived.
- **The wipe** (167 s): Frost Aura and Frost Nova from another enemy (npc 260154) from 2:12 on. That is another pack, not Amethrax. Before 2:18 nobody had died.
- Raids that wipe on him are rare in these reports: 12 of 14 had no failed pull.
- Limit: the ranking stops at 2:09, so no really slow raid is in here. The next part closes this gap.

## Ordinary raids (20 kills and 5 wipes, read 2026-12-27)

The operator asked for this: the guild is closer to an average raid than to the top 1,000. Kills from small rankings (US roleplay server 15010, Taiwan region 19, Korea region 18), after the nerf, our exact setup, 2:31 or longer. Length 151 to 322 s, median 167. All kills in those three lists: median 2:34 to 2:59.

| | Top 1,000 (54 kills) | Ordinary (20 kills) |
|---|---|---|
| Kills with a death | 1 | 5 |
| Deaths | 1 | 16 |
| Kills where a Breaker hit a non-tank | 1 of the 28 or more checked | 5 |
| Crystal ticks per melee per fight | about 2 per walk | 7 (median) |
| Circles | 3 to 4 | 5 (median), 10 in the slowest |

- **What killed the 16:** 8 non-tanks by Crystal Breaker, 5 non-tanks by his melee, 2 tanks by Crystal Breaker, 1 by crystals.
- **The cause is threat, not the cone alone.** Who he meleed last before the next Breaker (kills and wipes): a damage dealer or healer: 11 of 13 Breakers hit the raid. A tank: 2 of 98.
- **Taunt speed alone does not show it here:** the raid was hit after 2 of 16 fast taunts, 2 of 9 late ones, 9 of 86 with no taunt logged. Often the old tank simply gets him back.
- **The Breaker on a non-tank:** 3.7k to 7.3k when it kills. Biggest hits on the raid: 5 dead at once in a wipe (1:51), 4 at once in two kills.
- **The frost enemy (npc 260154, Frost Aura, Frost Nova)** joined in 3 of 6 wipes and in none of the 20 kills. The boss stood at (-72,759), (-72,730) and (-75,733) then: the west side. Four kills went about as far west without it, so it may be a patrol or a pack some raids had already killed (guess). Our stop 7 is at (-46,732), 26 yd or more away.
- **Direction:** 15 clockwise, 5 counter-clockwise, nobody turned around. This fits our path.
- Crystals: 874 ticks came from the newest circle, 230 from older ones. Late leaving is the main cause.

## What the casts and positions show

**Tank swap.** Two Breakers in a row went to different tanks in 102 of 118 cases. Tank A takes 1 and 3, tank B takes 2. A is clean again after 15 s, the third Breaker comes after 19 s.

**Taunt speed decides who gets hit.** He forgets his target with every Breaker. The next one he hits:

| | Tank | A damage dealer |
|---|---|---|
| Other tank taunts within 1.5 s | 90 | 6 (6%) |
| Later, or no taunt logged | 67 | 27 (29%) |

Most of these are warriors and mages. The median taunt comes 0.7 s after the Breaker. In one kill nobody got him back: the next Breaker went at a melee and also hit a range player 41 yd away.

**The walk.** 39 of 40 kills always walk him the same way along the outer wall. A step is about 33 yd (medians 32, 35 and 31 in three groups of kills). 21 go counter-clockwise, 19 clockwise.

**Leaving early works.** People who stood within 13 yd of him when the cast began:

| | Walks | Burned |
|---|---|---|
| Left during the cast (6+ yd gained), mostly tanks | 28 | 1 |
| Melee who stayed until the end | 354 | 60%, 2.3 ticks each |

It depends on the tank. How late he was 15 yd away, counted from the end of the cast, and what that costs all melee together:

| Boss gone after | Walks | Melee ticks per walk | On the 12 fresh kills |
|---|---|---|---|
| 3 s or less | 52 | 3 | 3 |
| 3 to 5 s | 43 | 7 | 4 |
| more than 5 s | 24 | 15 | 13 |

**The raid stands behind him, on the side of the next stop.** Median distance: melee 8 yd, range 28, healers 26. The healers stand on the same side in 73 of 77 cases, because the old circle covers the other side (21 kills).

**Healing.** Lowest health of a non-tank during a Pulse (median of 28 kills): 72%, 71%, then 64% at 1:12 and 67% at 1:24. In the worst tenth 44%. So the Pulses after the second walk are the hardest.

**Resistance.**
- **Potion: Greater Arcane Protection** absorbs 1,950 to 3,250 Arcane for 2 min (spell). One full Pulse is 1,690. Two guides name it. No top kill used it: they drink damage potions.
- **Raid buffs: no visible effect.** Players with Mark or Gift of the Wild (+27) took 91% of the Pulse, players without it 91% too, in every class (28 kills). So the guide does not promise anything from it. Bring it anyway, it is a good buff.
- Aspect of the Wild is Nature only (spell). It does nothing here.

## Patterns, and the test on fresh kills

| Pattern | Found in (14 kills) | Fresh (26 kills) |
|---|---|---|
| Timers, within 1.2 s (first cast 2.3) | 102 of 102 | 188 of 189 |
| Two Breakers in a row hit different tanks | 34 of 37 | 68 of 81 |
| Breaker hits only tanks | 71 of 71 hits | 135 of 137 hits (the 2 are the case above) |
| He turns to a damage dealer after a Breaker | 13 of 61 | 20 of 129 |
| Always the same way along the wall | 14 of 14 | 25 of 26 |
| Step between stops, median | 32 yd | 35 and 31 yd |

## Per role

| Mechanic | Tank | Second tank | Melee | Range | Healers |
|---|---|---|---|---|---|
| Pulse | - | - | - | - | heal |
| The two casts | walk first | walk | walk | walk | walk |
| Old circles | never pull him back | stay out | stay out | stay out | stay out |
| Breaker | back to the wall | taunt, take the front | stop damage | stop damage | tank first |

One phase. The same loop repeats until he dies, so one layout that moves.

## Why this layout

| Way to handle it | Slack | Fails how | Verdict |
|---|---|---|---|
| Kill him before the first circle | - | first circle at 0:37, fastest kill 1:29 | impossible |
| Stay and heal the circle | none | 390-488 per s on everybody, on top of the Pulses | rejected |
| Walk around in the middle of the room | small | the old circle lies where the raid stands behind him | rejected, no kill does it |
| Walk only 25 yd | 0 yd | melee stand on the edge of the old circle | rejected |
| First version: stops 4 to 6 closer to the wall | tank off the floor | no tank ever stood there in 28 kills | dropped |
| **Along the wall, 30+ yd, same way** | 3.8 yd or more | one late person takes a few ticks | **picked** |

Slack from `node tools/amethrax_check.mjs`, at all 7 stops:
- Distance to old circles: 4.7 yd or more. The closest is the left melee.
- Edge of the floor players really used: 3.8 yd or more behind the tank spot, 13 yd or more behind the boss.
- Pillars: 5.2 yd or more. Range 8.3 yd apart. The farthest player is 35 yd from a healer, and the other healer is closer.
- Cone: 5.9 yd for the second tank, 8 yd for the nearest melee.
- Walking out takes 4.9 s at 6 yd/s for the slowest person. There are 7.1 s from the start of the cast. From the end of the cast there are only 4.1 s. That is the reason for "walk when the cast starts".

**Fail check.** One late person: 2 to 4 ticks of about 450, the healers fix it. Taunt missed: the same tank takes a second Breaker, 5,344 median, max 7,138, so a defensive. A dead tank: the other one takes all three with defensives (rank 1 did the whole fight with one tank).

**Different from the operator's standard, and why**
- **Healers are not left and right of the boss.** One is straight behind him, one at his right side, with the range between them. The left side is the old circle: a healer there burns at every stop after the first. The logs show the same.

**Mine, not from the logs**
- **Everybody leaves at the start of the cast.** Most top kills leave at the end and take the burn. The tables above back it, most of all for the tank.
- **Clockwise, starting at the north wall.** The logs use both ways. This start has no pillar behind the raid. Seven stops last until about 3:35.
- **The exact stops.** Same path as the logs, but moved in a few yards so that every spot is on floor that players used.
- The exact fan: range and healers at 26 to 27 yd (changed 2026-12-27), so the next circle does not reach them. The logs have 28 and 26.
- The Arcane potion at 1:05: the amount is spell data, the moment comes from the health numbers above.

### Where sources disagree
- **Jagged Wounds.** Two guides say it stacks. Spell data says a flat 50%. With the swap it does not matter.
- **Breaker damage.** Guides 6,248 to 7,810 before armor. Logs: 7,443 before armor.
- **Second tank and melee.** One guide says the side is fine, three say straight behind. The logs show both. The cone does not reach the side.
- **Direction.** Guides: clockwise. Logs: 19 clockwise, 21 counter-clockwise.

## Fight length

| | Kill time |
|---|---|
| First 100 guild kills, 2026-12-09/10 | median 3:41, half between 3:20 and 4:06 |
| First 950 kills in the speed ranking now | 1:29 to 2:12 |

At 2:12 he makes four circles, so five stops. A slower raid needs stops 6 and 7. After that the clean floor is on the west side, but the frost enemy is there too (see "Ordinary raids").

## Not verified
- Nobody has tested this layout in game.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg, classicwowforever, umbralmarket, pullplan, talentsforever, Wowhead spell pages. Icy Veins, Mobalytics, Conquest Capped and wowhandbook blocked the reader. The map picture is a browser view of the public Warcraft Logs map (`log_map.jpg`).
