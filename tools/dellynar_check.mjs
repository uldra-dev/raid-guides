// Checks the Del'lynar layout. Usage: node tools/dellynar_check.mjs
// Orb line: people within 2 yd get hit (log: 450 of 458 soaks), 3 soakers + tank needed. Sweep: blast radius 10 yd. Run speed 7 yd/s, 2 s reaction.
import {PL,OUT,ROWS,BLAST,SAFE,ROOM,d} from './dellynar_layout.mjs';
const V=7,RE=2,LINE=2;let bad=0;const say=(ok,t)=>{if(!ok)bad++;console.log((ok?'ok   ':'BAD  ')+t)};
const P=PL.map(([t,n,x,y])=>({t,n,p:[x,y]})),R=P.filter(q=>q.t=='R'),H=P.filter(q=>q.t=='H');
for(const [g,o] of Object.entries(OUT)){const s=Math.sign(o[0]),team=P.filter(q=>q.t!='T'&&Math.sign(q.p[0])==s),last=Math.max(...team.map(q=>Math.abs(q.p[0])));
 say(team.length==4,`${g} side: ${team.length} soakers, 3 needed`);
 say(Math.abs(o[0])-last>=3,`${g} side: tank ends ${Math.abs(o[0])-last} yd past the last soaker`);
 const run=d([4,0],o),t=RE+run/V;say(t<5,`${g} side: tank runs ${run} yd, there after ${t.toFixed(1)} s, orb arrives after about 5 s`);
 const step=Math.max(...team.map(q=>Math.abs(q.p[1])));say(RE+step/V<3.5,`${g} side: longest step onto the line ${step} yd, done after ${(RE+step/V).toFixed(1)} s, orb leaves after 3.5 s`);
 for(const h of H)say(d(h.p,o)<=30,`${g} side: healer to the tank outside ${d(h.p,o).toFixed(0)} yd`)}
const T2=P.find(q=>q.n=='Tank 2').p;say(Math.abs(T2[1])-LINE>=3,`other tank: ${Math.abs(T2[1])-LINE} yd outside both orb lines`);
say(Math.min(...R.flatMap(a=>R.filter(b=>b!=a).map(b=>d(a.p,b.p))))>=5,'range 5 yd apart between orbs');
const mr=Math.min(...R.map(r=>Math.hypot(...r.p)))-10.5;say(mr>=3,`range to minimum range (10.5): slack ${mr.toFixed(1)}`);
say(Math.max(...H.flatMap(h=>P.map(q=>d(h.p,q.p))))<=30,'healers reach everybody within 30 yd');
// sweep: x = yards from the middle, minus = toward the wall where he appears
const gap=(x,v,re)=>Math.min(...ROWS.slice(1).map(([r,t])=>Math.abs(Math.min(SAFE,x+Math.max(0,t-re)*v)-r)-BLAST));
for(const [who,x] of [['boss spot',0],['range on the wrong side',-14],['tank who took the orb, wrong side',-OUT.range[0]]]){const m=gap(x,V,RE);say(m>=3,`sweep, ${who}: ${m.toFixed(1)} yd from the closest blast`);
 let off=0;while(gap(x-off,V,RE)>0&&off<40)off+=.5;console.log(`     gets hit when the boss is ${off} yd or more off the middle toward that wall`)}
say(SAFE-ROWS[3][0]-BLAST>=3&&56-SAFE>=3,`far wall spot: ${SAFE-ROWS[3][0]-BLAST} yd behind the last blast, ${56-SAFE} yd to the wall`);
console.log(bad?bad+' problems':'all fine');
