// Checks the Khalith layout: start of a hunt, circle, reach, spacing. Usage: node tools/khalith_check.mjs
// Log inputs: her speed 1.6 yd/s (70% slow), 2.7 (50% slow), 5.2 (none). Players run 6.2 yd/s and react after 2 s (median; 3.5 s = slow quarter).
// She stuns at 8 yd (spell data). Slack 3 yd means: never closer than 11.
const pol=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// degrees: 0 = front (tank)
const P={Tank:pol(10,0),Tank2:pol(10,-90),Melee1:pol(10,160),Melee2:pol(10,-160),RL:pol(25,160),RM:pol(25,180),RR:pol(25,200),HL:pol(24,103),HR:pol(24,257)};
const STUN=8,RS=6.2,dt=.05;
// guide: 70% slow = circle at 20 yd, 15 yd away at the pick. 50% slow = 23 and 18.
const add=(a,v,s)=>{const l=Math.hypot(...v)||1;return[a[0]+v[0]/l*s,a[1]+v[1]/l*s]},sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
// guide rule: 1. stand still until you react 2. straight away from her until 15 (18) yd (not past 29 yd: webs) 3. circle at 20 (23) yd, in the direction that leads away from her
// c = [circle, tighter circle once she is c[2] yd behind]
const hunt=(start,k0,v,late,c)=>{let R=c?c[0]:v<2?20:23;const G=v<2?15:18;let r=start.slice(),k=k0.slice(),min=d(r,k),go=0,dir=1;const ks=[];for(let t=0;t<20;t+=dt){if(t>=late){const g=d(r,k),o=Math.hypot(...r);if(!go&&(g>=G||o>=29)){go=1;const cr=k[0]*r[1]-k[1]*r[0];dir=cr>=0?1:-1}if(go&&c&&c[1]&&R!=c[1]&&Math.abs(o-R)<1.5&&g>=c[2])R=c[1];if(!go)r=add(r,sub(r,k),RS*dt);else{const a=Math.atan2(r[1],r[0])+dir*.3,q=g>G-1?R:Math.max(R,o);r=add(r,sub(pol(q,a*180/Math.PI),r),RS*dt)}}
 k=add(k,sub(r,k),Math.min(v*dt,d(r,k)));min=Math.min(min,d(r,k));if(t>8)ks.push(Math.hypot(...k))}ks.sort((a,b)=>a-b);return{min,kx:ks[ks.length>>1]}};
const worst=(names,v,late,kxs,err=0,keep=0)=>{let m=[99],n=0,bad=0,s=0;for(const p of names)for(const kx of kxs)for(let a=0;a<360;a+=15)for(const e of err?[0,90,180,270]:[0]){const st=err?add(P[p],pol(1,e),err):P[p],k=pol(kx,a);if(keep&&d(st,k)<keep)continue;const h=hunt(st,k,v,late);n++;s+=h.kx;if(h.min<STUN+3)bad++;if(h.min<m[0])m=[h.min,p,kx,a]}return`closest ${m[0].toFixed(1)} (${m[1]}, she ${m[2]} yd from Arrax) | under 11 yd: ${bad}/${n} | she then sits ${(s/n).toFixed(1)} yd from Arrax`};
const far=['RL','RM','RR','HL','HR'],mid=['Tank','Tank2','Melee1','Melee2'];
// everybody keeps "keep" yd from her at the pick (guide: 15; 18 with a 50% slow)
for(const[v,kxs,keeps]of[[1.6,[4,7,10],[0,12,15]],[2.7,[4,8,12],[0,15,18]]])for(const keep of keeps)for(const late of[1,2]){console.log(`speed ${v}, ${keep||'any'} yd from her at the pick, reacts after ${late} s`);console.log('  range+healers:',worst(far,v,late,kxs,0,keep));console.log('  tanks+melee:  ',worst(mid,v,late,kxs,0,keep||8))}
const k=Object.keys(P);for(const h of['HL','HR'])console.log(h,k.filter(x=>x!=h).map(x=>x+' '+d(P[h],P[x]).toFixed(0)).join(', '));
for(const kx of[6,8])console.log('range to Khalith when she is',kx,'yd out on the far side:',d(P.RM,pol(kx,0)).toFixed(0),'yd (over 30: hit Arrax)');
console.log('range apart',d(P.RL,P.RM).toFixed(1),'| healer to range',d(P.HL,P.RL).toFixed(1));
// on the other side of Arrax from her: gap at the pick
for(const kx of[4,7,10])console.log('she is',kx,'yd from Arrax. You at 10 yd, straight across:',10+kx,'| a quarter circle away:',Math.hypot(10,kx).toFixed(1),'| 135 degrees:',Math.hypot(10+kx*.707,kx*.707).toFixed(1));

// Is a tighter circle possible? 70% slow, 15 yd at the pick, react after 1 or 2 s, all nine places
for(const c of[[20],[18],[15],[20,18,18],[20,16,18],[20,15,15],[20,12,18]]){let m=99,n=0,bad=0;const kx=[];for(const p in P)for(const r of[4,7,10])for(let a=0;a<360;a+=15)for(const late of[1,2]){const k=pol(r,a);if(d(P[p],k)<15)continue;const h=hunt(P[p],k,1.6,late,c);n++;if(h.min<STUN+3)bad++;m=Math.min(m,h.min);kx.push(h.kx)}kx.sort((a,b)=>a-b);console.log(`circle ${c[0]}${c[1]?`, then ${c[1]} once she is ${c[2]} behind`:''}: closest ${m.toFixed(1)}, slack ${(m-STUN).toFixed(1)} | under 11 yd: ${bad}/${n} | she sits ${kx[n>>1].toFixed(1)} yd from Arrax (median)`)}
// Warrior on the map: cleave spot 9.5 yd from Arrax at 168 deg, step-out ring 10 yd at -133, Khalith 8 yd at 114
console.log('warrior to Khalith: cleave spot',d(pol(9.5,168),pol(8,114)).toFixed(1),'| ring before the pick',d(pol(10,-133),pol(8,114)).toFixed(1),'| other melee',d(pol(10,-113),pol(8,114)).toFixed(1));
