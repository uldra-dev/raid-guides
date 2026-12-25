// node tools/umbrinoth_check.mjs : does the layout keep its slack? Ends with "all fine" or a list of problems.
import {ROOM,PL,STOPS,INF,DOORS,place} from './umbrinoth_layout.mjs';
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),bad=[],say=(n,v,min)=>{console.log(n.padEnd(62),v.toFixed(1),'(needs '+min+')');if(v<min)bad.push(n)};
const A=35*Math.PI/180;
say('Slash cone: smallest distance to the edge',Math.min(...PL.map(p=>p[3]*Math.sin(A)-Math.abs(p[2])*Math.cos(A))),3);
say('Doom: tank closer to the boss than everybody else by',Math.min(...PL.slice(1).map(p=>Math.hypot(p[2],p[3])))-7,3);
say('Doom burst (3 yd): nearest person to the tank, spare',Math.min(...PL.slice(1).map(p=>d([p[2],p[3]],[0,7])))-3,3);
const R=PL.filter(p=>p[0]=='R');say('Range apart',Math.min(d(R[0].slice(2),R[1].slice(2)),d(R[1].slice(2),R[2].slice(2))),5);
say('Farthest person from the boss',30-Math.max(...PL.map(p=>Math.hypot(p[2],p[3]))),3);
for(const s of STOPS){const P=PL.map(p=>place(s,p)),I=INF[s.n];
 say(`stop ${s.n}: raid to the walls`,Math.min(...P.flatMap(p=>[p[0]-ROOM.x0,ROOM.x1-p[0],p[1]-ROOM.y0,ROOM.y1-p[1]])),6);
 say(`stop ${s.n}: boss to the walls`,Math.min(s.x-ROOM.x0,ROOM.x1-s.x,s.y-ROOM.y0,ROOM.y1-s.y),12);
 const all=s.n==1?INF[1]:[...INF[1],...INF[2]];
 say(`stop ${s.n}: Hellfire (10 yd) to the nearest person, spare`,Math.min(...all.flatMap(i=>P.map(p=>d(i,p))))-10,5);
 say(`stop ${s.n}: Hellfire to the boss, spare`,Math.min(...all.map(i=>d(i,[s.x,s.y])))-10,5);
 const H=PL.map((p,j)=>[p[0],P[j]]).filter(x=>x[0]=='H').map(x=>x[1]);
 I.forEach((i,j)=>{const old=s.n==1?I.slice(0,j):[...INF[1],...I.slice(0,j)],mx=Math.max(...P.map(p=>d(p,i))),h=Math.min(...H.map(q=>d(q,i)));
  // straight path of each person to the spot: does it cross an older Infernal?
  const cut=P.filter(p=>old.some(o=>{const L=d(p,i),k=Math.max(0,Math.min(1,((o[0]-p[0])*(i[0]-p[0])+(o[1]-p[1])*(i[1]-p[1]))/L/L));return d(o,[p[0]+k*(i[0]-p[0]),p[1]+k*(i[1]-p[1])])<10})).length,gap=old.length?Math.min(...old.map(o=>d(o,i))):99,w=Math.min(i[0]-ROOM.x0,ROOM.x1-i[0],i[1]-ROOM.y0,ROOM.y1-i[1]);
  console.log(`  Infernal ${s.n}.${j+1}: farthest run ${mx.toFixed(0)} yd = ${(mx/7+2).toFixed(1)} s with 2 s reaction, nearest healer ${h.toFixed(0)}, next Infernal ${gap.toFixed(0)}, wall ${w.toFixed(0)}, straight path through fire for ${cut}`);
  if(mx/7+2>10)bad.push(`Infernal ${s.n}.${j+1} too far`);if(gap<13)bad.push(`Infernal ${s.n}.${j+1} too close to another`);if(cut)bad.push(`Infernal ${s.n}.${j+1} path through fire`);if(h>30)bad.push(`Infernal ${s.n}.${j+1} out of dispel range`);if(w<3)bad.push(`Infernal ${s.n}.${j+1} in the wall`)});
}
say('walk from stop 1 to stop 2, seconds left of 20 between Slashes',20-d([STOPS[0].x,STOPS[0].y],[STOPS[1].x,STOPS[1].y])/7,3);
for(const k in DOORS)console.log('door',k,'to stop 1/2:',STOPS.map(s=>d([s.x,s.y],DOORS[k]).toFixed(0)).join(' / '));
console.log(bad.length?'PROBLEMS: '+bad.join('; '):'all fine');
