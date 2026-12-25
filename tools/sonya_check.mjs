// Checks the Sonya Darkhallow layout. Usage: node tools/sonya_check.mjs (must end with "all fine")
// Fan of Knives 10 yd around the person she jumps to (always someone 10+ yd away from her), blast 10 yd, pools 8 yd (log). Slack wanted: 3 yd.
import {C,PL,POOL,BLAST,STEP,START,STATUES,at,place,walk,wall,d} from './sonya_layout.mjs';
let bad=0;const worst={};
const ok=(t,v,min,max=1e9,who='')=>{if(v<min||v>max){bad++;console.log(`BAD  ${t} ${who}: ${v.toFixed(1)}`)}const w=worst[t];if(!w||(max<1e8?v>w[0]:v<w[0]))worst[t]=[v,who]};
const deg=p=>Math.atan2(p[1]-C[1],p[0]-C[0])*180/Math.PI,edge=p=>wall(deg(p))-d(p,C);
// 1. the light formation at each of the 4 stops, with every pool that exists by then, for a short, planned and long run
// a longer run (18+) puts stop 3 on the corner where the outer ring ends: there the tank stops a few yards earlier
for(const step of [15,STEP,17]){const{stops,pools}=walk(step);
 stops.forEach((a,n)=>{const tag=`(stop ${n+1}, run ${step})`,B=at(a),P=PL.map(([t,nm,x,y],i)=>({t,n:nm+i,p:place(a,[x,y])})),old=pools.slice(0,n*3);
  for(const q of P){const min=q.t=='T'?1:2;ok('spot to the floor edge',edge(q.p),q.t=='R'||q.t=='H'?5:min,1e9,q.n+tag);
   for(const o of old)ok(`spot to a pool edge, run ${step}`,d(q.p,o)-POOL,3,1e9,q.n+tag);
   if(q.t=='R'||q.t=='H'){ok('Fan: distance to the nearest person',Math.min(...P.filter(x=>x!=q).map(x=>d(x.p,q.p))),13,1e9,q.n+tag);ok('range and healers to her, so she jumps to them',d(q.p,B),13,1e9,q.n+tag)}
   else ok('tanks and melee to her, so she never jumps to them',d(q.p,B),0,8,q.n+tag);
   if(q.t=='R')ok('range to her',d(q.p,B),0,27,q.n+tag);
   if(q.t!='H'){const H=P.filter(x=>x.t=='H'&&x!=q).map(h=>d(h.p,q.p));ok('closest healer reaches everybody',Math.min(...H),0,27,q.n+tag);if(q.t=='T')ok('both healers reach both tanks',Math.max(...H),0,27,q.n+tag)}}
  ok('she to the wall',edge(B),6,1e9,tag)});
 // 2. the walk: old pools of earlier darks near the next stops, and the full trail
 pools.forEach((p,i)=>pools.slice(0,i).forEach((o,j)=>{if(i-j>1)ok('pools of the trail, middle to middle',d(p,o),2*POOL,1e9,`pool ${j+1}-${i+1} run ${step}`)}));
 console.log(`     run ${step}: stops at ${stops.map(s=>Math.round(((s%360)+360)%360)).join(', ')} degrees, end to first pool ${d(at(stops[3]),pools[0]).toFixed(0)} yd`)}
// 3. the blast: 3 sec cast, 7 yd/s, she lands up to 3 yd off the group (log median 3-4), group 2 yd wide
for(const r of [0.5,1,1.5,2]){const run=(3-r)*7;console.log(`     start ${r} sec late: ${run.toFixed(1)} yd away when it lands (blast ${BLAST}), slack ${(run-BLAST).toFixed(1)}; ${STEP} yd done after ${(r+STEP/7).toFixed(1)} sec, next cast at 6`)}
// 4. statue beams, 1.5 yd to each side (log). The beam fires 3 sec after the mark: 1 sec reaction + 2 sec run = 14 yd.
// Can every marked person get to a spot in that time where the line from the statue misses everybody else by 3 yd?
const line=(s,q,p)=>{const L=d(s,q),u=[(q[0]-s[0])/L,(q[1]-s[1])/L],v=[p[0]-s[0],p[1]-s[1]],a=v[0]*u[0]+v[1]*u[1];return a<0?d(s,p):a>L?d(q,p):Math.abs(v[0]*u[1]-v[1]*u[0])};
walk().stops.forEach((a,n)=>{if(!n)return;const P=PL.map(([t,nm,x,y],i)=>({t,n:nm+i,p:place(a,[x,y])})),pools=walk().pools.slice(0,n*3);STATUES.forEach((s,k)=>{const cross=[];for(const q of P){const o=P.filter(x=>x!=q);if(Math.min(...o.map(x=>line(s,q.p,x.p)))<1.5)cross.push(q.n);
 let best=-1;for(let g=0;g<360;g+=5)for(const r of [6,10,14]){const z=[q.p[0]+r*Math.cos(g*Math.PI/180),q.p[1]+r*Math.sin(g*Math.PI/180)];if(edge(z)<1||pools.some(p=>d(p,z)<POOL))continue;best=Math.max(best,Math.min(...o.map(x=>line(s,z,x.p))))}
 ok('beam: best miss distance after a 3 sec start',best,3,1e9,`${q.n} stop ${n+1} ${k?'right':'left'} statue`)}
 console.log(`     stop ${n+1}, ${k?'right':'left'} statue (${d(s,at(a)).toFixed(0)} yd from her): line crosses somebody at the start for ${cross.join(', ')||'nobody'}`)})});
console.log('worst cases:');for(const t in worst)console.log(`  ${t}: ${worst[t][0].toFixed(1)} ${worst[t][1]}`);
console.log(bad?bad+' problems':'all fine');
