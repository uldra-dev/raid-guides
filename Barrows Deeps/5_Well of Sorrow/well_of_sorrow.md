# Well of Sorrow: research

Research only: numbers, sources, reasons. What the raid reads is `well_of_sorrow_guide.md` with `well_of_sorrow_map.png`.

**Last nerf: 2026-12-16** (live 12-17). Source: Blizzard forum thread 2403040, post 27. Enrage 60 s later, Tears -10% health, Merciless Flood -25%, Power Overwhelming -25%. The posts for 12-17 and 12-18 (28 and 29, the last ones) do not touch this boss. Every log below is from after it.

## Raid result (game, 2026-12-27)
Killed in 3:48 with 2 tanks. Operator's report, no combat log.
- The cliff notes are the operator's own text. Wash at 20 to 28 stacks (was: 20). Burn from 10% (was: 25%).
- Stacked puddles are all used up by one person, so the second tank moves 10 yd after the first Tear. The logs below say 76 of 107 close pairs still washed two people. The operator's version wins.
- Massive raid damage starts when the boss can't hit the person with the most threat. The logs show it when nobody is in melee.

## Facts

(log) = Warcraft Logs, read 2026-12-24. 37 kills with exactly our setup (2 tanks, 2 healers, 3 melee, 3 range), 111 to 266 sec long, killed 2026-12-18 to 12-24. 21 are fast (top 1,000), 16 are ordinary raids (158 sec or longer). Plus the rank 1 kill (1 tank, 96 sec) and 9 wipes. (spell) = Wowhead spell data.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Power Overwhelming, "stacks" (1293537) | 3 random people without stacks, any role. Hits everybody within 8 yd of them | 28 per stack, every 3 s. +1 stack every 3 s, no limit seen (63 the highest) | 0:14, then every 30.3 s | spread, wash off | log |
| the same, good side | the carrier | +3% haste per stack, spells cost no mana | - | don't wash too early | spell |
| Summon Tears (1293400) | 3 adds, about 11 yd from the boss middle, 235 of 283 first seen on the raid side, up to 20 yd apart, 9,999 health each, melee only | up to 1,894 a hit | 0:30, then every 40.1 s | second tank, kill them | log |
| Green puddle, Fel Drenched (1311670) | 5 yd around the place where a Tear died (nobody came closer than 5.4 yd without being washed) | none: removes all stacks of 1 person | works 2.0 s after the death, stays 100 s or more | walk in | log, guides |
| Merciless Flood (1293569) | whole raid | about 1,400, max 1,705, 2 s cast | first 0:22-0:28, then every 28 s (23-32) | heal first | log |
| Hydraulic Press (1293599) | the boss's target | 3,014-3,349, max 3,979 | first 0:15-0:20, then every 18 s (15-24) | tank healing | log |
| Boss melee | the boss's target | max 2,194 | constant | tank healing | log |
| Violent Swell (1293604) | whole raid | about 940, several times a second | only while nobody is in melee | always one in melee | log, guides |
| Berserk (1335469) | boss | +150% attack speed | 5:00 | kill before | guides |

- Boss health 842,098. He never moves. Players hit him from about 11 yd from his middle (14 at most).
- Player health: range and healers about 5,400, melee 6,500, tanks 9,600 (median).
- No interrupt, no dispel. Nothing on this boss can be kicked or cured.

## What the casts and positions show

**Fast raids and ordinary raids play it differently.**

| | Fast (21 kills, 1:51-2:11) | Ordinary (16 kills, 2:38-4:26) |
|---|---|---|
| Who washes | tanks: 30 of 41 washes. Others 0.5 per kill | everybody: 105 of 149 are not tanks |
| Stacks when they wash | 14 (median) | 22 (median, half between 17 and 27) |
| Stacks at the kill | 25 median, 39 highest | 18 median, 56 highest |
| Where Tears die | 12.4 yd from the boss middle (pool edge) | 18.8 yd |

- So a fast raid simply dies later than the boss. A raid that needs longer must wash. The guide's rule covers both: wash at 20, stop at 25% boss health.
- **One tank holds the boss** the whole fight (98% of his hits, median). No tank swap. **The second tank holds the Tears** in 35 of 37 kills. He uses taunts on them.
- **If the boss tank walks more than 16 yd from the boss middle, the boss hits somebody else:** 26 of 34 seconds. So the puddles belong at the pool edge.
- Tears: killed by range 49%, tanks 36%, melee 15% in ordinary raids. Dead after 24-29 s.
- Defensives are rare (Barkskin 8, Shield Wall 6 of 24 kills). Potions are damage potions in most kills.

**What the stacks are worth.** Damage of the same player against his own damage without stacks:

