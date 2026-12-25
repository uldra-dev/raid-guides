// Usage: node tools/draw_sonya.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.png = Warcraft Logs map 3052008 (bounds x 366.67..535.42, y 994.79..1107.29 yd), 648x432 px, 3.84 px per yard. Statues at the top.
import fs from 'fs';
import {C,PL,STATUES,POOL,at,walk} from './sonya_layout.mjs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/8_Sonya Darkhallow/log_map.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'},dk=['#facc15','#38bdf8','#f472b6'];
const c=(p,r,fill,s='#111',w=3,x='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const t=(x,y,s,k='n',a='middle',fill='#fff')=>`<text x="${x}" y="${y}" class="${k}" text-anchor="${a}" style="fill:${fill}">${s}</text>`;
const mk=(i,k)=>`<marker id="${i}" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5z" fill="${k}"/></marker>`;
const defs=`<defs>${dk.map((k,i)=>mk('m'+i,k)).join('')}${mk('w','#fff')}</defs>`;
const ar=(a,b,m,k,w=5)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${k}" stroke-width="${w}" marker-end="url(#${m})"/>`;
// left, top: the formation, wall at the top, 11.5 px per yard
const z=11.5,O=[430,122],P=([x,y])=>[O[0]+x*z,O[1]-y*z];
let L=defs+`<rect x="0" y="0" width="860" height="26" fill="#4b5563"/>`+t(430,20,'WALL','s');
L+=c(P([-29,0]),POOL*z*.8,'#4c1d9566','#a78bfa',2,'stroke-dasharray="6 6"')+t(P([-29,0])[0],P([-29,0])[1]+6,'last pool','s','middle','#c4b5fd');
L+=c(P([5,-2.2]),25,'#3b0764','#a78bfa',3,'stroke-dasharray="6 5"')+c(P([0,0]),33,'#7f1d1d','#fff',3)+t(...P([0,-.4]),'SONYA','b');
for(const[k,n,x,y]of PL){let q=[x,y];L+=c(P(q),k=='M'?14:17,col[k])}
L+=t(P([-2.2,4])[0],P([0,3.4])[1],'Tank 1','n','end')+t(P([9.6,0])[0],P([0,.5])[1],'Tank 2','n','start')+t(P([7.8,0])[0],P([0,-3.4])[1],'Avatar: here, at the end','s','start','#c4b5fd');
L+=t(P([2.8,0])[0],P([0,-6.3])[1],'Melee','n','start');
L+=t(P([-16.5,0])[0],P([0,-9.6])[1],'Healer','n','end')+t(P([18.2,0])[0],P([0,-9.6])[1],'Healer','n','start');
L+=t(P([-14,0])[0],P([0,-26])[1],'Range')+t(P([2,0])[0],P([0,-25.6])[1],'Range','n','start')+t(P([14,0])[0],P([0,-26])[1],'Range');
const m1=P([0,-7]),m2=P([0,-23]);
L+=`<line x1="${m1[0]}" y1="${m1[1]}" x2="${m2[0]}" y2="${m2[1]}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 6"/>`+t(P([1,0])[0],P([0,-15.4])[1],'25 yards','s','start','#cbd5e1');
L+=t(848,P([0,-17.4])[1],'Healers 17 yards from her','s','end','#cbd5e1')+t(848,P([0,-19.6])[1],'13 yards between people','s','end','#cbd5e1');
// left, bottom: one dark
const Y=560,x0=110,sx=205;
L+=`<line x1="0" y1="446" x2="860" y2="446" stroke="#475569" stroke-width="2"/>`+t(20,478,'In the dark: all 10 on one spot','h','start','#facc15');
const who=[col.T,col.T,col.M,col.M,col.M,col.R,col.R,col.R,col.H,col.H];
for(let i=0;i<4;i++){const x=x0+i*sx;
 if(i<3)L+=c([x,Y],54,'#4c1d9566','#a78bfa',2,'stroke-dasharray="6 6"')+t(x,Y+76,['+7 sec','+13 sec','+19 sec'][i]+': run','s','middle','#c4b5fd');
 for(let j=0;j<10;j++){const a=j*2.4,r=4.6*Math.sqrt(j+.5);L+=c([x+r*Math.cos(a),Y+r*Math.sin(a)],6,who[j],'#111',1.5)}
 if(i<3)L+=ar([x+24,Y],[x+sx-32,Y],'w','#fff',5)+t(x+sx/2,Y-14,'16 yd','s')}
L+=t(x0+3*sx,Y+58,'light:','s')+t(x0+3*sx,Y+78,'13 yd more, spread','s');
// right: the walk
const W=860,H=573,k=W/168.75,V=([x,y])=>[(x-366.67)*k,(1107.29-y)*k];
let R=defs+`<image href="${img}" width="${W}" height="${H}"/><rect width="${W}" height="${H}" fill="#000" opacity=".42"/>`;
const m=V(C),pt=(r,g)=>[m[0]+r*k*Math.cos(g*Math.PI/180),m[1]-r*k*Math.sin(g*Math.PI/180)];
const A=[pt(52,200),pt(52,343),pt(36,343),pt(36,200)];
R+=`<path d="M${A[0]} A${52*k},${52*k} 0 0 0 ${A[1]} L${A[2]} A${36*k},${36*k} 0 0 1 ${A[3]} Z" fill="#7f1d1d" opacity=".55"/>`+t(m[0],pt(43.5,270)[1]+6,'nobody can go here','s','middle','#fca5a5');
const{stops,pools}=walk();
pools.forEach((p,i)=>{const g=dk[Math.floor(i/3)];R+=c(V(p),POOL*k*.92,g+'33',g,2,'stroke-dasharray="6 6"')});
const short=(a,b,s,e)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];return[[a[0]+u[0]*s,a[1]+u[1]*s],[b[0]-u[0]*e,b[1]-u[1]*e]]};
for(let n=0;n<3;n++){const q=[...pools.slice(n*3,n*3+3),at(stops[n+1])].map(V);for(let i=0;i<3;i++){const[a,b]=short(q[i],q[i+1],i?6:23,i==2?31:12);R+=ar(a,b,'m'+n,dk[n],6)}}
stops.forEach((a,i)=>{const p=V(at(a));R+=c(p,i==3?25:21,i==3?'#7f1d1d':'#15171c','#fff',4)+t(p[0],p[1]+8,i+1,'h')});
STATUES.forEach((s,i)=>{const p=V(s);R+=`<rect x="${p[0]-13}" y="${p[1]-13}" width="26" height="26" fill="#38bdf8" stroke="#fff" stroke-width="3" transform="rotate(45 ${p[0]} ${p[1]})"/>`+t(p[0]+(i?26:-26),p[1]-10,'STATUE','n',i?'start':'end','#7dd3fc')});
const lb=(g,r,s,f)=>{const p=pt(r,g);return t(p[0],p[1],s,'n','middle',f)};
R+=lb(138,24,'Dark 1',dk[0])+lb(52,25,'Dark 2',dk[1])+lb(322,18,'Dark 3',dk[2]);
const e=V(at(stops[3]));R+=t(e[0]-34,e[1]-2,'Avatar','n','end')+t(e[0]-34,e[1]+20,'fight','n','end');
const s1=V(at(stops[0]));R+=t(s1[0]+30,s1[1]+30,'Start','n','start');
const ph=[['Light: 12 sec in','Statue beams.<br>Marked: out, then circle','#0c4a6e'],['15 sec in','Kick, then Strike.<br>Other tank taunts','#1e3a5f'],['22 sec in','Fan: she jumps on<br>a range or healer','#3b2a6b'],['75, 50, 25%: DARK','Stack on her.<br>3 blasts, 3 runs','#713f12'],['31 sec after cast 3','AVATAR.<br>Everything on him','#831843']];
const bar=ph.map(([x,y,g])=>`<div class="p" style="background:${g}"><b>${x}</b><br>${y}</div>`).join('');
const css='body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{font-family:Segoe UI,Arial;paint-order:stroke;stroke:#000b;stroke-width:4px}.n{font-size:21px;font-weight:600}.s{font-size:18px;font-weight:600}.h{font-size:23px;font-weight:700}.b{font-size:14px;font-weight:700}h2{margin:12px 20px 4px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}svg{display:block}.t{display:flex;gap:12px;margin:12px 0 0}.p{flex:1;padding:9px 4px;border-radius:10px;font-size:18px;text-align:center}.p b{font-size:20px}';
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>${css}</style><div class=w><div class=c><h2>In the light: where you stand</h2><p>Tank 1 has his back to the wall. The Avatar fight looks the same.</p><svg width=860 height=660>${L}</svg></div><div class=c><h2>The walk: along the wall, past both statues</h2><p>1, 2, 3 = where we fight in the light. 4 = the Avatar. The wall is always on your left.</p><svg width=${W} height=${H}>${R}</svg><p style="margin-top:12px">Circles = pools. They stay for good, so every dark gets fresh floor.<br>Dark times count from the start of her cast. The light is back at 25 sec.</p></div></div><div class=t>${bar}</div>`);
