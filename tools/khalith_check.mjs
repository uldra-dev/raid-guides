// Checks the Khalith layout: runner circle vs Khalith's speed, reach, spacing. Usage: node tools/khalith_check.mjs
// Log inputs: Khalith 5.2 yd/s unslowed, 2.7 with a 50% slow, 1.6 with 70%. Runner 6.2 yd/s (what players really do, 7 = full speed). She webs at 8 yd.
const pol=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// degrees: 0 = front (tank)
const P={Tank:pol(9,0),Tank2:pol(9,-90),MeleeL:pol(9,150),MeleeM:pol(9,180),MeleeR:pol(9,-150),RL:pol(25,155),RM:pol(25,180),RR:pol(25,205),HL:pol(22,110),HR:pol(22,250)};
const step=(a,b,s)=>{const l=d(a,b);return l<=s?b.slice():[a[0]+(b[0]-a[0])/l*s,a[1]+(b[1]-a[1])/l*s]};
// Khalith starts 7 yd from Arrax at angle ka. Runner waits `late` s, then runs in the better direction.
const run=(start,ka,v,R,late,rs=6.2)=>{let best=null;for(const dir of[1,-1]){let r=start.slice(),k=pol(7,ka),min=99,ok=0,ks=[];for(let t=0;t<20;t+=.05){if(t>=late){const a=Math.atan2(r[1],r[0])+dir*.35,own=Math.hypot(...r),g=d(r,k);if(own>=12&&g>14)ok=1;
 // guide rule: first away from her, keep your distance to Arrax, move to the circle only when she is 14 yd behind
 const q=ok?R:Math.min(27,Math.max(own+2,R));r=step(r,[q*Math.cos(a),q*Math.sin(a)],rs*.05)}k=step(k,r,v*.05);min=Math.min(min,d(r,k));if(t>6)ks.push(Math.hypot(...k))}ks.sort((x,y)=>x-y);if(!best||min>best.min)best={min,kx:ks[ks.length>>1]}}return best};
for(const R of[15,20,25])console.log('circle',R,[1.6,2.7,5.2].map(v=>{const o=[];for(const s of['RL','RM','RR','HL','HR'])for(let ka=0;ka<360;ka+=30)o.push(run(P[s],ka,v,R,1.5));return`speed ${v}: closest she gets ${Math.min(...o.map(x=>x.min)).toFixed(1)}, she sits ${(o.reduce((s,x)=>s+x.kx,0)/o.length).toFixed(1)} yd from Arrax`}).join(' | '));
for(const v of[2.7,5.2]){let bad=0,n=0;for(const s of['Tank','Tank2','MeleeL','MeleeM','MeleeR'])for(let ka=0;ka<360;ka+=30){n++;if(run(P[s],ka,v,20,1.5).min<=8)bad++}console.log('melee/tank picked, speed',v,':',bad,'of',n,'starts end inside 8 yd (she is already next to them)')}
const k=Object.keys(P);for(const h of['HL','HR'])console.log(h,k.filter(x=>x!=h).map(x=>x+' '+d(P[h],P[x]).toFixed(0)).join(', '));
console.log('range apart',d(P.RL,P.RM).toFixed(1),'| range to Arrax 25, to Khalith on the far side at most',25+7);
