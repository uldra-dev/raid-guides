# AMETHRAX: research

Research only: numbers, sources, reasons. What the raid reads is `amethrax_guide.md` with `amethrax_map.png`.

**Last nerf: 2026-12-16** (posted 12-17 01:45 UTC). Source: Blizzard forum thread 2403040, post 27. Health -20%, melee -20%, Crystal Breaker -20%, Geode Pulse -25%, Unstable Amethyst -25%, Jagged Wounds 20 to 15 s. Posts 28 and 29 (12-17 and 12-18, the newest) do not touch him. The logs agree: he has 685,872 health in all 28 kills.

## Facts

(log) = 28 kills on Warcraft Logs, read 2026-12-24, all with our exact setup (2 tanks, 2 healers, 3 melee, 3 range), 106 to 133 s long, killed 2026-12-17 to 12-24. The top 1,000 holds about 230 kills with our setup. Rank 1 was read too (1 tank, 1 healer, 89 s): same walk, same timers. (spell) = Wowhead spell data.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Geode Pulse | whole raid, any distance | 1,005, then 137 per s for 5 s, Arcane. About 10% is resisted | lands 0:08, 0:20, then 1:12, 1:24, 2:13. A third one at 0:32 in 5 of 32 loops | healing | log |
| Amethyst Attunement | crystal circle, 25 yd around where he stands | see Unstable Amethyst | cast 0:30 to 0:33, then 1:31 | walk | log |
| Amethyst Expulsion | the same, a second circle | same | cast 1:01 to 1:04, then 2:01 | walk | log |
| Unstable Amethyst | inside the circle | 390-488 per s, Arcane | starts 4.1 s after the cast (median), never ends | stay out | log, guide |
| Crystal Breaker | cone in front, at most 34° to each side of the tank | 3,834 median on a fresh tank, 5,344 with Jagged Wounds, max 7,138 | 0:41, 0:50, 1:00, then 1:41, 1:51, 2:01. 1 s cast | swap | log |
| Jagged Wounds | who was hit by the Breaker | +50% Breaker damage for 15 s | each Breaker | swap | spell, log |
| Threat wipe | - | - | each Breaker | taunt, stop damage | log, guides |
| Melee | tank | median about 900, max 2,588 | constant | tank healing | log |

- All 200 timer checks held, in every kill.
- **Third Pulse:** then the first cast comes 2 s later and there are only two Breakers (0:43, 0:53). The second cast stays at 1:01.
- **The circle is 25 yd.** 8 to 25 s after the cast, 261 of 262 checks from 14 to 23 yd burned. At 24 yd 50 of 67, at 26 yd 18 of 171. One guide (umbralmarket) names 25 yd too.
- **The circle never goes away.** Everybody inside an old circle burned at every age the logs show (up to 29 s). Guides: all fight.
- Only these four things hurt anyone: melee, Pulse, circle, Breaker. The small floor crystals that guides mention did no damage in the logs.
- No adds, no interrupt, no dispel, no phase change (log, guides).
- Nobody died in 28 kills. The 6 "deaths" are hunters who used Feign Death, most of them right after the second Breaker.
- He is not always in the same place when raids pull him (log): along the north, west and south side.

## What the casts and positions show

**Tank swap.** Two Breakers in a row went to different tanks in 68 of 77 cases. Tank A takes 1 and 3, tank B takes 2. A is clean again after 15 s, the third Breaker comes after 19 s.

**Taunt speed decides who gets hit.** He forgets his target with every Breaker. The next one he hits:

| | Tank | A damage dealer |
|---|---|---|
| Other tank taunts within 1.5 s | 66 | 5 (7%) |
| Later, or no taunt logged | 38 | 20 (34%) |

Most of these are warriors (11 of 25) and mages (6). The median taunt comes 0.7 s after the Breaker.

**The walk.** Every kill walks him along the outer wall and never turns back (28 of 28). A step is 30 to 38 yd in half of the fresh kills, median 32-35. 16 kills go counter-clockwise, 12 clockwise.

**Leaving early works.** People who stood within 13 yd of him when the cast began:

| | Walks | Burned |
|---|---|---|
| Left during the cast (6+ yd gained) | 17 | 0% |
| Melee who stayed until the end | 225 | 62%, 2.6 ticks each |

It depends on the tank: when he was 15 yd away within 3 s after the cast, all melee together took 3 ticks per walk. After more than 5 s: 17 ticks.

