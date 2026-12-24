# Khalith the Dreadspinner: research

Research only: numbers, sources, reasons. What the raid reads is `khalith_guide.md` with `khalith_map.png`.

**Last nerf: 2026-12-16** (live 12-17). Source: Blizzard forum hotfix thread 2403040, post 27, and Warcraft Tavern. Both spiders -10% health, Khalith slower, Arrax melee -30%, Pierce -30%, Blight -15% and its poison -25%. Searches found no later change to this boss. The 12-17 hotfix only fixed raid bugs. A post for 12-18 could not be opened.

## Facts

(log) = 17 kills on Warcraft Logs, read 2026-12-24, 98 to 146 sec long, killed 2026-12-18 to 12-24. The first 10 were used to find the patterns. The last 7 were fresh kills, used only to test them. 6 of the 17 have 2 tanks.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Fixate (Khalith) | 1 random player, tanks and healers too | none | 0:01, then every 21 s | run | log |
| Coiled Gallows (Khalith) | starts when she is within about 8 yd of her target | none, player is webbed | 4 s cast; new Fixate about 2 s later | keep away, break the web | log, guide |
| Ruinous Blight (Arrax) | whole raid | 1,730 before resists, then 237 every 3 s for 15 s | 0:21, then every 25.7 s | heal, cure poison | log |
| Dreadful Pierce (Arrax) | current target only | median 2,382, max 4,275 | 0:13, then every 12-18 s, median 15-16; 2 s cast | tank defensive | log |
| Arrax melee | tank | median 812, max 2,192 | constant | tank healing | log |
| Berserk | the spider that lives | Arrax +150% attack speed, Khalith +500% | when the other dies | kill both together | guide |
| Webs at the room edge | outside about 33 yd | none | always there | stay inside | guide, log map |

- Health: Khalith 308,642. Arrax 462,964 (log).
- Khalith never hit anyone with melee in 17 kills. Her only danger is the web.
- Speed: 5.2 yd/s with no slow, 2.7 with Hamstring (50%), 1.6 with Crippling Poison (70%). Runners really do about 6 yd/s (log).
- Player health: median 6,208. After a Blight hit the lowest player was at 24%.
- **Nobody died in 17 kills.** The log shows 3 deaths, all hunters who used Feign Death: they acted again later. Feign Death also makes Khalith pick a new target at once.

## Patterns, and the test on fresh kills

| Pattern | First 10 kills | 7 fresh kills |
|---|---|---|
| Next Fixate 21 s after the last (±1) | 51 of 56 | 39 of 43 |
| Blight on 0:21 + 25.7 s steps (±2) | 45 of 45 | 34 of 34 |
| Runner under 20 yd from Arrax: Khalith within 12 yd of Arrax | 13 of 17 | 7 of 10 |
| Runner 20-26 yd out: same | 8 of 10 | 8 of 13 |
| Runner over 32 yd out: same | 2 of 10 | 1 of 8 |
| Second spider dead within 9 s of the first | 10 of 10 | 7 of 7 |

- Fixate comes early only after a web or a Feign Death.
- Webs: 8 started in 116 Fixates, 6 finished. Each started with Khalith 4 to 8 yd from her target. 3 of the 8 started at once, because she picked someone standing next to her.
- Khalith died first in 11 of 17 kills, Arrax in 6. Both work.
- Slow: one melee slow covers over 75% of the fight in 10 of 17 kills.

## Per role

| Mechanic | Tank | Second tank | Melee | Range | Healers |
|---|---|---|---|---|---|
| Fixate | run the circle | taunt Arrax | run out, then circle | run the circle | run the circle, heal while running |
| Web | - | hit it | hit it | hit it | - |
| Slow | - | - | one keeps it up | help | - |
| Blight | - | - | cure if you can | cure if you can | heal, then cure |
| Pierce | defensive | defensive if he holds her | - | - | tank first |
| Both die together | - | - | hit both | hit the one with more health % | - |

One phase from pull to kill, so one layout.

## Why this layout

| Way to handle it | Slack | Walking | Fails how | Verdict |
|---|---|---|---|---|
| Kill them before the first Fixate | - | - | she picks someone at 0:01 | impossible |
| Stand still, let her web people | none | none | about 8-17 s without that player, every time | rejected |
| Run far away from her | large | a lot | she leaves Arrax, nobody hits both | rejected |
| Tank drags Arrax after the runner | - | everyone | whole raid moves; range loses casts | only one-tank raids, when the tank is picked |
| **Runner circles Arrax at 20 yd** | 5 yd (log median), 1.4 in the worst start (calc) | only the runner | she webs one person, the raid breaks it | **picked** |

- **Why a circle:** she always runs straight at you and is slower. So she cuts the corner and stays near the middle. With a 50% slow she sits about 9 yd from Arrax (calc). Logs: 10 to 11 yd.
- **Slack:** in the logs she comes no closer than 13-14 yd (median), so 5 yd to spare. Once you are on the circle, 17 or 23 yd works as well as 20 (calc: 7 yd or more to spare). The tight moment is the start: if she stands right between you and Arrax and you react after 1.5 s, she gets to 9.4 yd. That is only 1.4 yd to spare, under the 3 yd rule. No circle size fixes it, and a mistake there costs one web, not a wipe.
- **From the logs:** melee behind Arrax, healers 22 yd out, range 26 yd out (medians). Arrax stays in the middle of the clear floor.
- **From the operator's rules:** second tank at the side, one healer on each side, 3 range behind.
- **Mine (calc):** range at 25 yd, so the 20 yd circle passes in front of them. Healer to tank 26 yd, healer to the farthest range 35 yd.
- `node tools/khalith_check.mjs` shows all distances.

### Where sources disagree
- **Tank picked.** Guides say one tank, no swap. In one-tank raids the tank runs and drags Arrax along, and it works. We have two tanks, so the other one taunts. Only 1 of the 6 two-tank kills did this clearly (twice, 8-9 s after the pick). Taunt does work on Arrax (log).
- **Which spider first.** Method: Arrax first or both together. Tavern: both together. The logs show both orders.

## Fight length

| | Kill time |
|---|---|
| First 100 guild kills, 2026-12-09/10 | median 4:03, half between 3:38 and 4:35 |
| Top 1,000 kills now | 1:38 to 2:26 |

Setup of 250 sampled top kills: 238 use one tank, 12 use two.

## Not verified
- Nobody has tested this layout in game.
- The instant taunt when the tank is picked is a plan, see above.
- How much the edge webs slow. Two guides say they slow. Runners more than 40 yd out moved at about 4 yd/s instead of 6 (log), which fits.
- Slower raids: the timers should just repeat. No kill longer than 2:26 was read.
- The berserk numbers come from one guide and the wiki, not from the logs.
- The map picture is a browser view of the public Warcraft Logs map (`log_map.jpg`).

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg. Mobalytics and Conquest Capped blocked the reader.
