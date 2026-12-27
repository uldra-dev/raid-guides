// Usage: node tools/draw_sorrow.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.png = browser view of the Warcraft Logs map 3052003 (bounds x -654.17..-535.42, y 970.83..1050 yd), 456x304 px, 3.84 px per yard. Boss at -579, 1004.
import fs from 'fs';
import {P as L0, SPOT2} from './sorrow_check.mjs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/5_Well of Sorrow/log_map.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'},rad=d=>d*Math.PI/180;
// left picture: the raid at the bottom looks up at the boss. Right picture: like the game map (raid on the left)
const up=(B,k)=>([r,a])=>[B[0]-r*k*Math.sin(rad(a)),B[1]-r*k*Math.cos(rad(a))];
const map=(B,k)=>([r,a])=>[B[0]+r*k*Math.cos(rad(a)),B[1]-r*k*Math.sin(rad(a))];
// a puddle reaches 5 yd (log). Picture: first set is dead, the second tank already walked to his other spot
const PU=[[13,148],[13,209]]; // first Tear, then the other two: stacked pools all go to 1 person (op 2026-12-27)
const scene=(at,B,k,big)=>{
  let s=`<circle cx="${B[0]}" cy="${B[1]}" r="${8.5*k}" fill="#0e7490" stroke="#67e8f9" stroke-width="3"/>`;
  for(const p of PU)s+=`<circle cx="${at(p)[0]}" cy="${at(p)[1]}" r="${5*k}" fill="#22c55e" opacity=".32" stroke="#4ade80" stroke-width="2"/>`;
  const S=at(L0.Tank2);
  s+=`<circle cx="${S[0]}" cy="${S[1]}" r="${big?17:10}" fill="#15171c" stroke="#4a90ff" stroke-width="3" stroke-dasharray="5 4"/>`;
  if(big){
    const c=at(L0.RangeR);
    s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${8*k}" fill="#facc1518" stroke="#facc15" stroke-width="2" stroke-dasharray="7 6"/><text x="${c[0]+8*k*.72+6}" y="${c[1]+8*k*.72+10}" class="s" style="fill:#facc15">stacks hit 8 yd</text>`;
    s+=`<text x="${B[0]}" y="${B[1]-4}" text-anchor="middle" class="n">WELL OF</text><text x="${B[0]}" y="${B[1]+20}" text-anchor="middle" class="n">SORROW</text>`;
  }
  for(const[n,p]of Object.entries({...L0,Tank2:SPOT2})){const q=at(p);s+=`<circle cx="${q[0]}" cy="${q[1]}" r="${big?17:10}" fill="${col[n[0]]}" stroke="#111" stroke-width="3"/>`}
  return s;
};
const lab=(p,t,dx,dy,an='middle',st='')=>`<text x="${p[0]+dx}" y="${p[1]+dy}" text-anchor="${an}" class="n" style="${st}">${t}</text>`;
const B=[430,225],k=15.5,A=up(B,k);
let L=`<defs><marker id="a" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#4a90ff"/></marker></defs>`+scene(A,B,k,true);
L+=lab(A(L0.Tank),'Boss tank',-26,7,'end')+lab(A(L0.Melee1),'Melee',-24,4,'end')+lab(A(L0.Melee2),'Melee',24,4,'start')+lab(A(L0.Melee3),'Melee',26,7,'start');
L+=lab(A(L0.HealerL),'Healer',0,42)+lab(A(L0.HealerR),'Healer',26,0,'start')+lab(A(L0.RangeL),'Range',0,42)+lab(A(L0.RangeM),'Range',0,42)+lab(A(L0.RangeR),'Range',0,42);
L+=lab(A(SPOT2),'Tank 2',24,20,'start')+lab(A(PU[0]),'1st Tear',-84,6,'end','fill:#4ade80')+lab(A(PU[1]),'2nd + 3rd Tear',-20,104,'middle','fill:#4ade80');
{const a=A([12,158]),b=A([12,195]);L+=`<path d="M${a} A${12*k},${12*k} 0 0 0 ${b}" fill="none" stroke="#4a90ff" stroke-width="4" marker-end="url(#a)"/>`}
const z=10.2,W=860,H=600,f=z/3.84,B2=[(654.17-579)*z-150,(1050-1004)*z-160],ox=-150,oy=-160;
const R=`<image href="${img}" x="${ox}" y="${oy}" width="${456*f}" height="${304*f}"/><rect width="${W}" height="${H}" fill="#0003"/>`+scene(map(B2,z),B2,z,false)+lab(B2,'Well',0,7)+lab(map(B2,z)(L0.RangeM),'raid side',-24,7,'end');
const ph=[['0:14','then every 30 sec: 3 people<br>get stacks. Wash at 20-28','#713f12'],['0:31','then every 40 sec: 3 Tears.<br>Kill them = 3 puddles','#14532d'],['around 0:25','then every 28 sec: Flood.<br>Everybody full before it','#1e3a5f'],['around 0:17','then every 18 sec: Press.<br>3,300 on the boss tank','#4c1d95']];
const bar=ph.map(([a,b,c])=>`<div class="p" style="background:${c}"><b>${a}</b><br>${b}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}.t{display:flex;gap:10px;margin-top:12px}.p{flex:1;padding:10px 4px;border-radius:10px;font-size:16.5px;text-align:center}.p b{font-size:22px}</style><div class=w><div class=c><h2>Where you stand</h2><p>Everybody 12 yards apart. First Tear dead: Tank 2 walks 10 yards. Then kill the other two.</p><svg width=860 height=790>${L}</svg></div><div class=c><h2>The room and the timers</h2><p>The raid stays on the open side. Only melee go all around the pool.</p><svg width=${W} height=${H}>${R}</svg><div class=t>${bar}</div></div></div>`);