**The raid stands behind him, on the side of the next stop.** Median distance: melee 8 yd, range 28, healers 26. The healers stand on the same side in 73 of 77 cases, because the old circle covers the other side.

**Healing.** Lowest health of a non-tank during a Pulse (median of the kills): 72%, 71%, then 64% at 1:12 and 67% at 1:24. In the worst tenth 44%. So the Pulses after the second walk are the hardest.

**Resistance.**
- **Potion: Greater Arcane Protection** absorbs 1,950 to 3,250 Arcane for 2 min (spell). One full Pulse is 1,690. Two guides name it. No top kill used it: they drink damage potions.
- **Raid buffs: no visible effect.** Players with Mark or Gift of the Wild (+27) took 91% of the Pulse, players without it 91% too. So the guide does not promise anything from it. Bring it anyway, it is a good buff.
- Aspect of the Wild is Nature only (spell). It does nothing here.

## Patterns, and the test on fresh kills

| Pattern | Found in (14 kills) | Fresh (14 kills) |
|---|---|---|
| Timers, within 1.2 s (first cast 2.3) | 102 of 102 | 98 of 98 |
| Two Breakers in a row hit different tanks | 34 of 37 | 34 of 40 |
| Breaker hits only tanks | 71 of 71 | 69 of 69 |
| He turns to a damage dealer after a Breaker | 13 of 61 | 12 of 68 |
| Always the same way along the wall | 14 of 14 | 14 of 14 |
| Step between stops, median | 32 yd | 35 yd |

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
| Take him to the middle and circle around | small | the old circle lies where the raid stands behind him | rejected, no kill does it |
| Walk only 25 yd | 0 yd | melee stand on the edge of the old circle | rejected |
| **Along the wall, 30+ yd, same way** | 3.6 yd or more | one late person takes a few ticks | **picked** |

Slack from `node tools/amethrax_check.mjs`, at all 7 stops:
- Distance to old circles: 3.6 to 8.4 yd (the closest is always the left melee).
- Pillars: 8.9 yd or more. Range 8.1 yd apart. A healer reaches everybody within 32 yd.
- Cone: 5.9 yd for the second tank, 8 yd for the nearest melee.
- Walking out takes 4.6 s at 6 yd/s for the slowest person. There are 7.1 s from the start of the cast. From the end of the cast there are only 4.1 s. That is the reason for "walk when the cast starts".

**Fail check.** One late person: 2 to 4 ticks of about 450, the healers fix it. Taunt missed: the same tank takes a second Breaker, 5,344 median, max 7,138, so a defensive. A dead tank: the other one takes all three with defensives (rank 1 did the whole fight with one tank).

**Different from the operator's standard, and why**
- **Healers are not left and right of the boss.** One is straight behind him, one at his right side, with the range between them. The left side is the old circle: a healer there burns at most stops. The logs show the same.

**Mine, not from the logs**
- **Everybody leaves at the start of the cast.** Most top kills leave at the end and take the burn. The 17 cases above back it.
- **Clockwise, starting at the north wall.** The logs use both ways. This start has no pillar behind the raid. Seven stops last until about 3:35.
- The exact fan: range at 26 yd instead of 28, so 3 yd of slack stays inside 30 yd.
- The Arcane potion at 1:05: the amount is spell data, the moment comes from the health numbers above.

### Where sources disagree
- **Jagged Wounds.** Two guides say it stacks. Spell data says a flat 50%. With the swap it does not matter.
- **Breaker damage.** Guides 6,248 to 7,810 before armor. Logs: 7,443 before armor.
- **Second tank and melee.** One guide says the side is fine, three say straight behind. The logs show both. The cone does not reach the side.
- **Direction.** Guides: clockwise. Logs: 12 clockwise, 16 counter-clockwise.

## Fight length

| | Kill time |
|---|---|
| First 100 guild kills, 2026-12-09/10 | median 3:41, half between 3:20 and 4:06 |
| Top 1,000 kills now | 1:29 to 2:12 |

At 2:12 he makes four circles, so five stops. A slower raid needs stops 6 and 7. After that the clean floor is on the west side.

## Not verified
- Nobody has tested this layout in game.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg, classicwowforever, umbralmarket, pullplan, talentsforever, Wowhead spell pages. Icy Veins, Mobalytics, Conquest Capped and wowhandbook blocked the reader. The map picture is a browser view of the public Warcraft Logs map (`log_map.jpg`).