| Stacks | 1-10 | 11-20 | 21-30 | 31-40 |
|---|---|---|---|---|
| Range | +18% | +24% | +45% | +80% |
| Melee | +28% | +44% | +63% | +56% |
| Tanks | +18% | +31% | +34% | +33% |

Part of this is cooldowns and Execute at the end of the fight, so the real effect is a bit lower.

**What kills raids (9 wipes, first 4 deaths each).**
- Loose Tears on healers and damage dealers: 4 of 9 wipes. Tears hit non-tanks with 20% of their swings in wipes, 10-11% in kills.
- Too many stacks: people died at 23 to 63 stacks.
- Standing too close: 4 wipes with 1,100-2,500 splash damage in the 6 s before a death.
- Violent Swell came last in all 9 wipes, after 3 to 8 deaths, when nobody was left in melee.

**Frost resistance helps.** Stacks, Flood, Press and Swell are all frost.
- Kills with Frost Resistance Aura or Totem took 88.9 to 95.0% of the full stack and Flood damage (7 kills). Without: 95% (median, 24 or more kills, most with Gift of the Wild).
- Frost Resistance Aura (paladin) and Totem (shaman): +60. Mark or Gift of the Wild: +27. Magic Resistance Potion: +50, all schools, 3 min. Greater Frost Protection Potion: absorbs 1,950-3,250 frost, 2 min (Wowhead item and spell pages).
- Potions share one cooldown with damage potions. Not found for Forever: whether the +50 potion stacks with the aura. In Classic it did not, by player posts. So the guide names the potion only for raids without the aura or totem.

## Two questions, answered from the logs

Read again on 2026-12-24: the 16 ordinary kills, 7 of the fast ones, 8 wipes from 5 reports.

**Does the second tank get all 3 Tears right away? No, and that is normal.**
- A Tear hits somebody the moment it appears, most often a melee. All 3 are on a tank after 6 s (median), within 10 s in 51 of 68 sets (ordinary kills). In wipes it is just as fast (5 s).
- **The difference is keeping them.** Tears that left the tank again, counted only before the first death: 29 of 247 in kills (12%), 28 of 66 in wipes (42%). They went to healers and range most of the time.
- So the guide now says: 5 s head start for the tank, hit all 3, and a Tear on you means run to him. The 5 s are mine (about the median pick-up time), not a rule seen in the logs.

**Are there enough puddles at 20 stacks? Mostly, and the wait is short.**
- Ordinary kills: a free puddle was there in 104 of 160 cases. In the second minute 54 of 66, in the third 39 of 72.
- No free puddle: the next one came after 9 s (median, 15 s in the slow tenth). That is 3 to 5 more stacks, so about 25. Survivable.
- Wipes had free puddles too (54 of 59), and people washed as late as in kills. So puddles were not what separated a kill from a wipe. Loose Tears were.

## Patterns, and the test on fresh kills

| Pattern | Found in (24 kills) | Fresh (13 kills) |
|---|---|---|
| Stacks at 0:13.8 + 30.3 s steps (±1.5 s) | 112 of 122 | 64 of 65 |
| Always 3 people at once (first 3 times) | 71 of 72 | 37 of 39 |
| Tears at 0:30.4 + 40.1 s steps (±2 s) | 85 of 89 | 45 of 47 |
| First Flood 0:22-0:28 | 24 of 24 | 13 of 13 |
| Next Flood after 23-32 s | 98 of 101 | 53 of 54 |
| Next Press after 15-24 s | 154 of 158 | 89 of 90 |
| Press hits a tank | 182 of 182 | 102 of 103 |
| Splash hits stood within 9.5 yd | 1,461 of 1,523 | 1,134 of 1,161 |
| People not hit stood farther than 7.5 yd | 61,909 of 61,915 | 34,293 of 34,298 |
| Never more washes than dead Tears | 24 of 24 | 13 of 13 |
| One tank has 80% or more of the boss | 24 of 24 | 12 of 13 |
| Second tank has most Tear hits | 23 of 24 | 12 of 13 |
| No Violent Swell in a kill | 24 of 24 | 13 of 13 |

The log positions are 1-2 yd off, so the 8 yd from the spell data fits both splash rows.

### Where sources disagree
- **Immunity after washing.** Three guides say 30 s. The logs say no: 68 people were picked again within 28 s in the first 24 kills, 34 more in the fresh ones, the fastest after 1 s. 53 of 60 checked ones kept the new stacks.
- **When to wash.** Guides: 15-20, 18, 20, or as late as possible. Logs of ordinary raids: 22.
- **Puddles on top of each other.** Guides say keep them apart. In the logs, 76 of 107 pairs within 3 yd still washed two people. Apart is nicer, not needed.
- **"Not behind the Well, healers lose sight."** Direct heals landed on melee behind the pool as often as in front (12 heals in 211 melee samples straight behind, 41 in 667 in front).
- **Number of tanks.** Most guides say 1. The 2-tank raids in the logs give the second one the Tears.

