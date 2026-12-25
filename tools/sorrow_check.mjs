// Checks the Well of Sorrow layout: spacing (stacks hit 8 yd), reach, room edge, walk to a puddle, damage by stacks. Usage: node tools/sorrow_check.mjs
// Yards from the boss middle. Degrees like the log map: 0 = east (behind the pool), 180 = west (raid side). Raid looks east, so 90 = the raid's left.
export const P={Tank:[12,90],Melee1:[12,30],Melee2:[12,325],Melee3:[12,265],Tank2:[12,150],HealerL:[26,135],HealerR:[26,225],RangeL:[30,158],RangeM:[30,180],RangeR:[30,202]};
export const SPOT2=[12,205]; // second tank's other spot, for the next set of tears
export const pol=([r,a])=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
if(process.argv[1].endsWith('sorrow_check.mjs')){
const k=Object.keys(P),X=Object.fromEntries(k.map(n=>[n,pol(P[n])])),m=[];
k.forEach((a,i)=>k.slice(i+1).forEach(b=>m.push([d(X[a],X[b]),a,b])));m.sort((a,b)=>a[0]-b[0]);
console.log('closest pairs (must be 11+):',m.slice(0,8).map(x=>`${x[1]}-${x[2]} ${x[0].toFixed(1)}`).join(', '));
for(const h of['HealerL','HealerR'])console.log(h,k.filter(x=>x!=h).map(x=>x+' '+d(X[h],X[x]).toFixed(0)).join(', '),'(max 40)');
const S2=pol(SPOT2);console.log('second tank, other spot: to Melee3',d(S2,X.Melee3).toFixed(1),'to Tank',d(S2,X.Tank).toFixed(1),'to the first spot',d(S2,X.Tank2).toFixed(1),'to healers',d(S2,X.HealerL).toFixed(0),d(S2,X.HealerR).toFixed(0));
// puddles: tears die at the second tank's feet, at the pool edge (log: 12.4 yd from the middle, median in top kills)
for(const n of k)console.log(n,'walks',d(X[n],X.Tank2).toFixed(0),'or',d(X[n],S2).toFixed(0),'yd to the puddles');
// room: rock line at the south-west, wall north and east, read from the log map (3.84 px per yard at 672,448)
const px=(x,y)=>[(x-672)/3.84-654.17+579,1050-(y-448)/3.84-1004];
const wall=[[822,692],[850,703],[905,725],[960,745],[1000,715],[1035,655],[1044,600],[1030,540],[1000,505],[960,492],[868,480],[800,480]].map(p=>px(...p));
const seg=(p,a,b)=>{const t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(d(a,b)**2)));return d(p,[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])};
for(const n of k){let g=99;for(let i=0;i<wall.length-1;i++)g=Math.min(g,seg(X[n],wall[i],wall[i+1]));console.log(n,'to the nearest wall',g.toFixed(0),'yd')}
// own damage: 28 per stack every 3 s, first tick at stack 1
for(const s of[10,15,20,25,30,35,40])console.log(s,'stacks =',3*(s-1),'s | one tick',28*s,'| per second',Math.round(28*s/3),'| total taken so far',28*s*(s+1)/2);
// puddles against people: 3 picks every 30.3 s from 0:14, 3 tears every 40.1 s from 0:31. Whoever has the most stacks goes first, at 20 or later
for(const ttk of[10,15,20,27])for(const waste of[0,1]){const T=[];for(let i=0;i<12;i++)for(let j=waste;j<3;j++)T.push(30.6+40.1*i+ttk);const ppl=Array.from({length:10},()=>({a:null})),st=(p,t)=>p.a==null?0:1+Math.floor((t-p.a)/3),log=[],top={};let nw=13.8;
for(let t=0;t<241;t+=.1){if(t>=nw){ppl.filter(p=>p.a==null).slice(0,3).forEach(p=>p.a=t);nw+=30.3}
for(const p of ppl.slice().sort((x,y)=>(x.a??1e9)-(y.a??1e9)))if(st(p,t)>=20&&T.length&&T[0]<=t){T.shift();log.push([Math.round(t),st(p,t)]);p.a=null}
const b=Math.ceil(t/60);top[b]=Math.max(top[b]||0,...ppl.map(p=>st(p,t)))}
console.log('tears dead after',ttk,'s,',waste,'puddle wasted per set: highest stacks per minute',Object.values(top).join(' / '),'| clears',log.map(x=>x.join('s:')).join(' '))}}
