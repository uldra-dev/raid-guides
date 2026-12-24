# Chillhowl (Barrow Deeps, 10-man)

Post this block in Discord together with `chillhowl_map.png`. Swap the class names for your own raid.

```
# CHILLHOWL
Left and right = when you look at the boss.

## EVERYONE
- **Stay 8 yards from the next person.** ||Ice spikes hit 2 random players every 10 sec, plus everyone within 5 yards of them. 8 means one wrong step is still safe.||
- **Snowball on you: step straight back.** Never sideways into your neighbor.
- **Snow on the ground never goes away.** Don't stand in it.

## THE PULL (around 0:40, then every 51 sec)
He pulls you in for 10 sec, then smashes everyone within 20 yards.
- **Finish your cast, then run straight away from him. Everybody is running by 3 sec.** ||You are faster than the pull. Leave at 5 sec and one slow step gets you hit.||
- Keep running until the smash is over. Tanks too.

## TANKS
- Front of the boss, on the fence side, 8 yards between you.
- **After every smash: drag him 35 yards, out of the snow.** B1 > B2 > B3 on the map.
- Swap when the next slam could kill you. ||Every slam makes the next one hit 2% harder.||

## MELEE (back half of the boss)
- **One on his left side, one on his right side, one on his tail.** ||Everyone stacks behind him. That is why melee eats most of the extra spikes.||

## RANGE & HEALERS (one line behind the boss, lake side)
Left to right: **Hunter, Healer 2, Warlock, Priest, Ranged 3**
- **Warlock** goes first: straight behind the boss, max range, then 5 yards in.
- **Hunter** left of the Warlock, **Ranged 3** right of him, 13 yards away. ||The gap is for the healer.||
- **Healers** stand in the gaps, 5 yards behind the range.
- Boss moved: Warlock goes first again, same order.

## HEALERS
- **Run first when the pull starts**, heal while moving. ||The storm hits everyone near him every 2 sec.||
- Tank topped up before every slam, every 10 sec.
```

## Facts

(log) = 9 kills on Warcraft Logs, read 2026-12-24, 66 to 97 sec long. All are 10-man.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Stalagmite Upheaval | 5 yd around 2 random players | median 1,340 | first about 10-12 s, then about every 10 s | spread | log, db |
| Snowlder Toss | 5 yd where it lands | 3,535 unresisted | first about 16 s, then about every 24 s | step away | log, db |
| Rime Slam | current target | 1,000-4,700, median about 2,300 | about every 10 s, 1 s cast | tank healing | log, db |
| Bitter Cold | tank | +2% Rime Slam damage per stack | no expiry | swap when needed | db, guide |
| Frigid Squall | about 35 yd | none | first 32-45 s, then 51 s; lasts 10 s | run out | log, db; reach: guide |
| Blizzard | about 35 yd | median 468 every 2 s | during Squall | healing | log, db; reach: guide |
| Furious Smash | 20 yd | median 2,431 | 11 s after Squall starts | be outside 20 yd | log, db |
| Snowdrift | 20 yd patch at the smash spot | 1,250 every 2 s before resists | still hitting people 45 s later | move the boss | log, db |

- Pull speed: about 4.5 yd/s inward (log). Running out nets about 2.5 yd/s, at 7 yd/s run speed.
- Player health in these kills: median about 6,500. No single hit above kills a healthy player who is not tanking.
- Rime Slam: one tank took every slam in all 9 kills, including the kill with 2 tanks. So a swap is a safety net, not a routine.

Sources that disagree:
- Blizzard: a search summary of Icy Veins mixes it up with the 5 yd spike. The logs match Method: a storm around the boss.
- "Stalagmites can't be avoided" (Warcraft Tavern): true for the target. The extra hits on neighbors are avoidable.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg. Icy Veins and Conquest Capped blocked the reader.

## Why this layout

- **Distance to neighbors.** Ranged and healers in the logs: median 25-26 yd from the boss, about 9-11 yd from the nearest person. Layout: 25 yd (ranged), 30 yd (healers), closest pair 8.7 yd. Slack over the 5 yd spike: 3.7 yd.
- **Melee.** In the logs they stand about 2 yd from each other, 7.6 yd from the boss center. 120 spikes caused 274 hits, so 154 were extra. At least 128 of those landed on melee and tanks. The star around the boss gives 8.9 yd.
- **Room.** The line, the run out and the sight line keep 5 yd or more from your red line and the rocks at B1, B2 and B3 (calc).

| Way to handle the pull | Distance at the smash | Fails how | Verdict |
|---|---|---|---|
| Everyone runs at once | 38 yd, slack 18 | hard to fail | healers do this |
| Finish the cast, running by 3 s | ranged 36, melee 24, slack 16 and 4 | 5-6 s late = one smash, about 2,400 | **picked** |
| Stay in and heal it | 0 | smash, full storm and snow on everyone | the fastest kill's casters did this; needs a raid that far ahead |
| Permanent spot outside 20 yd | pulled in anyway | the pull reaches 35 yd | rejected |

## Not verified
- No kill longer than 97 s was in the sample. The third pull (about 2:24) and B3 are extrapolated from the 51 s timer.
- Nobody has tested this exact order in game.
- The old `Claude session map draft.png` is wrong. Its scale was off: the "20 yard" circles are about 28 real yards.
