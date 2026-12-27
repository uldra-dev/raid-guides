// Consumables per class, all nine bosses. Paste in the built-in browser on a forever.warcraftlogs.com page. Needs no other tool.
// The same functions ran in the browser piece by piece on 2026-12-27 (144 kills, about 8 sec each). The saved file passed a syntax check only.
// crawl(): fills K with 16 kills per boss (8 from the hunter ranking, 4 fast, 4 ordinary). `phase` and `qlog` show how far it is. 403 or 429 stops it.
// show(filter): share of players with a buff at the pull, a weapon oil or an item used. Example: show(p => p.c == 'Hunter' && p.s == 'Survival')
// TRAPS: match by spell id. Many logs are not in English, and Forever's own spells have no name in the log.
// Names: https://nether.wowhead.com/forever/tooltip/spell/<id> (JSON, no login). Player names are never printed or saved.
window.sl = ms => new Promise(r => setTimeout(r, ms)); window.J = {}; window.K = {}; window.qlog = []; window.phase = '';
window.CK = [3491, 3486, 3484, 3489, 3483, 3487, 3485, 3490, 3488];
window.table = async (kind, enc, cls, page) => {
  const x = await fetch(`/zone/rankings/table/3003/${kind}/${enc}/3/10/1/${cls}/Any/0/0/0/0/0/?search=&page=${page}&affixes=0&faction=0&dpstype=rdps&restricted=0&includeProgressMap=true&externalBuffs=0`);
  if (x.status != 200) return [];
  return [...new Set([...(await x.text()).matchAll(/reports\/([A-Za-z0-9]{16})\?fight=(\d+)/g)].map(m => m[1] + ':' + m[2]))];
};
window.pull = (k, enc, grp, o, ft) => {
  const t0 = ft.start_time, ps = {};
  for (const p of o.composition) ps[p.id] = { c: p.type, s: p.specs?.[0]?.spec, r: p.specs?.[0]?.role, a: [], te: [], cast: {}, buff: {}, dmg: 0, agi: null };
  for (const e of o.events) {
    const g = e.ability?.guid, p = ps[e.sourceID], t = Math.round((e.timestamp - t0) / 1000);
    if (!p) continue;
    if (e.type == 'combatantinfo') { p.a = (e.auras || []).map(a => a.ability); p.te = (e.gear || []).map(x => x.temporaryEnchant).filter(Boolean); p.agi = e.agility; }
    else if (e.type == 'cast' && g) (p.cast[g] = p.cast[g] || []).push(t);
    else if (e.type == 'applybuff' && e.targetID == e.sourceID && g) (p.buff[g] = p.buff[g] || []).push(t);
    else if (e.type == 'damage' && !ps[e.targetID]) p.dmg += e.amount || 0;
  }
  K[k] = { enc, grp, len: Math.round((ft.end_time - t0) / 1000), p: Object.values(ps) };
};
window.crawl = async (cls = 'Hunter') => {
  const L = [], seen = new Set(), bad = (k, s) => { qlog.push([k, s]); if (s == 403 || s == 429) { phase = 'STOPPED'; return true; } };
  const pick = (arr, n, e, g) => { let c = 0; for (const k of arr) { if (c >= n) break; if (!seen.has(k)) { seen.add(k); L.push([k, e, g]); c++; } } };
  phase = 'rankings';
  for (const e of CK) {
    const h = await table('dps', e, cls, 1); await sl(3000);
    const f = await table('speed', e, 'Any', 1); await sl(3000);
    let s = await table('speed', e, 'Any', 8); await sl(3000);
    if (s.length < 6) s = f.slice(20);
    pick(h.slice(0, 40), 8, e, 'top'); pick(f.filter((_, i) => i % 6 == 0), 4, e, 'fast'); pick(s.filter((_, i) => i % 6 == 1), 4, e, 'ordinary');
  }
  phase = 'kills';
  for (const [k, e, g] of L) {
    const [c, f] = k.split(':');
    try {
      if (!J[c]) {
        const a = await fetch(`/reports/fights-and-participants/${c}/0?lang=en&`);
        if (a.status != 200) { if (bad(k, a.status)) return; continue; }
        J[c] = { fights: (await a.json()).fights }; await sl(3500);
      }
      const ft = J[c].fights.find(x => x.id == f), b = await fetch(`/reports/replaysegment/${c}/${e}/${ft.start_time}/${ft.end_time}`);
      if (b.status != 200) { if (bad(k, b.status)) return; continue; }
      pull(k, e, g, await b.json(), ft);
    } catch (z) { qlog.push([k, z.message]); }
    await sl(4000);
  }
  phase = 'done';
};
window.BUFF = { 3223: 'Trolls Blood', 7844: 'Fire Power', 10669: 'Scorpok', 11348: 'Greater Armor', 11364: 'Magic Resistance', 11371: 'Gift of Arthas', 11396: 'Greater Intellect', 11405: 'Greater Strength', 11406: 'Demon Slaying', 11474: 'Shadow Power', 16323: 'Juju Power', 16325: 'Juju Chill', 16326: 'Juju Ember', 16327: 'Juju Guile', 16329: 'Juju Might', 17038: 'Firewater', 17538: 'Mongoose', 17539: 'Greater Arcane', 17626: 'Titans', 17627: 'Distilled Wisdom', 17628: 'Supreme Power', 18264: 'Headmasters Charge', 22789: 'Gordok Grog', 22790: 'Kreegs Stout', 25804: 'Rumsey Rum', 1248406: 'food stamina', 1248420: 'food agility', 1248421: 'food intellect', 1248422: 'food strength', 1249519: 'food attack power', 1249520: 'food spell damage', 1249523: 'food crit', 1249926: 'food spirit', 1249927: 'food healing', 1250920: 'Phalanx', 1250928: 'Fortitude', 1250931: 'Greater Fortitude', 1250940: 'Owl', 1250944: 'Lesser Mageblood', 1250972: 'Nature Power', 1250986: 'Grizzly', 1252558: 'Elemental Purging', 1252559: 'Beast Slaying', 1293740: 'Natural Accuracy', 1293741: 'Natural Aggression' };
window.USE = { 9512: 'Thistle Tea', 11406: 'Demon Slaying', 11732: 'Major Healthstone', 11903: 'mana potion', 17530: 'mana potion', 17531: 'Major Mana', 12419: 'Solid Dynamite', 13241: 'Sapper', 16666: 'Demonic Rune', 17528: 'Mighty Rage', 17534: 'Major Healing', 17540: 'Greater Stoneshield', 16322: 'Juju Flurry', 17543: 'Greater Fire Protection', 17544: 'Greater Frost Protection', 17546: 'Greater Nature Protection', 17548: 'Greater Shadow Protection', 17549: 'Greater Arcane Protection', 19769: 'Thorium Grenade', 23063: 'Dense Dynamite', 27869: 'Dark Rune', 1251932: 'Major Spellblasting', 1251940: 'Major Frenzy', 1269282: 'Saf-T Dynamite' };
window.OIL = { 25: 'Shadow Oil', 1643: 'Dense Sharpening', 1703: 'Dense Weightstone', 2506: 'Elemental Sharpening', 2625: 'Lesser Mana Oil', 2627: 'Wizard Oil' };
window.show = (flt, min = .1) => {
  const P = Object.values(K).flatMap(x => x.p.filter(p => flt(p, x))), o = {};
  for (const p of P) for (const s of new Set([...p.a.map(i => BUFF[i]), ...p.te.map(i => 'weapon: ' + (OIL[i] || i)), ...Object.keys(p.cast).map(i => USE[i] && 'used: ' + USE[i])].filter(Boolean))) o[s] = (o[s] || 0) + 1;
  return P.length + ' players | ' + Object.entries(o).filter(z => z[1] / P.length >= min).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + Math.round(100 * v / P.length)).join(', ');
};
