// Checks the Amethrax layout at every stop. Usage: node tools/amethrax_check.mjs
// Crystal circle: 25 yd around where he stood, burns from 4.1 s after the 3 s cast (log). Cone: at most 34 degrees to each side (log).
import {STOPS,PL,PILLARS,d,place,toEdge} from './amethrax_layout.mjs';
const R=25,V=6;let bad=0;
STOPS.forEach((s,i)=>{const P=PL.map(([t,n,r,a])=>({t,n,r,a,p:place(s,r,a)}));
 let old=[99],pil=[99],near=[99],edge=[99],reach=0,exit=[0];
 for(const x of P){for(const z of STOPS.slice(0,i)){const m=d(x.p,z)-R;if(m<old[0])old=[m,x.n+' '+x.a]}
  for(const q of PILLARS){const m=d(x.p,q)-q[2];if(m<pil[0])pil=[m,x.n+' '+x.a]}
  {const m=toEdge(x.p);if(m<edge[0])edge=[m,x.n+' '+x.a]}
  for(const y of P)if(y!==x&&x.t=='R'){const m=d(x.p,y.p);if(m<near[0])near=[m,x.n+'-'+y.n]}
  if(x.t=='H')for(const y of P)reach=Math.max(reach,d(x.p,y.p));
  // walk from this spot to the same spot at the next stop: seconds until out of the new circle
  if(STOPS[i+1]){const g=place(STOPS[i+1],x.r,x.a),l=d(x.p,g);let k=0;for(;k<=l;k+=.1){const p=[x.p[0]+(g[0]-x.p[0])*k/l,x.p[1]+(g[1]-x.p[1])*k/l];if(d(p,s)>R)break}const t=k/V;if(t>exit[0])exit=[t,x.n+' '+x.a]
   for(const z of STOPS.slice(0,i+1)){if(d(g,z)<R+3){bad++;console.log('  too close at next stop',x.n,x.a,(d(g,z)-R).toFixed(1))}}}}
 if(toEdge(s)<6||edge[0]<3||old[0]<3||pil[0]<5||near[0]<8||reach>37)bad++;
 console.log(`stop ${i+1}: step ${i?d(s,STOPS[i-1]).toFixed(0):'-'} | to old crystals ${old[0].toFixed(1)} (${old[1]||'-'}) | floor edge ${edge[0].toFixed(1)} (${edge[1]}), boss ${toEdge(s).toFixed(0)} | pillar ${pil[0].toFixed(1)} (${pil[1]}) | range to nearest ${near[0].toFixed(1)} | healer farthest ${reach.toFixed(0)} | out of circle ${exit[0].toFixed(1)} s (${exit[1]||'-'}), have 7.1`)});
for(const[t,n,r,a]of PL)if(n!='Tank'){const side=a<=90+34?r*Math.sin((Math.min(a-34,90))*Math.PI/180):r;if(side<3){bad++;console.log('cone slack',n,a,side.toFixed(1))}else if(a<130)console.log('cone slack',n,a,side.toFixed(1))}
console.log(bad?bad+' problems':'all fine');
