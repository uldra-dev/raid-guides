// Reads boss timers and real positions from public Warcraft Logs replays.
// Run inside the built-in browser on a forever.warcraftlogs.com rankings page (javascript_tool).
// Scripts outside a browser get a bot check. Don't work around it. About 10 kills with pauses is enough.
// Player names are never printed or saved. Coordinates are in yards.
// Barrow Deeps = zone 3003. Encounters: Chillhowl 3491, Tangleclaw 3486, Khalith 3489, Well of Sorrow 3483, Amethrax 3484.
const ENC = 3486, ZONE = 3003, PAGES = [1, 15], PER_PAGE = 5;
const sl = ms => new Promise(r => setTimeout(r, ms));
const listKills = async n => {
  const h = await (await fetch(`/zone/rankings/table/${ZONE}/speed/${ENC}/3/10/1/Any/Any/0/0/0/0/0/?search=&page=${n}&affixes=0&faction=0&dpstype=rdps&restricted=0&includeProgressMap=true&externalBuffs=0`)).text();
  return [...new Set([...h.matchAll(/reports\/([A-Za-z0-9]{16})\??[^"]*?fight=(\d+)/g)].map(m => m[1] + ':' + m[2]))];
};
window.role = p => { const s = p.specs[0] || {}; if (s.role == 'tank') return 'T'; if (s.role == 'healer') return 'H';
  return ['Hunter', 'Warlock', 'Mage'].includes(p.type) || ['Shadow', 'Balance', 'Elemental'].includes(s.spec) ? 'R' : 'M'; };
// x/y belong to the target when resourceActor is 2, else to the source
window.track = D => { const T = {}; for (const e of D.o.events) { if (e.x === undefined) continue; const id = e.resourceActor == 2 ? e.targetID : e.sourceID; (T[id] = T[id] || []).push([e.timestamp - D.ft.start_time, e.x / 100, e.y / 100]); } return T; };
window.__D = {};
const report = [];
for (const n of PAGES) for (const it of (await listKills(n)).slice(0, PER_PAGE)) {
  const [c, f] = it.split(':');
  const a = await fetch(`/reports/fights-and-participants/${c}/0?lang=en&`); if (a.status != 200) { report.push(['stopped', a.status]); break; }
  const j = await a.json(), ft = j.fights.find(x => x.id == f); await sl(700);
  const b = await fetch(`/reports/replaysegment/${c}/${ENC}/${ft.start_time}/${ft.end_time}`); if (b.status != 200) { report.push(['stopped', b.status]); break; }
  const o = await b.json(); await sl(700);
  __D[it] = { o, ft, enemies: j.enemies.map(e => ({ id: e.id, guid: e.guid, name: e.name })) };
  const casts = {}; // by spell id: names are missing in some logs
  for (const e of o.events) if (!e.sourceIsFriendly && e.type == 'cast' && e.ability && e.ability.name != 'Melee') (casts[e.ability.guid + ' ' + e.ability.name] = casts[e.ability.guid + ' ' + e.ability.name] || []).push(+((e.timestamp - ft.start_time) / 1000).toFixed(1));
  report.push({ sec: (ft.end_time - ft.start_time) / 1000, comp: o.composition.map(role).sort().join(''), map: o.maps[0], casts });
}
JSON.stringify(report);
