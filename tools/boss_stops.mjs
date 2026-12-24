// Finds boss stops that keep the raid off old ground patches. Chillhowl numbers. Usage: node tools/boss_stops.mjs
import {score,place,slots} from './formation.mjs';
const Y=0.4269,D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*Y,f=v=>+v.toFixed(1);
const S1=[396,240];
console.log('S1 by axis', [0,30,45,60,75,90,105,120,135,150,180,210,240,270,300,330].map(a=>{const s=score(S1,a);return a+':'+(s?f(s.m):'x')}).join(' '));
// a patch check: every slot, run path and star must keep 23 yd from patch centres
const patchOK=(B,a,ps)=>{let m=99;for(const p of ps){m=Math.min(m,D(B,p)-7.6-20);for(const[r,o]of slots)for(let d=r;d<=36;d+=2)m=Math.min(m,D(place(B,a,d,o),p)-20)}return m};
const c=[];for(let x=210;x<=600;x+=9)for(let y=145;y<=480;y+=9)for(let a=0;a<360;a+=15){const s=score([x,y],a);if(s&&s.m>=4)c.push([[x,y],a,s.m])}
let best=[];
for(const a1 of [30,45,60,75,90,105,120,135,150]){const s1=score(S1,a1);if(!s1||s1.m<4)continue;
 const s2=c.filter(([B,a])=>D(B,S1)<=48).map(([B,a,m])=>[B,a,Math.min(m,patchOK(B,a,[S1]))]).filter(z=>z[2]>=3);
 for(const z2 of s2){let b3=null;for(const [B,a,m] of c){const d=D(B,z2[0]);if(d>50||d<30)continue;const mm=Math.min(m,patchOK(B,a,[S1,z2[0]]));if(mm<3)continue;const turn=Math.abs(((a-z2[1]+540)%360)-180);const v=mm-d*.15-turn*.03;if(!b3||v>b3.v)b3={B,a,mm,d,v}}
  if(!b3)continue;const d2=D(z2[0],S1),t=Math.abs(((z2[1]-a1+540)%360)-180);best.push({a1,m1:f(s1.m),S2:z2[0],a2:z2[1],m2:f(z2[2]),d12:f(d2),S3:b3.B,a3:b3.a,m3:f(b3.mm),d23:f(b3.d),v:Math.min(s1.m,z2[2],10)+b3.v-d2*.15-t*.03})}}
best.sort((a,b)=>b.v-a.v);console.log('chains',best.length);const seen=new Set();for(const b of best){const k=Math.round(b.S2[0]/50)+','+Math.round(b.S2[1]/50)+','+Math.round(b.S3[0]/50)+','+Math.round(b.S3[1]/50);if(seen.has(k))continue;seen.add(k);console.log(JSON.stringify(b));if(seen.size>7)break}
