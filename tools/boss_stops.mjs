// Finds 3 boss stops that keep the raid off old ground patches. Chillhowl numbers. Usage: node tools/boss_stops.mjs
import {score,place,slots} from './formation.mjs';
const Y=0.4269,PULL=[396,240],PATCH=20,D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*Y,f=v=>+v.toFixed(1);
const MIN=4; // yards kept from the edge, rocks and old patches
const patchGap=(B,a,p)=>{let m=D(B,p)-7.6-PATCH;for(const[r,o]of slots)for(let d=r;d<=36;d+=3)m=Math.min(m,D(place(B,a,d,o),p)-PATCH+(d>r?3:0))/* running: 1 yd clear is enough */;return m};
const turn=(a,b)=>Math.abs(((a-b+540)%360)-180);
const c=[];for(let x=210;x<=600;x+=9)for(let y=145;y<=480;y+=9)for(let a=0;a<360;a+=15){const s=score([x,y],a);if(s&&s.m>=MIN)c.push({B:[x,y],a,m:s.m})}
const S1=c.filter(s=>D(s.B,PULL)<=18);
console.log('placements',c.length,'near pull',S1.length);
const next=(from,old)=>c.filter(s=>{const d=D(s.B,from.B);return d>=30&&d<=50}).map(s=>({...s,d:D(s.B,from.B),t:turn(s.a,from.a),g:Math.min(s.m,...old.map(p=>patchGap(s.B,s.a,p.B)))})).filter(s=>s.g>=MIN);
const best=[];for(const s1 of S1)for(const s2 of next(s1,[s1])){let b=null;for(const s3 of next(s2,[s1,s2])){const v=-s3.d*.3-s3.t*.05+Math.min(s3.g,8);if(!b||v>b.v)b={...s3,v}}if(b)best.push({s1,s2,s3:b,v:b.v-s2.d*.3-s2.t*.05-D(s1.B,PULL)*.3+Math.min(s2.g,8)+Math.min(s1.m,8)})}
best.sort((a,b)=>b.v-a.v);console.log('chains',best.length);
for(const b of best.slice(0,5))console.log([b.s1,b.s2,b.s3].map(s=>`${s.B} axis ${s.a} gap ${f(s.g??s.m)}${s.d?' drag '+f(s.d):' from pull '+f(D(s.B,PULL))}`).join(' | '));
