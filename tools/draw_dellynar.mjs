// Usage: node tools/draw_dellynar.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.jpg = browser view of the Warcraft Logs map 3052006 (bounds x 5.21..198.96, y 918.75..1047.92 yd). Map starts at px 165.5,161, 4.542 px per yard.
import fs from 'fs';
import {PL,OUT,ROWS,BLAST,SAFE,ROOM} from './dellynar_layout.mjs';
const img='data:image/jpeg;base64,'+fs.readFileSync('Barrows Deeps/6_Dellynar Songwood/log_map.jpg').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'};
const defs=`<defs><marker id="a" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#facc15"/></marker><marker id="b" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#4a90ff"/></marker></defs>`;
const circ=(p,r,f,s,w=2,x='')=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const txt=(x,y,t,c='n',a='middle',s='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" style="${s}">${t}</text>`;
const line=(p,q,c,m,w=5,x='')=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" ${m?`marker-end="url(#${m})"`:''} ${x}/>`;
// left: two copies of the formation, one per orb
const k=19.2,X=x=>410+x*k;
const panel=(cy,side,title,sub)=>{const s=side=='melee'?-1:1,o=OUT[side],Y=y=>cy+y*k;let t=txt(20,cy-150,title,'n','start','font-size:23px;fill:#facc15')+txt(20,cy-126,sub,'s','start');
 const far=X(o[0]);
 t+=`<rect x="${Math.min(X(s*2),far)}" y="${cy-2*k}" width="${Math.abs(far-X(s*2))}" height="${4*k}" fill="#a855f733" stroke="#c084fc" stroke-width="2" stroke-dasharray="6 6"/>`;
 t+=line([X(s*3),Y(3.3)],[far-s*4,Y(3.3)],'#4a90ff','b',5)+txt(side=='range'?X(8):(X(-3)+far)/2,Y(3.3)+27,'the tank runs out','s','middle','fill:#93c5fd');
 t+=circ([X(0),cy],34,'#7e22ce','#fff',3)+txt(X(0),cy+5,'BOSS','s','middle','font-weight:700;font-size:15px');
 for(const[c,n,x,y]of PL){let q=[x,y];
  if(c=='T'){if(n=='Tank'){t+=circ([X(4),cy],16,'none',col.T,3,'stroke-dasharray="4 4"');q=o}}
  if(c=='R'&&side=='range'&&y){t+=circ([X(x),Y(y)],13,'none',col.R,2,'stroke-dasharray="4 4"')+line([X(x),Y(y)-Math.sign(y)*16],[X(x),Y(y*.42)],col.R,'',3);q=[x+(y>0?.9:-.9),y>0?.7:-.7]}
  const p=[X(q[0]),Y(q[1])];t+=circ(p,c=='M'?14:17,col[c],'#111',3);
  if(n=='Tank')t+=txt(p[0],cy-2*k-10,side=='melee'?'Tank 1':'Tank 2');
  if(n=='Tank 2')t+=txt(p[0]+24,p[1]+7,(side=='melee'?'Tank 2':'Tank 1')+': beside him, taunts','n','start');
  if(n=='Healer')t+=txt(p[0],cy+(Math.sign(x)==s?-2*k-10:42),x<0?'Healer 1':'Healer 2')}
 t+=side=='range'?txt(X(14),Y(-5)-20,'Range'):txt(X(14)+24,cy+7,'Range','n','start');
 return t+txt(X(-5),cy+(side=='melee'?-2*k-10:60),'Melee')};
let L=defs+panel(178,'melee','0:19  Orb 1: melee side','Purple = the orb flies here. 3 of you must be in it.')+line([20,332],[840,332],'#334155','',2)+panel(518,'range','0:41  Orb 2: range side','Range stacks on the middle one.');
L+=txt(430,690,'The tank runs through the soakers, 5 yards past the last one.','s')+txt(430,718,'From the boss: healers 10 yards, range 14, second tank 6.','s');
// right: sweep example, he appears at the left wall
const W=860,H=632,z=5.35,X0=101-W/2/z,Y0=982+H/2/z,sc=z/4.542,bx=165.5+(X0-5.21)*4.542,by=161+(1047.92-Y0)*4.542,M=p=>[(p[0]-X0)*z,(Y0-p[1])*z],m=ROOM.mid;
let R=defs+`<image href="${img}" x="${-bx*sc}" y="${-by*sc}" width="${1211*sc}" height="${908*sc}"/><rect width="${W}" height="${H}" fill="#0007"/>`;
const a=M([m[0]+36,1036]),b=M([ROOM.x[1]-2,928]);R+=`<rect x="${a[0]}" y="${a[1]}" width="${b[0]-a[0]}" height="${b[1]-a[1]}" fill="#22c55e44" stroke="#4ade80" stroke-width="3"/>`;
ROWS.forEach(([x,t],i)=>{for(const y of [-43,-22,0,22,43])R+=circ(M([m[0]+x,m[1]+y]),BLAST*z,'#ef444430','#ef4444',2);const p=M([m[0]+x,m[1]+32.5]);R+=`<rect x="${p[0]-44}" y="${p[1]-17}" width="88" height="32" rx="8" fill="#15171c"/>`+txt(p[0],p[1]+7,i?t+' sec':'start','n','middle','fill:#fca5a5')});
const B0=M([m[0]-43,m[1]]);R+=circ(B0,24,'#7e22ce','#fff',3)+txt(B0[0],B0[1]+5,'BOSS','s','middle','font-weight:700;font-size:13px');
for(const y of [-43,-22,22,43])R+=circ(M([m[0]-43,m[1]+y]),15,'#7e22ce','#ddd',2);
R+=txt(B0[0],M([0,m[1]-32.5])[1]+5,'images','s','middle','paint-order:stroke;stroke:#15171c;stroke-width:6px');
const st=M(m),en=M([m[0]+SAFE-4,m[1]]);R+=line([st[0]+10,st[1]],[en[0]-14,en[1]],'#facc15','a',7)+circ(st,12,'#facc15','#111',3);
['T','M','H','R','T','M','H','R','M','R'].forEach((c,i)=>{R+=circ(M([m[0]+SAFE+(i%2?1.8:-1.8),m[1]+9-i*2]),8,col[c],'#111',2)});
const g=M([m[0]+45,m[1]+24]);R+=txt(g[0],g[1],'SAFE','n','middle','fill:#86efac;font-size:26px')+txt(g[0],g[1]+24,'10 yards','s')+txt(g[0],g[1]+44,'off the wall','s');
const ph=[['0:05 + 0:27','Images jump to us.<br>All leave the circles','#4c1d95'],['0:19 + 0:41','<b class=y>ORB</b><br>Melee side, then range side','#1e3a5f'],['0:47 (or 0:55)','<b class=y>SWEEP</b><br>Run to the opposite wall','#7f1d1d'],['1:05','Back to the middle.<br>Images again, all repeats','#334155']];
const bar=ph.map(([p,q,c])=>`<div class="p" style="background:${c}"><b>${p}</b><br>${q}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.n{font-size:20px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}.t{display:flex;gap:10px;margin-top:12px}.p{flex:1;padding:10px 4px;border-radius:10px;font-size:16px;text-align:center}.p b{font-size:20px}.p b.y{color:#facc15}</style><div class=w><div class=c><h2>The orb: where you stand</h2><p>Boss in between. Melee side left, range side right.</p><svg width=860 height=790>${L}</svg></div><div class=c><h2>The sweep: where you run</h2><p>Example: he appears at the left wall. It can be any wall. Always run to the opposite one.</p><svg width=${W} height=${H}>${R}</svg><div class=t>${bar}</div></div></div>`);
