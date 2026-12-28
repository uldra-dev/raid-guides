# Elder Tangleclaw: research

Research only: numbers, sources, reasons. What the raid reads is `tangleclaw_guide.md` with `tangleclaw_map.png`.

## Facts

(log) = 16 kills on Warcraft Logs, read 2026-12-24, 76 to 141 sec long, killed 2026-12-17 to 12-24, after the last nerf (12-16). The first 10 were used to find the patterns. The last 6 were fresh kills, used only to test them.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Chain Lightning | jumps about 12 yd, up to 5 people | 1,584-1,665 before resists | first 0:08, then about every 14 s, 3 s cast | spread | log, db |
| Summon Totem | 8 yd from the boss, one corner per type | none | 0:13-0:15, second set 0:56-1:11 | kill totems | log |
| Totemic Resurgence | same corners | none | at 30% health (26-30% in the logs) | cooldowns | log, guide |
| Flame Nova (Fire) | whole raid | 510, then about +104 each time | first after 6.6 s, then every 3 s | kill Fire | log, db |
| Crushing Waters (Water) | 1 random player | 469 every 1.5 s | first about 3 s after the totem, then every 12 s; people were trapped about 8 s | free them | log, db |
| Furious Assault (Wind) | boss | +10% attack speed per hit, 15-38 stacks seen | until Wind dies | tank defensive | log, db |
| Call of the Earth (Earth) | adds | about 17,000 per kill, mostly on tanks and melee | 4 adds, then 1 every 5 s | tank picks up | db |
| Boss melee | tank | max 2,318 | constant | tank healing | log |

- Totem health: Fire, Water and Earth 19,643. Wind 24,444. Boss 514,404 (log).
- A Fire totem that lives 13 s costs every player about 1,800. 20 s: 3,600. 30 s: 7,000 (calc from log).

### Two things no guide says
1. **Every totem has a corner.** Measured from where the tank stands. In the 10 kills: Fire 19 of 21, Wind 16 of 18, Water 10 of 12, Earth 11 of 12. In the 6 fresh kills: 32 of 38 within 20 degrees.
2. **Chain Lightning jumps about 12 yd.** Two guides say 5. 73 of 112 jumps were longer than 5 yd, the longest 12.3. When the target stood 12.5 yd or more from everyone, 63 of 63 bolts hit only that person. Closer than that, a bolt hit about 3 people. In the first 10 kills, 74 of 86 bolts started on range or healers.

### Where sources disagree
- **Kill order.** Method and Warcraft Tavern put Wind before Water. When both were up in the logs, Water died first in 14 of 15 cases. The guide follows the logs.
- **Earth.** 13 of 24 Earth totems were still up when the boss died in fast kills. Ordinary raids kill it.
- The wiki prints 0% for Totemic Resurgence. The logs and three guides say 30%.

## Ordinary raids (20 kills and 3 wipes, read 2026-12-27)

Our exact setup, after the nerf, from small rankings (US roleplay server 15010, Taiwan region 19, Korea region 18). 160 to 333 s, the 20 slowest of 24. The 3 wipes are all the failed pulls in the same reports. Reader: `tools/tangleclaw_khalith_logs.js`.

