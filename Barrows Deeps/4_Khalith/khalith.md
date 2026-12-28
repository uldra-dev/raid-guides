# Khalith the Dreadspinner: research

Research only: numbers, sources, reasons. What the raid reads is `khalith_guide.md` with `khalith_map.png`.

**Last nerf: 2026-12-16** (live 12-17). Source: Blizzard forum thread 2403040, post 27. Both spiders -10% health, Khalith slower, Arrax melee -30%, Pierce -30%, Blight -15%, its poison -25%. The posts for 12-17 and 12-18 (posts 28 and 29, the last ones) do not touch this boss. The logs agree: health of both spiders and the poison tick are the same in all 37 kills from 12-18 to 12-24.

## Facts

(log) = 37 kills on Warcraft Logs, read 2026-12-24, 98 to 146 sec long, killed 2026-12-18 to 12-24. 26 have two tanks. 17 have exactly our setup (2 tanks, 2 healers, 3 melee, 3 range): every such kill in the top 1,000 after the nerf. (spell) = Wowhead spell data.

| Ability | Reach | Damage | Timer | Forces | Source |
|---|---|---|---|---|---|
| Fixate (Khalith) | 1 player, any role, never the same twice in a row | none | 0:01, then every 21 s | run | log |
| Paralyzing Venom, then Coiled Gallows (Khalith) | 8 yd from her target | none: 10 s stun, then a web | at once when she is that close; web cast 4 s; new Fixate 2 s later | stay away, break the web | spell, log |
| Ruinous Blight (Arrax) | whole raid | 1,730 before resists, then 263 every 3 s for 15 s | 0:21, then every 25.7 s | heal, cure poison | log |
| Dreadful Pierce (Arrax) | current target only | median 2,382, max 4,275 | 0:13, then every 12-18 s, median 15-16; 2 s cast | defensive | log |
| Arrax melee | current target only | median 812, max 2,192 | constant | tank healing | log |
| Berserk | the spider that lives | Arrax +150% attack speed, Khalith +500% | about 10 s after the first one dies | kill both together | guides |
| Binding Webs | edge of the room | none, 30% slow | always | stay inside | spell, guide, map |

- Health: Khalith 308,642. Arrax 462,964 (log).
- Khalith's speed: 5.2 yd/s with no slow, 2.7 with a 50% slow, 1.6 with a 70% slow (log).
- Players run about 6 yd/s and react 2 s after the pick (median). The slow quarter needs 3.5 s or more (log).
- Khalith never hit anyone with melee. Nobody even tried to taunt her in 37 kills, and a guide says it does not work.
- **Arrax has no cone.** 704 of her hits came while someone else stood in front of her too. None hit two people. So turning her is fine.
- Berserk delay: three guides say 10 s. In the logs Arrax does not hit faster in the first 8.5 s after Khalith dies, and no kill took longer. The guide says 8 s, so it holds either way.
- Nobody died in 37 kills. The 5 "deaths" in the logs are hunters who used Feign Death. That and Vanish make Khalith pick a new target.

- **Resistance makes the fight much easier (op 2026-12-24).** The raid damage is what makes this boss hard. Resistance potions (+50), Aspect of the Wild and Mark of the Wild. Operator experience in game. Aspect of the Wild is now measured too (see "Ordinary raids").
- **Hunter traps are the wrong way to slow her (op 2026-12-24).**

## What the casts show

**Who slows.** In 10 of the 17 kills with our setup, one melee does over 80% of their damage on Khalith and stays about 6 yd from her all fight. 9 of these 10 use a 70% poison slow (up 82-98% of the fight), one uses Hamstring (81%). In the other 7 kills the main slow is a hunter's (2), a warrior's who hits both spiders (2), a shaman's (1), a totem (1), or none (1).
- The glued melee does 18-41% of all damage Khalith takes. Range splits about evenly, the other melee mostly hit Arrax.
- 9 of the 17 kills have her at 1.6 yd/s, so the 70% slow. That is the most common plan, and the one the guide picks.
- **Khalith almost never hunts the glued melee: 2 of 107 picks after the pull.** The first pick at the pull can hit them like anyone (1 of 17). Chance alone would give about 12. The logs hold no threat numbers, so the reason can't be read. Damage rank does not explain it. The guide only uses the fact, and has a backup if she picks them.

