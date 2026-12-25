// Usage: node tools/draw_khalith.mjs out.html, then a headless Edge screenshot at 1740x900
// log_map.jpg = browser view of the Warcraft Logs map 3052002 (bounds x -362.5..-206.25, y 1160.42..1264.58 yd). Map starts at px 250,217, 4.544 px per yard.
import fs from 'fs';
const img='data:image/jpeg;base64,'+fs.readFileSync('Barrows Deeps/4_Khalith/log_map.jpg').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'},rad=d=>d*Math.PI/180;
// angle: 0 = front (tank, up), + = her left = image left when you stand behind her
const at=(B,k)=>(r,a)=>[B[0]-r*k*Math.sin(rad(a)),B[1]-r*k*Math.cos(rad(a))];
const pl=[['T','Tank',10,0],['T','Tank 2',10,-90],['M','',10,-113],['H','Healer',24,103],['R','Range',25,160],['R','Range',25,180],['R','Range',25,200],['H','Healer',24,257]];
const RUN=[20,50],KH=[8,114];
const defs=`<defs><marker id="a" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#facc15"/></marker><marker id="k" markerWidth="7" markerHeight="7" refX="4" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7z" fill="#f87171"/></marker></defs>`;
const arc=(P,r,a,b,k,w)=>{const p=P(r,a),q=P(r,b);return `<path d="M${p} A${r*k},${r*k} 0 0 ${a>b?1:0} ${q}" fill="none" stroke="#facc15" stroke-width="${w}" marker-end="url(#a)"/>`};
const spider=(p,r,t,c,f)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1]+f/3}" text-anchor="middle" style="font-weight:700;font-size:${f}px">${t}</text>`;
const scene=(B,k,big)=>{const P=at(B,k),s=big?1:.62;let L=`<circle cx="${B[0]}" cy="${B[1]}" r="${20*k}" fill="none" stroke="#facc15" stroke-width="${big?4:3}" stroke-dasharray="12 9" opacity=".8"/>`;
 L+=arc(P,20,-60,-100,k,big?6:4)+arc(P,20,-15,-45,k,big?6:4).replace('0 0 1','0 0 1');
 const r=P(...RUN),h=P(...KH),dx=r[0]-h[0],dy=r[1]-h[1],l=Math.hypot(dx,dy),o=big?34:22;
 L+=`<line x1="${h[0]+dx/l*o}" y1="${h[1]+dy/l*o}" x2="${r[0]-dx/l*o}" y2="${r[1]-dy/l*o}" stroke="#f87171" stroke-width="3" stroke-dasharray="6 6" marker-end="url(#k)"/>`;
 L+=`<circle cx="${h[0]}" cy="${h[1]}" r="${8*k}" fill="#ef444422" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 5"/>`;
 const g=P(13.5,133),w=P(9.5,168),v=P(10,-133);
 L+=spider(B,big?46:26,big?'ARRAX':'A','#b91c1c',big?21:18)+spider(h,big?33:18,big?'Khalith':'K','#7f1d1d',big?15:15);
 for(const[t,n,d,a]of pl){const p=P(d,a);L+=`<circle cx="${p[0]}" cy="${p[1]}" r="${(t=='M'?15:20)*s}" fill="${col[t]}" stroke="#111" stroke-width="${big?3:2}"/>`;if(big&&n){const side=n=='Tank 2';L+=`<text x="${p[0]+(side?27:0)}" y="${p[1]+(side?7:n=='Tank'?-28:44)}" text-anchor="${side?'start':'middle'}" class="n">${n}</text>`}}
 L+=`<circle cx="${g[0]}" cy="${g[1]}" r="${15*s}" fill="#ff9f43" stroke="#111" stroke-width="${big?3:2}"/>`;
 // warrior: cleave spot between picks, hollow ring = where he goes before each pick (15 yd from her)
 L+=`<circle cx="${v[0]}" cy="${v[1]}" r="${14*s}" fill="none" stroke="#ff9f43" stroke-width="3" stroke-dasharray="5 4"/><line x1="${w[0]+(v[0]-w[0])*.25}" y1="${w[1]+(v[1]-w[1])*.25}" x2="${w[0]+(v[0]-w[0])*.72}" y2="${w[1]+(v[1]-w[1])*.72}" stroke="#ff9f43" stroke-width="3"/><circle cx="${w[0]}" cy="${w[1]}" r="${16*s}" fill="#ff9f43" stroke="#fff" stroke-width="${big?4:2}"/>`;
 L+=`<circle cx="${r[0]}" cy="${r[1]}" r="${22*s}" fill="#facc15" stroke="#111" stroke-width="3"/>`;
 if(big){L+=`<text x="${r[0]-30}" y="${r[1]-14}" text-anchor="end" class="n" style="fill:#facc15">Picked player</text><text x="${P(10,-113)[0]+24}" y="${P(10,-113)[1]+10}" text-anchor="start" class="n">Melee</text><text x="${w[0]-14}" y="${w[1]+46}" text-anchor="start" class="n" style="fill:#ff9f43">Warrior: cleaves both</text><text x="${w[0]-40}" y="${w[1]+68}" text-anchor="start" class="s" style="fill:#ff9f43">before each pick: to the ring</text><text x="${g[0]-4}" y="${g[1]+44}" text-anchor="middle" class="n" style="fill:#ff9f43">Slows her</text><text x="${h[0]-92}" y="${h[1]-84}" text-anchor="middle" class="s" style="fill:#f87171">8 yd: stun</text><text x="${P(20,-62)[0]+14}" y="${P(20,-62)[1]-8}" class="s" style="fill:#facc15">circle, 20 yd: keeps<tspan x="${P(20,-62)[0]+14}" dy="22">her close for cleave</tspan></text>`}
 return L};
const L=defs+scene([430,320],13,true);
const z=9.4,W=860,H=640,X0=-289-W/2/z,Y0=1216+29,k=4.544,f=z/k,bx=(X0+362.5)*k+250,by=(1264.58-Y0)*k+217,B2=[(-289-X0)*z,(Y0-1216)*z];
const R=defs+`<image href="${img}" x="${-bx*f}" y="${-by*f}" width="${1211*f}" height="${908*f}"/><rect width="${W}" height="${H}" fill="#0004"/>`+scene(B2,z,false)+`<text x="14" y="330" class="n">webs</text><text x="${W-14}" y="330" text-anchor="end" class="n">webs</text>`;
const ph=[['0:22, 0:43, 1:04...','every 21 sec a new target.<br>Be 15 yards away from her','#713f12'],['0:21','then every 26 sec: Blight.<br>Heal everybody, cure poison','#14532d'],['0:13','then about every 15 sec: Pierce.<br>Tank defensive','#1e3a5f']];
const bar=ph.map(([a,b,c])=>`<div class="p" style="background:${c}"><b>${a}</b><br>${b}</div>`).join('');
fs.writeFileSync(process.argv[2],`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}.t{display:flex;gap:12px;margin-top:12px}.p{flex:1;padding:10px 6px;border-radius:10px;font-size:18px;text-align:center}.p b{font-size:22px}</style><div class=w><div class=c><h2>Where you stand, and where you run</h2><p>Yellow = hunted, runs the circle. Before each new pick: melee go to the side away from Khalith.</p><svg width=860 height=790>${L}</svg></div><div class=c><h2>The room and the timers</h2><p>Arrax (A) in the middle. Everybody stays on the clear floor, off the webs.</p><svg width=${W} height=${H}>${R}</svg><div class=t>${bar}</div></div></div>`);
