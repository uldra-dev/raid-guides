// Usage: node tools/draw_ravus.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.png = Warcraft Logs map 3052007 (bounds x 42.71..186.46, y 527.08..622.92 yd), 552x368 px, 3.84 px per yard. The door is on the right.
import fs from 'fs';
import {RAV,DAR,STEP,PL,POOLS} from './ravus_layout.mjs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/7_Ravus and Darlissa/log_map.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'};
const W=860,H=660,z=8.1,X0=61,Y1=615.5;
const defs=`<defs>${[['y','#facc15'],['p','#f472b6'],['g','#a3e635']].map(([i,c])=>`<marker id="${i}" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5z" fill="${c}"/></marker>`).join('')}</defs>`;
const V=([x,y])=>[(x-X0)*z,(Y1-y)*z],f=z/3.84;
const bg=o=>`<image href="${img}" x="${(42.71-X0)*z}" y="${(Y1-622.92)*z}" width="${552*f}" height="${368*f}"/><rect width="${W}" height="${H}" fill="#000" opacity="${o}"/>`;
const c=(p,r,fill,s='#111',w=3,x='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const t=(x,y,s,k='n',a='middle',fill='#fff')=>`<text x="${x}" y="${y}" class="${k}" text-anchor="${a}" style="fill:${fill}">${s}</text>`;
const ar=(a,b,m,k,w=5,dash='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${k}" stroke-width="${w}" marker-end="url(#${m})" ${dash&&`stroke-dasharray="${dash}"`}/>`;
const boss=(p,n,r)=>c(p,r,'#7f1d1d','#fff',3)+t(p[0],p[1]+5,n,'b');
const people=r=>PL.map(([k,,x,y])=>c(V([x,y]),k=='M'?r*.8:r,col[k])).join('');
const lab=(p,s,dx,dy,a='start',k='n',fill)=>{const q=V(p);return t(q[0]+dx,q[1]+dy,s,k,a,fill)};
// left: where everybody stands
let L=defs+bg(.5)+[RAV,DAR].map(b=>c(V(b),30*z,'none','#a78bfa',2,'stroke-dasharray="8 8" opacity=".75"')).join('');
L+=boss(V(DAR),'DARLISSA',36)+boss(V(RAV),'RAVUS',36)+people(17);
L+=lab([114,609],'Tank 2',26,0)+lab([114,541],'Tank',26,10)+lab([119,550],'Melee',22,2);
L+=lab([100,592],'Range',-24,7,'end')+lab([128,592],'Range',24,7)+lab([114,590],'Range',22,18)+lab([102,575],'Healer',-24,7,'end')+lab([126,575],'Healer',0,-26,'middle');
const a=V([140,604]),b=V([140,546]);
L+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#facc15" stroke-width="3" stroke-dasharray="4 7"/>`+[a,b].map(p=>`<line x1="${p[0]-14}" y1="${p[1]}" x2="${p[0]+14}" y2="${p[1]}" stroke="#facc15" stroke-width="4"/>`).join('')+lab([141.5,559],'60 yards apart',0,0,'start','s','#facc15')+lab([141.5,559],'the whole fight',0,22,'start','s','#facc15');
L+=lab([78,566],'purple ring:',0,0,'middle','s','#c4b5fd')+lab([78,566],'Nova, 30 yards',0,23,'middle','s','#c4b5fd')+t(W-14,V([0,575])[1]+7,'DOOR','n','end')+t(14,V([0,575])[1]+7,'FAR WALL','n','start');
// right: marks and charms
let R=defs+bg(.5)+Object.values(POOLS).flat().map(p=>c(V(p),10*z,'#be185d44','#f472b6',2,'stroke-dasharray="6 6"')).join('');
R+=boss(V(DAR),'D',26)+boss(V(RAV),'R',26)+people(12);
for(const[p,q]of[[[98,590.3],[87,581]],[[99.5,575],[86,575]],[[121.5,549.7],[130,548]],[[116,554],[128,561]],[[117,589.3],[134,584.5]],[[130.5,592.8],[137,595]],[[128.5,575.1],[143,576]]])R+=ar(V(p),V(q),'p','#f472b6');
for(const q of[RAV,DAR])R+=ar(V([q[0]-4,q[1]]),V([q[0]-STEP+3.5,q[1]]),'g','#a3e635',5,'9 6')+c(V([q[0]-STEP,q[1]]),17,'none','#a3e635',3,'stroke-dasharray="5 5"');
R+=ar(V([110.5,586]),V([110.5,557]),'y','#facc15',4,'8 6')+ar(V([117.5,556]),V([117.5,585]),'y','#facc15',4,'8 6');
const q=V([114,571]);
R+=`<rect x="${q[0]-76}" y="${q[1]-19}" width="152" height="50" rx="8" fill="#15171c" opacity=".85"/>`+t(q[0],q[1]+1,'charmed people','s','middle','#facc15')+t(q[0],q[1]+22,'walk here: hit!','s','middle','#facc15');
for(const y of[DAR[1],RAV[1]])R+=t(V([94.5,0])[0],V([0,y])[1]-(y>580?4:4),'tank','s','end','#a3e635')+t(V([94.5,0])[0],V([0,y])[1]+17,'marked','s','end','#a3e635');
const pl=(x,y,a,b)=>t(V([x,0])[0],V([0,y])[1],a,'s','middle','#fbcfe8')+t(V([x,0])[0],V([0,y])[1]+21,b,'s','middle','#fbcfe8');
R+=pl(147,601,'range','pools')+pl(152.5,577,'healer','pools')+pl(143,555,'melee','pools')+pl(75,579,'far healer +','far range')+t(W-10,V([0,566])[1],'DOOR','n','end')+t(10,V([0,556])[1],'FAR WALL','n','start');
const ph=[['0:16, then every 30 sec','2 people marked.<br>Run away, drop the pool','#831843'],['0:25, then every 40 sec','2 people charmed.<br>Hit them until they are free','#713f12'],['0:20','then every 20 sec: Nova.<br>Heal everybody','#3b2a6b'],['0:13','then every 13 sec: Ravish.<br>Both tanks take a big hit','#1e3a5f']];
const bar=ph.map(([x,y,k])=>`<div class="p" style="background:${k}"><b>${x}</b><br>${y}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{font-family:Segoe UI,Arial;paint-order:stroke;stroke:#000b;stroke-width:4px}.n{font-size:21px;font-weight:600}.s{font-size:18px;font-weight:600}.b{font-size:14px;font-weight:700}h2{margin:12px 20px 4px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}svg{display:block}.t{display:flex;gap:12px;margin:12px 0 0}.p{flex:1;padding:9px 4px;border-radius:10px;font-size:18px;text-align:center}.p b{font-size:20px}</style><div class=w><div class=c><h2>Where you stand</h2><p>Melee at one boss, range at the other. Healers in the middle.</p><svg width=${W} height=${H}>${L}</svg></div><div class=c><h2>Marks and charms</h2><p>Pink = where marked people drop their pool. Green = the boss moves if his tank was marked.</p><svg width=${W} height=${H}>${R}</svg></div></div><div class=t>${bar}</div>`);