**The tank on Arrax gets hunted (22 cases in 26 kills).**

| | Cases | Raid damage in those 20 s, against the kill's own average | Damage the hunted tank takes per second | Arrax moves |
|---|---|---|---|---|
| Other tank takes Arrax, median 5 s after the pick | 14 | 95% (11 usable) | 185 | 1 yd |
| Tank keeps her and drags her along | 8 | 106% (5 usable) | 642 | 31 yd |

- Picked: the swap. It is what most two-tank raids do. It costs about 2 s of raid damage per case. Arrax and the raid stay in place.
- With one tank, dragging works too.

**Webs: 14 in 259 hunts.** About half hit someone who was next to her when she picked them. The rest hit people who started far away; in 4 of 6 measured cases they had hardly moved. A web takes 8 to 28 s to break. Melee and range break it.

**Who cures Blight:** healers 61%, paladin tanks 23%, melee 15%.

**Pierce:** tanks press a short shield skill for it. Big defensives are rare (5 Shield Walls in 321 Pierces).

## Cleaving both spiders

Question from the raid lead (op 2026-12-24): keep Khalith close to Arrax so melee can cleave, if a warrior is in the raid. **Yes for a damage warrior, and the 20 yd circle is close enough.** The old melee rule was the problem: it always sent them to the far side of Arrax.

(log) 24 kills (some of our setup are also in the 37 above), 12-18 to 12-24, 1:55 to 2:25 long, picked by setup and kill time. 17 with a damage warrior (16 Fury, one of them with two, and 1 Arms), 7 without. Pattern from 10 of the 17, test on the other 7. Reader: `tools/khalith_cleave.js`.

**Who cleaves.**
- 289 of 453 top-1,000 kills after the nerf have a damage warrior (64%, a little more in truth: the Fury list stops at 2:22).
- Fury: 25-55 double hits per kill, about 10% of their damage (6-15%). That is 1.4% of raid damage (0.8-2.2%), about 80 damage per second.
- Retribution paladin (in 15 of 24 kills): 2-7% of their damage, from Consecration. Enhancement shaman (18 of 24): 1-9%, from Fire Nova, their totem not counted. Rogue and feral druid: nothing.

**How close.** Whirlwind and Cleave that hit both, by distance between the spiders:

| Distance | Pattern kills | Fresh kills |
|---|---|---|
| up to 15 yd | 184 of 194 | 136 of 139 |
| 15-20 yd | 27 of 36 | 9 of 14 |
| 20-26 yd | 13 of 19 | 5 of 9 |
| over 26 yd | 0 of 9 | 0 of 4 |

- What counts is how far the warrior stands from Khalith: within 15 yd 353 of 376 hit both, farther out 21 of 48.
- Closer than 15 yd between the spiders gives nothing extra. So "as close as possible" is not needed.

**Damage per second, spiders within 15 yd against farther apart** (same kill, same third of the fight, median of the kills):

| | Warrior | Other melee | Raid |
|---|---|---|---|
| 17 kills with a warrior | +19%, up in 13 of 17 (8 of 10 pattern, 5 of 7 fresh) | +6%, up in 10 of 17 | +4%, up in 10 of 17 |
| 7 kills without | - | +6%, up in 5 of 7 | 0%, up in 3 of 7 |

The warrior's gain is fairly sure. The +4% for the raid is not proven: single kills run from -15% to +39%. The safe number is the counted one, 1.4% of raid damage, about 2 s of a 2:15 kill.

**Where they stand.** With the spiders within 15 yd: 83% of the time on Khalith's half of Arrax, 8.4 yd from Khalith and 10.6 from Arrax (medians).

**How the hunted run.** Not tighter for a warrior. Runner to Arrax: median 22.6 yd with a warrior, 25 without. Khalith to Arrax: 11.2 and 10.7. She is within 15 yd 71% and 65% of the time.

**Cost.** Warriors do not step away before a pick: 9.7 yd from her (median). Webs by distance at the pick, whole raid: under 11 yd 7 of 13, 11-15 yd 2 of 17, 15 yd or more 4 of 104. Warriors picked within 11 yd: 3 of 4 webbed. A web takes a player out for 8-28 s, so one web eats the whole cleave gain (calc). Webs per hunt: 12 of 110 with a warrior, 4 of 47 without, too few to compare.
- So: cleave between picks, step away before each one. The 3 s before a pick hold 12% of the extra damage, so stepping out costs little (calc).

