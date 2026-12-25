// Usage: node tools/draw_amethrax.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.jpg = browser view of the Warcraft Logs map 3052004 (bounds x -146.87..115.63, y 680.21..855.21 yd). Map starts at px 9.5,56.8, 4.541 px per yard.
import fs from 'fs';
import {STOPS,PL,place} from './amethrax_layout.mjs';
const img='data:image/jpeg;base64,'+fs.readFileSync('Barrows Deeps/3_Amethrax/log_map.jpg').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'},rad=a=>a*Math.PI/180;
const defs=`<defs><marker id="a" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#facc15"/></marker></defs>`;
const circ=(p,r,f,s,w=2,x='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const txt=(x,y,t,c='n',a='middle',s='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" style="${s}">${t}</text>`;
// left: formation, wall up, next spot on the right
const k=11.2,B=[372,250],P=(r,a)=>[B[0]+r*k*Math.sin(rad(a)),B[1]-r*k*Math.cos(rad(a))];
const old=[B[0]-31*k,B[1]+9*k],nx=[B[0]+31*k,B[1]+9*k];
let L=defs+`<rect x="0" y="0" width="860" height="46" fill="#334155"/>`+txt(430,31,'OUTER WALL','n','middle','letter-spacing:6px;fill:#cbd5e1');
L+=circ(old,25*k,'#d946ef40','#e879f9',4)+txt(12,470,'OLD CRYSTALS','n','start','fill:#f5d0fe')+txt(12,496,'stay out, all fight','s','start','fill:#f5d0fe');
L+=`<path d="M${B} L${P(44,-34)} A${44*k},${44*k} 0 0 1 ${P(44,34)} Z" fill="#ef444433" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 6" clip-path="url(#w)"/><clipPath id="w"><rect x="0" y="46" width="860" height="744"/></clipPath>`;
L+=circ(nx,46,'none','#facc15',4,'stroke-dasharray="10 8"')+txt(nx[0],nx[1]+2,'NEXT','n','middle','fill:#facc15')+txt(nx[0],nx[1]+26,'30 yards','s','middle','fill:#facc15');
L+=`<path d="M${B[0]+140},${B[1]+6} Q${nx[0]-70},${B[1]-14} ${nx[0]-24},${nx[1]-64}" stroke="#facc15" stroke-width="6" fill="none" marker-end="url(#a)"/>`;
L+=circ(B,44,'#7e22ce','#fff',3)+txt(B[0],B[1]+6,'AMETHRAX','s','middle','font-weight:700;font-size:15px');
for(const[t,n,r,a]of PL){const p=P(r,a);L+=circ(p,t=='M'?15:20,col[t],'#111',3);
 if(n=='Tank')L+=txt(p[0]+30,p[1]+7,'Tank','n','start');if(n=='Tank 2')L+=txt(p[0]+12,p[1]-28,'Tank 2','n','start');if(n=='Range'||n=='Healer')L+=txt(p[0]+(a>140&&a<180?6:0),p[1]+44,n)}
L+=txt(P(8,150)[0]+46,P(8,150)[1]+44,'Melee')+txt(B[0],78,'he punches here','s','middle','fill:#fca5a5');
L+=txt(430,650,'Always the same way round: old crystals on your left, clean floor on your right.','s','middle')+txt(430,680,'The healer behind the boss takes their spot first. Range line up to the right of them, 8 yards apart.','s','middle');
// right: map
const W=860,H=632,z=4.25,X0=-104,Y0=849,f=z/4.541,bx=9.5+(X0+146.87)*4.541,by=56.8+(855.21-Y0)*4.541,M=p=>[(p[0]-X0)*z,(Y0-p[1])*z];
let R=defs+`<image href="${img}" x="${-bx*f}" y="${-by*f}" width="${1211*f}" height="${908*f}"/><rect width="${W}" height="${H}" fill="#0006"/>`;
STOPS.forEach(s=>{R+=circ(M(s),25*z,'#d946ef1c','#e879f9',1.5,'stroke-dasharray="4 5"')});
STOPS.forEach((s,i)=>{const p=M(s);if(STOPS[i+1]){const q=M(STOPS[i+1]),l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l];R+=`<line x1="${p[0]+u[0]*30}" y1="${p[1]+u[1]*30}" x2="${q[0]-u[0]*36}" y2="${q[1]-u[1]*36}" stroke="#facc15" stroke-width="5" marker-end="url(#a)"/>`}});
for(const[t,n,r,a]of PL){R+=circ(M(place(STOPS[0],r,a)),6,col[t],'#111',1.5)}
STOPS.forEach((s,i)=>{const p=M(s);R+=circ(p,22,i>4?'#581c87':'#7e22ce','#fff',3)+txt(p[0],p[1]+9,i+1,'n','middle','font-size:26px;font-weight:700')});
R+=txt(M([-43.7,803.9])[0],M([-43.7,803.9])[1]+6,'pillar','s')+txt(M([-8,758])[0],M([-8,758])[1]+6,'pillar','s');
const ph=[['0:08 + 0:20','Pulse hits everybody.<br>Stand still, heal','#1e3a5f'],['0:30 cast starts','<b class=y>WALK</b><br>30 yards to the next spot','#713f12'],['0:41, 0:50, 1:00','Punch. The other tank<br>taunts after each one','#7f1d1d'],['1:01 cast starts','<b class=y>WALK</b><br>30 yards. Then it repeats','#713f12']];
const bar=ph.map(([a,b,c])=>`<div class="p" style="background:${c}"><b>${a}</b><br>${b}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}.t{display:flex;gap:10px;margin-top:12px}.p{flex:1;padding:10px 4px;border-radius:10px;font-size:17px;text-align:center}.p b{font-size:21px}.p b.y{color:#facc15}</style><div class=w><div class=c><h2>Where you stand</h2><p>Boss near the wall, tank with his back to it. Nobody else in front of the boss.</p><svg width=860 height=790>${L}</svg></div><div class=c><h2>Where you walk</h2><p>When a big cast starts, go to the next number. Purple circles = crystals left behind.</p><svg width=${W} height=${H}>${R}</svg><div class=t>${bar}</div></div></div>`);
