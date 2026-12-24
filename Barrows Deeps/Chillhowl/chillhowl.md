# Chillhowl (Barrow Deeps, 10-man)

Post this block in Discord together with `chillhowl_map.png`.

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
- **Only one tank in front of him.** ||He hits in a cone.|| Second tank stands at his side.
- **Swap at 10 stacks.** New tank steps to the front, old tank goes to the side.
- **After every smash: drag him 35-40 yards, out of the snow.** B1 > B2 > B3 on the map.

## MELEE
- **Two behind him, left and right. One at his side, across from the second tank.** ||Don't stack. Stacked melee eats most of the extra spikes.||

## RANGE
- **Middle range goes first:** straight behind the boss, max range, then 5 yards in.
- **The other two:** 12 yards to the left and right of the middle one.
- Boss moved: middle range goes first again.

## HEALERS
- **One on each side of the boss, 20 yards out, a bit toward the tank.** ||You reach the tank and your half of the range.||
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
| Bitter Cold | tank | +2% Rime Slam damage per stack | one stack per hit he lands on the tank; 10 stacks after 32-61 s (7 kills) | swap at 10 | log; swap: op |
| Cone in front | front of the boss | not measured | not measured | only one tank in front | op |
| Frigid Squall | about 35 yd | none | first 32-45 s, then 51 s; lasts 10 s | run out | log, db; reach: guide |
| Blizzard | about 35 yd | median 468 every 2 s | during Squall | healing | log, db; reach: guide |
| Furious Smash | 20 yd | median 2,431 | 11 s after Squall starts | be outside 20 yd | log, db |
| Snowdrift | 20 yd patch at the smash spot | 1,250 every 2 s before resists | still hitting people 45 s later | move the boss | log, db |

- Pull speed: about 4.5 yd/s inward (log). Running out nets about 2.5 yd/s, at 7 yd/s run speed.
- Player health in these kills: median about 6,500. No single hit above kills a healthy player who is not tanking.
- Rime Slam: one tank took every slam in all 9 kills and ended on up to 19 stacks. The operator swaps at 10, so the guide does too.

Sources that disagree:
- Cone: the operator says he hits in a cone. In the logs every slam (46 of 46) hit one person, and 5 times someone else stood close in front and was not hit. The guide follows the operator. It costs nothing.
- Blizzard: a search summary of Icy Veins mixes it up with the 5 yd spike. The logs match Method: a storm around the boss.
- "Stalagmites can't be avoided" (Warcraft Tavern): true for the target. The extra hits on neighbors are avoidable.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg. Icy Veins and Conquest Capped blocked the reader.

## Why this layout

- **Distance to neighbors.** In the logs ranged and healers stand 25-26 yd from the boss (median), about 9-11 yd from the nearest person. Layout: range at 25 yd, 12.9 yd apart. Closest pair in the whole raid: 8.3 yd. Slack over the 5 yd spike: 3.3 yd.
- **Healers toward the front.** The 3 fastest kills all had their healer in the front half, 19-66 degrees from the tank. The layout uses 75 degrees, outside the cone. Healer to tank 19 yd, to the farthest range they cover 36 yd.
- **Melee.** In the logs they stand about 2 yd from each other, 7.6 yd from the boss center. 120 spikes caused 274 hits, so 154 were extra. At least 128 of those landed on melee and tanks.
- **Room.** Every standing spot keeps 4 yd or more from the red line, the rocks and old snow at B1, B2 and B3. Running out may touch the red line (calc).

| Way to handle the pull | Distance at the smash | Fails how | Verdict |
|---|---|---|---|
| Everyone runs at once | 35+ yd, slack 15 | hard to fail | healers do this |
| Finish the cast, running by 3 s | ranged 36, melee 24, slack 16 and 4 | 5-6 s late = one smash, about 2,400 | **picked** |
| Stay in and heal it | 0 | smash, full storm and snow on everyone | the fastest kill's casters did this; needs a raid that far ahead |
| Permanent spot outside 20 yd | pulled in anyway | the pull reaches 35 yd | rejected |

## Not verified
- No kill longer than 97 s was in the sample. The third pull (about 2:24) and B3 are extrapolated from the 51 s timer.
- Nobody has tested this exact order in game.
- The old `Claude session map draft.png` is wrong. Its scale was off: the "20 yard" circles are about 28 real yards.
