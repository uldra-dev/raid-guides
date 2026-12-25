// Usage: node tools/draw_umbrinoth.mjs out.html, then a headless Edge screenshot at 1740x920
// log_map.png = Warcraft Logs map 3052005 (bounds x 351.04..541.67, y 1270.83..1397.92 yd), 600x400 px, 3.147 px per yard. Entrance at the bottom.
import fs from 'fs';
import {PL,STOPS,INF,place} from './umbrinoth_layout.mjs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/9_Umbrinoth/log_map.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'};
const t=(x,y,s,k='n',a='middle',fill='#fff')=>`<text x="${x}" y="${y}" class="${k}" text-anchor="${a}" style="fill:${fill}">${s}</text>`;
const c=(p,r,fill,s='#111',w=3,x='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const defs=`<defs>${[['y','#facc15'],['p','#fb7185'],['g','#a3e635']].map(([i,k])=>`<marker id="${i}" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5z" fill="${k}"/></marker>`).join('')}</defs>`;
const ar=(a,b,m,k,w=5,dash='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${k}" stroke-width="${w}" marker-end="url(#${m})" ${dash&&`stroke-dasharray="${dash}"`}/>`;
const W=840,H=690;
// left: formation, u px per yard
const u=19,B=[330,80],F=([,,a,b])=>[B[0]+a*u,B[1]+b*u];
const L0=27*u,ax=L0*Math.sin(35*Math.PI/180),ay=L0*Math.cos(35*Math.PI/180);
let L=defs+`<path d="M${B} L${B[0]-ax},${B[1]+ay} A${L0},${L0} 0 0 0 ${B[0]+ax},${B[1]+ay} Z" fill="#dc262633" stroke="#f87171" stroke-width="2" stroke-dasharray="8 6"/>`;
L+=c(B,52,'#7f1d1d','#fff',3)+t(B[0],B[1]+6,'BOSS','b')+PL.map(p=>c(F(p),p[0]=='M'?19:21,col[p[0]])).join('');
const side=(y,a,b,k)=>t(632,y,a,'n','start',k)+t(632,y+23,b,'s','start','#cbd5e1');
L+=side(B[1]+7*u,'Tank','closest to him, gets Doom',col.T)+side(B[1]+12.5*u,'Melee','6 yards behind the tank',col.M)+side(B[1]+17.5*u,'Healers','11 yards behind the tank',col.H)+side(B[1]+22.7*u,'Range','16 yards behind the tank',col.R);
L+=t(20,60,'Red = Infernal Slash.','n','start','#fca5a5')+t(20,86,'All 10 stand in it.','n','start','#fca5a5');
// right: room, z px per yard
const z=5.9,X0=376,Y1=1396,V=([x,y])=>[(x-X0)*z,(Y1-y)*z],f=z/3.147;
let R=defs+`<image href="${img}" x="${(351.04-X0)*z}" y="${(Y1-1397.92)*z}" width="${600*f}" height="${400*f}"/><rect width="${W}" height="${H}" fill="#000" opacity=".5"/>`;
const inf=(p,s)=>c(V(p),10*z,'#ea580c30','#fb923c',2,'stroke-dasharray="6 6"')+t(V(p)[0],V(p)[1]+7,s,'n','middle','#fdba74');
R+=INF[1].map((p,i)=>inf(p,i+1)).join('')+INF[2].slice(0,4).map((p,i)=>inf(p,i+5)).join('')+t(V([413,0])[0],V([0,1362])[1],'Left side full?','s','middle','#fdba74')+t(V([413,0])[0],V([0,1362])[1]+21,'Then here.','s','middle','#fdba74');
for(const s of STOPS)R+=PL.map(p=>c(V(place(s,p)),p[0]=='M'?6.5:7.5,col[p[0]],'#111',2)).join('')+c(V([s.x,s.y]),25,'#7f1d1d','#fff',3)+t(V([s.x,s.y])[0],V([s.x,s.y])[1]+9,s.n,'k');
R+=ar(V([443,1364]),V([424,1339]),'y','#facc15',6);
R+=ar(V([458,1355.5]),V([469,1358]),'p','#fb7185',5,'9 6')+ar(V([436,1322]),V([436,1312]),'p','#fb7185',5,'9 6');
const door=(x,y,a,b,an)=>t(V([x,y])[0],V([x,y])[1],a,'n',an,'#a3e635')+t(V([x,y])[0],V([x,y])[1]+21,b,'s',an,'#a3e635');
R+=ar(V([451,1395]),V([451,1387]),'g','#a3e635',6)+door(446,1389,'IMPS','80%','end');
R+=ar(V([508,1340]),V([497,1340]),'g','#a3e635',6)+door(503,1330,'FELGUARD','60%','end');
R+=ar(V([386,1331]),V([397,1331]),'g','#a3e635',6)+door(378,1345,'FELHUNTERS','40%','start');
R+=t(V([447,0])[0],V([0,1281])[1],'ENTRANCE','s');
R+=t(V([484,0])[0],V([0,1314])[1],'Infernal, 10 yards.','s','middle','#fdba74')+t(V([484,0])[0],V([0,1314])[1]+22,'It stays all fight.','s','middle','#fdba74');
const ph=[['100-80%','Stop 1','#374151'],['80%: 12 imps','Dying imp explodes:<br>10 yards away','#713f12'],['60%: Felguard','Stop 2. One range<br>runs from him','#1e3a5f'],['40%: 4 Felhunters','Stop 2. Stun them,<br>hit them with the boss','#14532d'],['20%: all again','Only the boss.<br>Dead before 8:30','#7f1d1d']];
const bar=ph.map(([x,y,k])=>`<div class="p" style="background:${k}"><b>${x}</b><br>${y}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{font-family:Segoe UI,Arial;paint-order:stroke;stroke:#000b;stroke-width:4px}.n{font-size:21px;font-weight:600}.s{font-size:17px;font-weight:600}.b{font-size:19px;font-weight:700}.k{font-size:27px;font-weight:700}h2{margin:12px 20px 4px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:${W}px}.c+.c{margin-left:40px}svg{display:block}.t{display:flex;gap:12px;margin:14px 20px 0}.p{flex:1;padding:10px 4px;border-radius:10px;font-size:19px;text-align:center;line-height:1.3}.p b{font-size:21px}</style><div class=w><div class=c><h2>Where you stand, all fight</h2><p>Everybody in front of him, behind the tank.</p><svg width=${W} height=${H}>${L}</svg></div><div class=c><h2>Where the boss stands</h2><p>Two stops. The raid always stands on the side of the middle of the room.</p><svg width=${W} height=${H}>${R}</svg></div></div><div class=t>${bar}</div>`);