**Can the circle be tighter?** (calc, `node tools/khalith_check.mjs`, 70% slow, 15 yd at the pick)

| Circle | Closest she gets | Slack to 8 yd | She sits from Arrax |
|---|---|---|---|
| **20 yd** | 11.2 | 3.2 | 5.8 yd |
| 18 yd | 9.5 | 1.5 | 5.2 yd |
| 15 yd | 6.8 | none | 4.8 yd |
| 20, then 18 once she is 18 behind | 9.7 | 1.7 | 5.2 yd |
| 20, then 15 once she is 15 behind | 6.7 | none | 4.7 yd |

A tighter circle brings her 1 yd closer and adds no double hits. 20 yd stays. With a 50% slow (23 yd circle) she sits about 11.5 yd out, still in reach.

## Patterns, and the test on fresh kills

| Pattern | Found in | Fresh kills |
|---|---|---|
| Next Fixate 21 s after the last (±1) | 51 of 56 | 39 of 43 |
| Blight on 0:21 + 25.7 s steps (±2) | 45 of 45 | 34 of 34 |
| Never the same target twice in a row | 137 of 137 | 85 of 85 |
| Glued melee is not hunted | 69 of 70 | 36 of 37 |
| One melee glued to Khalith, our setup | 7 of 11 | 3 of 6 |
| Hunted tank: the other tank takes Arrax | 6 of 12 cases | 8 of 10 cases |
| Second spider dead within 9 s of the first | 23 of 23 | 13 of 13 (one kill logged no death) |

Fixate comes early only after a web, a Feign Death or a Vanish.

## Ordinary raids (15 kills and 5 wipes, read 2026-12-27)

Our exact setup, after the nerf, from small rankings (US roleplay server 15010, Taiwan region 19, Korea region 18): every such kill on their first two pages, 175 to 289 s. The 5 wipes come from 2 of the same reports. Reader: `tools/tangleclaw_khalith_logs.js`.

- **Webs kill.** 3 deaths in 15 kills, all webbed 4 to 14 s before (melee, range, tank). First death in 5 of 5 wipes: a webbed person. A wipe goes on with a dead tank and Arrax on the raid.
- **Webs per hunt:** kills 10 of 162, wipes 15 of 57. (Top raids: 14 of 259.)
- **Distance at the pick:** under 8 yd 6 of 8 webbed, 8-15 yd 7 of 30, 15 yd or more 11 of 175.
- **Late webs (over 8 s after the pick), 13:** in 7 she moved 3.9 yd/s or more, so no working slow. In 3 of the others the runner was 28 yd or more from Arrax, near the edge webs.
- **By role:** tanks 9 of 41 hunts, melee 5 of 48, range 7 of 74, healers 4 of 56.
- **Khalith's speed per pull, median:** 1.6 in 2 of 20, 2.2 to 3.1 in 18. So ordinary raids run a 50% slow.
- **Runner to Arrax:** median 28 yd, not 20.
- **Web health** about 11,300. Web broken after 8-12 s in 7 of 8 measured cases, once after 24 s.
- **Aspect of the Wild (20190), measured.** First hit of Blight taken, as a share of 1,922, non-tanks: 4 kills with it 0.80, 0.83, 0.83, 0.84. 11 kills without 0.88 to 0.94. Gift of the Wild in all 15. So about 9 points less damage. This backs the operator's experience.
- **Resistance potion:** one player used Nature Protection in one kill, nobody Magic Resistance. Not measurable.
- **Blight:** raid at about 67% health after it (median of the kill medians, non-tanks). Pierce: median 2,437, 95% under 3,081 (254 hits).
- Both spiders died within 9 s of each other in all 15 kills.
- **ENTRANCE on the map** is read from where the raids stand at the pull (south of Arrax).

## Per role

