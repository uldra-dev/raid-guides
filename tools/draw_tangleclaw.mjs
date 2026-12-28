// Usage: node tools/draw_tangleclaw.mjs out.html, then a headless Edge screenshot at 1740x900
import fs from 'fs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/2_Elder Tangleclaw/log_map.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'},rad=d=>d*Math.PI/180;
// angle: 0 = front (tank, up), + = his left = image left when you stand behind him
const at=(B,k)=>(r,a)=>[B[0]-r*k*Math.sin(rad(a)),B[1]-r*k*Math.cos(rad(a))];
const tot=[['Fire',45,'#ef4444','1'],['Water',-135,'#38bdf8','2'],['Wind',135,'#e2e8f0','3'],['Earth',-45,'#a16207','4']];
const pl=[['T','Tank',5,0],['T','Tank 2',5.6,-90],['M','',5.6,152],['M','',5.6,180],['M','Melee',5.6,-152],['H','Healer',22,98],['R','Range',22,139],['R','Range',22,180],['R','Range',22,221],['H','Healer',22,262]];
const k=15,B=[430,310],P=at(B,k);let L='';
const line=(a,b,t,dx,dy)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#facc15" stroke-width="3"/><text x="${(a[0]+b[0])/2+dx}" y="${(a[1]+b[1])/2+dy}" class="s" style="fill:#facc15" text-anchor="middle">${t}</text>`;
L+=line(P(22,98),P(22,139),'15 yd',-34,10)+line(P(22,139),P(22,180),'15 yd',-8,30)+line(P(22,180),P(22,221),'15 yd',8,30)+line(P(22,221),P(22,262),'15 yd',36,10);
for(const[n,a,c,o]of tot){const p=P(9.6,a);L+=`<rect x="${p[0]-25}" y="${p[1]-25}" width="50" height="50" rx="9" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1]+(o=='last'?6:9)}" text-anchor="middle" style="fill:${n=='Earth'||n=='Fire'?'#fff':'#111'};font-weight:800;font-size:${o=='last'?18:27}px">${o}</text><text x="${p[0]+(a>0?-34:34)}" y="${p[1]+7}" text-anchor="${a>0?'end':'start'}" class="n" style="fill:${n=='Earth'?'#eab308':c}">${n}</text>`}
L+=`<circle cx="${B[0]}" cy="${B[1]}" r="42" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="${B[0]}" y="${B[1]+7}" text-anchor="middle" class="b">BOSS</text>`;
for(const[t,n,r,a]of pl){const p=P(r,a);L+=`<circle cx="${p[0]}" cy="${p[1]}" r="${t=='M'?15:20}" fill="${col[t]}" stroke="#111" stroke-width="3"/>`;const side=n=='Tank 2';if(n&&n!='Melee')L+=`<text x="${p[0]+(side?27:0)}" y="${p[1]+(side?7:n=='Tank'?-28:45)}" text-anchor="${side?'start':'middle'}" class="n">${n}</text>`}
L+=`<text x="${B[0]}" y="${P(5.6,180)[1]+40}" text-anchor="middle" class="n">Melee</text>`;
// right: real room, log yards. 1 map px = 0.2604 yd
const z=1.629,ox=0,oy=0,Y=0.2604,W=860,H=573,C=[(20.5+53.12)/Y,(453.13-409)/Y],B2=[(C[0]-ox)*z,(C[1]-oy)*z-4*z/Y],lb=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" class="n" style="fill:#fde047;paint-order:stroke;stroke:#000;stroke-width:5px">${t}</text>`,Q=at(B2,z/Y);
let R=`<image href="${img}" x="${-ox*z}" y="${-oy*z}" width="${528*z}" height="${352*z}"/><rect width="${W}" height="${H}" fill="#0003"/><circle cx="${(C[0]-ox)*z}" cy="${(C[1]-oy)*z}" r="${30*z/Y}" fill="none" stroke="#ffffff88" stroke-width="2" stroke-dasharray="8 8"/>`;
for(const[n,a,c]of tot){const p=Q(8,a);R+=`<rect x="${p[0]-9}" y="${p[1]-9}" width="18" height="18" rx="3" fill="${c}" stroke="#fff" stroke-width="2"/>`}
R+=`<circle cx="${B2[0]}" cy="${B2[1]}" r="17" fill="#b91c1c" stroke="#fff" stroke-width="3"/>`;
for(const[t,n,r,a]of pl){const p=Q(r,a);R+=`<circle cx="${p[0]}" cy="${p[1]}" r="${t=='M'?6:9}" fill="${col[t]}" stroke="#111" stroke-width="2"/>`}
R+=lb(75,415,'ENTRANCE');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.b{font-size:21px;font-weight:700}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}.t{display:flex;align-items:center;margin-top:18px}.p{flex:1;padding:14px 10px;border-radius:10px;font-size:19px;text-align:center}.p b{font-size:23px}.ar{padding:0 10px;font-size:22px;color:#94a3b8}</style><div class=w><div class=c><h2>Where you stand, and where totems land</h2><p>Seen from above. Numbers = kill order. The corners only work if the tank does not turn him.</p><svg width=860 height=790>${L}</svg></div><div class=c><h2>The room</h2><p>Boss in the middle. Dashed circle = the clear floor.</p><svg width=${W} height=${H}>${R}</svg></div></div>`);