- **Deaths in kills:** 2, both in one kill (243 s and 266 s): a tank to boss melee plus adds, a tank to Nova, Lightning and Waters together.
- **All 3 wipes happen after 30%.** 4 totems at 201, 180 and 134 s. First tank death at 233, 230 and 165 s, with Wind still up each time. In one wipe a healer died to adds 3 s before the tank.
- **Wind on the tank** (boss melee per second, all pulls): no Wind 286. Wind up 0-10 s 294, 10-20 s 507, 20-30 s 608, 30-40 s 652, over 40 s 826.
- **Adds** in the last minute of the wipes: healers took 6.2k, 6.1k, 7.1k, 5.7k. In kills 82% of add damage lands on tanks, and most of it on the tank that does not have the boss.
- **Totem life, median:** Fire 12, Water 20, Wind 24, Earth 27 s. At 30%: Wind 38, Earth 46.
- **Kill order in pairs:** F>W 10, F>Wind 13, F>E 11, W>Wind 10, W>E 12, Wind>E 8, E>Wind 1. Earth is killed: 38 of 44. This replaces "ignore Earth".
- **Wind before Water at 30%?** 4 kills did it. Lowest tank health 36-56%, the others 0-70%. No clear difference, so the order stays.
- **Totem sets:** 0:14, 0:58, about 1:45, then about every 45 s. At 30% the missing types come: 6 of 6 times an old totem was still up, only the others appeared. About 60 s later 2 more.
- **Chain Lightning, nearest person to the target:** 0-8 yd 34 bolts, 0 single. 8-12 yd 40 bolts, 1 single. 12-15 yd 78 bolts, 66 single. 15+ yd 131 of 131 single.
- **Corners:** 172 of 197 within 30 degrees.
- **Water bubble** (npc 268428, about 3,500 health): 78 times, median 7.3 s, longest 23.5 s.
- **Area damage on totems:** Consecration 0 of 1,579 hits, Fire Nova 0 of 104. Swipe, Cleave, Multi-Shot do hit them. The old line "AoE does not hit totems" was only half right.
- **ENTRANCE on the map** is read from where the raids stand at the pull (south-west of him) and the tunnel in the picture.

## Per role

| Mechanic | Tank | Second tank | Melee | Range | Healers |
|---|---|---|---|---|---|
| Chain Lightning | - | - | - | 15 yd apart | 15 yd apart |
| Fire | never turn him | hit it | kill it | kill it | heal the raid |
| Water | - | hit it | kill it | free people, kill it | free healer comes first |
| Wind | defensive | hit it | kill it | kill it | watch the tank |
| Earth | - | pick up adds | - | - | - |
| 30% | defensive | adds | cooldowns | cooldowns | cooldowns |

## Why this layout

| Way to handle it | Slack | Walking | Fails how | Verdict |
|---|---|---|---|---|
| Ignore totems, burn the boss from 30% | none | none | needs him dead in about 25 s, or Fire kills the raid | what the 2 fastest kills did |
| Stack up, heal the lightning | none | none | bolts hit up to 5; lightning was part of 3 of the 6 deaths in the first 10 kills | the fastest kill did this |
| Spread 5 yd, as guides say | -7 yd | little | the chain still jumps | rejected |
| **Half circle, 15 yd apart, kill Fire, Water, Wind** | 3.1 yd | none | one person wrong = one extra person hit | **picked** |
| Kill all 4 totems, Earth last | 3.1 yd | none | late kill of Wind at 30% | what ordinary raids do, in the guide since 2026-12-27 |

- **From the logs:** boss barely moves, melee behind him, range and healers about 24 yd out (median).
- **Changed from the logs:** spacing. Raids stand about 12 yd apart (median), just inside the jump. The layout uses 15.4 yd.
- **From the operator's rules:** second tank at the side, one healer on each side, middle range goes first.
- **Mine (calc):** 22 yd distance. Every range reaches every totem from there (30 yd at most). Healer to tank 23 yd. Healer to the farthest range 39 yd.
- **Room:** everybody keeps about 8 yd from the edge of the floor the logged raids used.

## Fight length

| | Kill time |
|---|---|
| First guild kills, 2026-12-10/11 (42 kills) | median 4:31 |
| Top 1,000 kills now | 1:16 to 2:20 |

## Not verified
- Killed in our raid on 2026-12-27, without a log. Whether the raid used this layout is not known.
- Quick test for the corners: at 0:14, look which totem is front left. It should be Fire if Fire came.
- 6 of 38 fresh totems were not in the expected corner. Likely the boss was turned at that moment (guess).
- Berserk exists in the spell data. No kill lasted long enough to see it.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg.