## Per role

| Mechanic | Boss tank | Second tank | Melee | Range | Healers |
|---|---|---|---|---|---|
| Stacks | wash at 20, along the edge | wash at 20 | wash at 20 | wash at 20 | wash at 20, spells are free until then |
| Splash | 12 yd apart | 12 yd apart | 12 yd apart | 12 yd apart | 12 yd apart |
| Tears | - | hold all 3, keep hitting all 3 | stay on the boss | wait 5 s, kill them one by one | Tear on you: run to the second tank |
| Puddles | - | step off, make room | - | - | - |
| Flood | - | - | - | - | raid full before it |
| Press | be healthy | - | - | - | boss tank first |
| Swell | stay in melee | take over if he dies | stay in melee | - | - |

One phase from pull to kill, so one layout. The burn from 25% keeps the same places.

## Why this layout

| Way to handle it | Slack | Walking | Fails how | Verdict |
|---|---|---|---|---|
| Kill him before the stacks matter, only tanks wash | - | none | needs a kill in about 2:10. Longer: 40+ stacks, people die | what fast raids do. The 25% rule keeps this for the end |
| Everybody washes as soon as there is a puddle | 3 yd | a lot | puddles run out, half the damage bonus is gone | rejected |
| Tears die between melee and range (18 yd) | 3 yd | less for range | the boss tank must leave the pool and the boss hits a melee | rejected |
| Stack up and heal it | none | none | everybody takes everybody's stacks | rejected |
| **Everybody 12 yd apart, Tears die at the pool edge, wash at 20** | 3.4 yd | range 18-25 yd, once a minute | one late person has 26 stacks, still alive | **picked** |

- **Slack (calc, `node tools/sorrow_check.mjs`):** the closest two people stand 11.4 yd apart. Splash is 8.
- **Puddles are the bottleneck (calc).** 3 puddles every 40 s for 10 people. Wash at 20, none wasted: highest stack in a 4 minute fight is 28, even if Tears live 27 s. One puddle wasted per set: 46 to 48. That is why "stay off the puddles" is bold. In the kills, 42 of 190 washes were wasted on fewer than 10 stacks.
- **Why the second tank walks away:** he stands where they die, and the puddle takes 2 s to work. The puddle reaches 5 yd and Tears stand around him, so 11 yd gets him clear. The living Tears follow him. Away from the boss tank, because the other direction ends next to that tank.
- **Who washes when stacks are equal:** 3 people always start together, so the raid lead calls it.
- **Why 25%:** the last 25% took 25 s in the 21 fast kills (28 at most) and 39 s in the 16 ordinary ones (median, slowest 65). Someone who stops at 20 stacks then ends at 28 to 33. Someone at 25 or more would pass 38, so they still wash. Ordinary raids stopped washing at about 15% boss health (median).
- **From the logs:** boss tank at the edge all fight, Tears on the second tank, Tears dying at the edge, raid on the open west side, range 32 yd and healers 28 yd from the boss middle (median).
- **Changed from the logs:** spacing. Melee stand 8.7 to 10.4 yd from the next person (median), range 12.5 to 12.8. The layout uses 11.4 to 12.9 for all.
- **From the operator's rules:** second tank not next to the first, one healer on each side, 3 range on the raid side, middle range goes first.
- **Mine (calc):** the second tank changes between two places (11 yd apart), so new puddles never lie under his feet. "20 stacks" as the number. Healers 23 yd from the middle: everybody has a healer within 28 yd, both healers reach the boss tank (16 and 33 yd), 35 yd to the farthest person.
- **Fail check:** one late: 26 stacks, costs healing. One stands wrong: one more person takes splash. One dead: more puddles for the rest. Boss tank dead: second tank takes over, melee keep Swell away. Second tank dead: range is on the Tears already. No puddle left: stay apart, the next set comes within 40 s.

## Fight length

| | Kill time |
|---|---|
| First 100 guild kills, 2026-12-09/10 | median 3:49 |
| Top 1,000 kills now | 1:36 to 2:12 |
| Small servers now (Taiwan, Korea, US roleplay) | 2:50 (median of 156 kills) |

## Not verified
- Whether the raid used the exact places on the map.

90 kills with our setup are in the top 1,000. 21 of them were read, not all, because two sessions shared the connection and the fresh ones showed nothing new.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg, classicwowforever, talentsforever, umbralmarket, muscalab, Wowhead spell pages. Icy Veins, Mobalytics, Conquest Capped and Destructoid blocked the reader. The map picture is a browser view of the public Warcraft Logs map (`log_map.png`).
