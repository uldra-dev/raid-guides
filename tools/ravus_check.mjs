// Checks the Ravus and Darlissa layout. Usage: node tools/ravus_check.mjs
// Charm: one of the 3 farthest non-tanks, safe from 40 yd (log). Nova 30 yd, burst 10, pool 10 (log), Love Crazed 15 (guides).
// Tested: the start, every combination of bosses moved once, each boss moved twice, and every pool spot for every person.
import {RAV,DAR,STEP,PL,POOLS,GROUP,WALL,moved,d} from './ravus_layout.mjs';
let bad=0;const worst={};
const ok=(t,v,min,max=1e9,who='')=>{const b=v<min||v>max;if(b){bad++;console.log(`BAD  ${t} ${who}: ${v.toFixed(1)}`)}const w=worst[t];if(!w||(max<1e8?v>w[0]:v<w[0]))worst[t]=[v,who]};
const edge=p=>Math.min(p[0]-WALL.x[0],WALL.x[1]-p[0],p[1]-WALL.y[0],WALL.y[1]-p[1]);
const seg=(a,b,c)=>{let n=0;for(let i=0;i<=200;i++){const p=[a[0]+(b[0]-a[0])*i/200,a[1]+(b[1]-a[1])*i/200];if(d(p,c)<10)n++}return n/201*d(a,b)}; // yards walked inside a pool
for(const[r,k]of[[0,0],[1,0],[0,1],[1,1],[2,0],[0,2]]){const{P,R,D}=moved(r,k),tag=`(Ravus moved ${r}, Darlissa ${k})`,o=t=>P.filter(q=>q.t==t);
 ok('bosses apart',d(R,D),43,1e9,tag);
 for(const[b,n,g]of[[R,'Ravus','R'],[D,'Darlissa','M']]){const s=P.filter(q=>q.t!='T').sort((a,c)=>d(c.p,b)-d(a.p,b));
  if(s.slice(0,3).some(q=>q.t!=g)){bad++;console.log('BAD  wrong people farthest from',n,tag)}
  ok(`charmed by ${n}: yards to walk`,d(s[2].p,b),43,1e9,tag);ok('next person is closer by',d(s[2].p,b)-d(s[3].p,b),3,1e9,n+tag)}
 for(const q of P.filter(q=>q.t!='H'))ok('to the closest healer',Math.min(...o('H').map(h=>d(h.p,q.p))),0,37,q.n+tag);
 for(const q of o('R')){ok('range to Darlissa',d(q.p,D),0,k>1?30:27,q.n+tag);ok('range to the nearest person',Math.min(...P.filter(x=>x!=q).map(x=>d(x.p,q.p))),12.5,1e9,q.n+tag)}
 for(const q of P)ok('standing spot to the floor edge',edge(q.p),2.9,1e9,q.n+tag);
 // old tank pools: where the tank stood at the burst
 const tp=[];for(let i=0;i<r;i++)tp.push(moved(i,0).P[0].p);for(let i=0;i<k;i++)tp.push(moved(0,i).P[1].p);
 for(const q of P){for(const t of tp)ok('standing spot to a tank pool',d(q.p,t)-10,3,1e9,q.n+tag);for(const g in POOLS)for(const s of POOLS[g])ok('standing spot to a wall pool',d(q.p,s)-10,3,1e9,`${q.n} ${s} ${tag}`)}
 console.log(`     ${tag} healer to tanks: ${o('H').map(h=>o('T').map(t=>d(h.p,t.p).toFixed(0)).join('/')).join('  ')}, healer to nearest boss ${Math.min(...o('H').flatMap(h=>[d(h.p,R),d(h.p,D)])).toFixed(1)} (Nova 30)`)}
for(const g in POOLS)for(const s of POOLS[g]){ok('pool edge to the charm lane',Math.abs(s[0]-RAV[0])-10,8,1e9,g+' '+s);ok('pool on the floor',edge(s),0,1e9,g+' '+s);if(g=='range'||g=='far')ok('marked range, yards to Ravus',d(s,RAV),40,1e9,g+' '+s);if(g=='melee')ok('marked melee, yards to Darlissa',d(s,DAR),43,1e9,g+' '+s)}
// every person, at the start positions, to every pool of the group; how far they walk through older pools of the group
const P=moved(0,0).P;for(const i in GROUP){const L=POOLS[GROUP[i]],q=P[i];L.forEach((s,j)=>{const run=d(q.p,s),old=L.slice(0,j).reduce((a,o)=>a+seg(q.p,s,o),0);console.log(`     ${q.n} -> ${GROUP[i]} pool ${j+1}: ${run.toFixed(0)} yd, ${old.toFixed(0)} yd of it through old pools`);if(!j)ok('run to the first pool',run,0,27,q.n)})}
console.log('worst cases:');for(const t in worst)console.log(`  ${t}: ${worst[t][0].toFixed(1)} ${worst[t][1]}`);
console.log(bad?bad+' problems':'all fine');
