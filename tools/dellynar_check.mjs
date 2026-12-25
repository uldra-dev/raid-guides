// Checks the Del'lynar layout. Usage: node tools/dellynar_check.mjs
// Orb line: people within 2 yd get hit (log: 450 of 458 soaks), 3 soakers + tank needed. Sweep: blast radius 10 yd.
import {PL,OUT,ROWS,BLAST,SAFE,ROOM,d} from './dellynar_layout.mjs';
let bad=0;const say=(ok,t)=>{if(!ok)bad++;console.log((ok?'ok   ':'BAD  ')+t)};
const P=PL.map(([t,n,x,y])=>({t,n,p:[x,y]}));
for(const [g,o] of Object.entries(OUT)){const s=Math.sign(o[0]),team=P.filter(q=>q.t!='T'&&Math.sign(q.p[0])==s);
 const step=Math.max(...team.map(q=>Math.abs(q.p[1])));
 say(team.length==4,`${g} side: ${team.length} soakers, 3 needed`);
 say(team.every(q=>Math.abs(q.p[0])+2<Math.abs(o[0])),`${g} side: tank ends ${Math.min(...team.map(q=>Math.abs(o[0])-Math.abs(q.p[0])))} yd behind the last soaker`);
 const run=d([4,0],o);say(1+run/6<5,`${g} side: tank runs ${run} yd, done after ${(1+run/6).toFixed(1)} s (1 s reaction, 6 yd/s), orb arrives after about 5 s`);
 console.log(`     ${g} side: longest step onto the line ${step} yd`);
 for(const h of P.filter(q=>q.t=='H'))say(d(h.p,o)<=30,`${g} side: healer to the tank outside ${d(h.p,o).toFixed(0)} yd`)}
const R=P.filter(q=>q.t=='R');say(Math.min(...R.flatMap(a=>R.filter(b=>b!=a).map(b=>d(a.p,b.p))))>=5,'range 5 yd apart between orbs');
say(Math.min(...R.map(r=>Math.hypot(...r.p)))-10.5>=3,`range to minimum range (10.5): slack ${(Math.min(...R.map(r=>Math.hypot(...r.p)))-10.5).toFixed(1)}`);
say(Math.max(...P.filter(q=>q.t=='H').flatMap(h=>P.map(q=>d(h.p,q.p))))<=30,'healers reach everybody within 30 yd');
// sweep: start x yards from the middle toward his wall, run to the far wall
for(const v of [7,6])for(const [who,x] of [['boss spot',0],['3 yd wrong',-3],['range 14 yd',-14],['orb tank 20 yd',-20],['orb tank, boss 10 yd off the middle',-30]]){
 let m=99;for(const [r,t] of ROWS.slice(1)){const a=Math.min(SAFE,x+Math.max(0,t-2)*v);m=Math.min(m,Math.abs(a-r)-BLAST)}
 const note=`sweep, ${who}, ${v} yd/s, 2 s reaction: closest blast edge ${m.toFixed(1)} yd`;if(v==7&&x>=-14)say(m>=3,note);else console.log('     '+note)}
say(SAFE-ROWS[3][0]-BLAST>=3&&56-SAFE>=3,`far wall spot: ${SAFE-ROWS[3][0]-BLAST} yd behind the last blast, ${56-SAFE} yd to the wall`);
console.log(bad?bad+' problems':'all fine');
