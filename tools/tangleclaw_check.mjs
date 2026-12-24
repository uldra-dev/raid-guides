// Checks the Tangleclaw formation: spacing, reach, room, fire damage. Usage: node tools/tangleclaw_check.mjs
const pol=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// degrees: 0 = front (tank), + = his left
const P={Tank:pol(5,0),Tank2:pol(5,-90),Melee:pol(5,130),HL:pol(22,98),RL:pol(22,139),RM:pol(22,180),RR:pol(22,221),HR:pol(22,262)};
const Tm={Fire:pol(8,45),Wind:pol(8,135),Water:pol(8,-135),Earth:pol(8,-45)};
const k=Object.keys(P),far=['HL','RL','RM','RR','HR'];const m=[];far.forEach(a=>k.forEach(b=>{if(a!=b&&!(far.includes(b)&&b<a))m.push([d(P[a],P[b]),a,b])}));m.sort((a,b)=>a[0]-b[0]);
console.log('closest to a range/healer:',m.slice(0,6).map(x=>`${x[1]}-${x[2]} ${x[0].toFixed(1)}`).join(', '));
for(const a of ['RL','RM','RR','Melee','Tank2'])console.log(a,'to totems',Object.entries(Tm).map(([n,p])=>n+' '+d(P[a],p).toFixed(0)).join(', '));
for(const h of ['HL','HR'])console.log(h,k.filter(x=>x!=h).map(x=>x+' '+d(P[h],P[x]).toFixed(0)).join(', '));
// room: players' floor centre 20.5/409 on the log map, usable radius 30. Best boss shift from centre toward the tank
for(const s of [0,3,5,8])console.log('boss',s,'yd toward tank: edge gap',Math.min(...Object.values(P).map(p=>30-Math.hypot(p[0]+s,p[1]))).toFixed(1));
// fire novas on every player by time the totem lives: first after 6.6 s, then every 3 s, 510 +~104 each
for(const t of [7,10,13,16,20,25,30]){let s=0,n=0;for(let x=6.6;x<=t;x+=3){s+=510+104*n;n++}console.log('Fire alive',t,'s:',n,'novas',s,'damage each')}