| Mechanic | Tank | Second tank | Khalith's melee | Other melee | Range | Healers |
|---|---|---|---|---|---|---|
| Slow | - | - | always | backup | help | - |
| Before each pick | 15 yd from her | 15 yd from her | - | 15 yd from her | already there | already there |
| Between picks | Arrax | Arrax | on her | Arrax. Warrior: where both can be hit | - | - |
| Hunted | run | run | run, someone else slows | run | run | run, heal while running |
| Arrax tank hunted | run | take Arrax | - | - | - | watch the new tank |
| Web | - | help | - | break it | break it | - |
| Blight | cure if you can | cure if you can | - | cure if you can | - | heal, then cure |
| Pierce | defensive | - | - | - | - | tank first |

One phase from pull to kill, so one layout.

## Why this layout

| Way to handle it | Slack | Walking | Fails how | Verdict |
|---|---|---|---|---|
| Kill them before the first hunt | - | - | she picks someone at 0:01 | impossible |
| Stand still, let her web people | none | none | about 10-28 s without that player, every time | rejected |
| Run far away from her | large | a lot | you end up in the edge webs, range can't reach her | rejected |
| Tank drags Arrax along | - | whole raid | more damage on the hunted tank | only with one tank |
| First version: circle at 20 yd, no rule for the pick | 1.4 yd | runner | she is next to you when she picks you | dropped |
| **15 yd away at the pick, away first, then circle at 20 yd** | 3 yd or more | runner, melee step around Arrax | one web, the raid breaks it | **picked** |

- **Slack (calc, `node tools/khalith_check.mjs`):** she stuns at 8 yd, so 3 yd of slack means never closer than 11. With a 70% slow and 15 yd at the pick she gets no closer than 11.2 yd, for every place she can stand and a reaction of 1 or 2 s. With a 50% slow it takes 18 yd at the pick and a 23 yd circle: 11.4 yd. That is the "+3 yards" in the guide. Someone who reacts after 3.5 s has less: that costs one web.
- **Exception:** her own melee can't keep 15 yd. That is fine because she almost never picks them.
- **Why melee can do it for free:** they hit Arrax from about 10 yd away from her middle (log). Straight across from Khalith is 14 to 20 yd.
- **Is the 15 yd rule from the logs?** No, raids are sloppy: 39% of the melee and 47% of second tanks stand within 11 yd at the pick. They pay for it: 4 of 11 hunts that started within 8 yd ended in a web, against 4 of 162 that started at 11 yd or more. One guide (classicwowforever) says to step away before the pick.
- **Why a circle:** she runs straight at you and is slower, so she cuts the corner and stays 6 to 8 yd from Arrax (calc). It keeps her in cleave reach of Arrax (see "Cleaving both spiders"), near the middle, and the runner off the edge webs. The first count found the same raid damage (99-104%) at every distance between the spiders. That mixed raids with and without a cleaving warrior, so it says nothing about cleave. Range stand 25 yd out, so on the far side of Arrax she is 31-33 yd away. For those seconds they hit Arrax.
- **From the operator's rules:** second tank at the side, one healer on each side, 3 range behind.
- **Mine (calc):** healers 24 yd out, so the circle passes in front of them. Healer to tank 28 yd, to the farthest range 37 yd.

### Where sources disagree
- **Tank hunted.** One guide (umbralmarket) says the tank walks Arrax around. Two-tank raids in the logs mostly swap.
- **Slow.** Guides name Hamstring (50%) most. In our setup the 70% poison slow is more common (log).
- **Which spider first.** Guides: Arrax first, or both together. Logs: both orders, always within 9 s.
- **Web cast time.** Spell data 3 s, guides and logs 4 s.

## Fight length

| | Kill time |
|---|---|
| First 100 guild kills, 2026-12-09/10 | median 4:03, half between 3:38 and 4:35 |
| Top 1,000 kills now | 1:38 to 2:26 |

A slower raid sees the same thing for longer. There is no second phase.

## Not verified
- Killed in our raid on 2026-12-27, without a log. Whether the raid used this layout is not known.
- No kill in the logs shows a warrior who cleaves and steps out before every pick. The cost of stepping out is a calculation.
- One Arms warrior only (3.6% of their damage), so the numbers are for Fury.

Guides read: Method, Warcraft Tavern, Timesaver, warcraft.wiki.gg, classicwowforever, umbralmarket, swingtimer, Wowhead spell pages. Icy Veins, Mobalytics and Conquest Capped blocked the reader. The map picture is a browser view of the public Warcraft Logs map (`log_map.jpg`).
