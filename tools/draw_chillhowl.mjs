import fs from 'fs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/Chillhowl/operator arena boundry.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'};
const rad=d=>d*Math.PI/180;
// LEFT: formation, 1 yd = 13 px, boss at (430,270), ranged side down
const k=13,B=[430,300];const P=(r,off)=>[B[0]+r*k*Math.sin(rad(off)),B[1]+r*k*Math.cos(rad(off))]; // off 0 = down, + = image right
const pl=[['T','Tank 1',7.6,144],['T','Tank 2',7.6,-144],['M','Melee',7.6,-72],['M','Melee',7.6,72],['M','Melee',7.6,0],
['R','Hunter',25,-30],['H','Healer 2',30,-15],['R','Warlock',25,0],['H','Priest',30,15],['R','Ranged 3',25,30]];
let L='';
L+=`<circle cx="${B[0]}" cy="${B[1]}" r="${20*k}" fill="#3b82f622" stroke="#60a5fa" stroke-width="3" stroke-dasharray="10 8"/>`;
L+=`<text x="${B[0]-20*k+30}" y="${B[1]+108}" class="s" fill="#93c5fd">smash: 20 yd</text>`;
L+=`<text x="430" y="140" text-anchor="middle" class="s" fill="#94a3b8">FENCE SIDE</text><text x="430" y="775" text-anchor="middle" class="s" fill="#94a3b8">LAKE SIDE</text>`;
const a=P(25,-30),b=P(25,0),c=P(25,30);
L+=`<path d="M${a} A${25*k} ${25*k} 0 0 0 ${c}" fill="none" stroke="#c77dff66" stroke-width="3"/>`;
const hp=P(30,-15);const lab=(p,q,t,dx,dy)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#facc15" stroke-width="3"/><text x="${(p[0]+q[0])/2+dx}" y="${(p[1]+q[1])/2+dy}" class="s" fill="#facc15" text-anchor="middle">${t}</text>`;
L+=lab(P(30,15),c,'8+ yd',34,34)+lab(a,hp,'8+ yd',-34,34);
const m=P(7.6,0);L+=`<line x1="${m[0]}" y1="${m[1]+26}" x2="${b[0]}" y2="${b[1]-26}" stroke="#fff6" stroke-width="2" stroke-dasharray="5 6"/>`;
L+=`<circle cx="${B[0]}" cy="${B[1]}" r="44" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="${B[0]}" y="${B[1]+7}" text-anchor="middle" class="b">BOSS</text>`;
for(const[t,n,r,o]of pl){const p=P(r,o);const up=t=='T';L+=`<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="${col[t]}" stroke="#111" stroke-width="3"/>`;
 const side=(n=='Melee'&&o)||Math.abs(o)==30?1:0;L+=`<text x="${p[0]+(side?Math.sign(o)*30:(n=='Melee'?30:0))}" y="${p[1]+(side||n=='Melee'?7:up?-30:46)}" text-anchor="${side?(o>0?'start':'end'):n=='Melee'?'start':'middle'}" class="n">${n}</text>`}
// RIGHT: arena, operator px * z
const z=1.75,ox=185,oy=118,Y=0.4269;const M=(x,y)=>[(x-ox)*z,(y-oy)*z];const yd=v=>v/Y*z;
const stops=[[396,240,60],[462,280,105],[435,361,150]];let R=`<image href="${img}" x="${-ox*z}" y="${-oy*z}" width="${823*z}" height="${740*z}"/><rect width="860" height="860" fill="#0005"/>`;
stops.forEach(([x,y,ax],i)=>{const p=M(x,y);R+=`<circle cx="${p[0]}" cy="${p[1]}" r="${yd(20)}" fill="#60a5fa30" stroke="#60a5fa" stroke-width="2"/>`});
const c3=['#fde047','#4ade80','#f0abfc'];
stops.forEach(([x,y,ax],i)=>{const p=M(x,y);const pt=(r,o)=>[p[0]+yd(r)*Math.cos(rad(ax+o)),p[1]+yd(r)*Math.sin(rad(ax+o))];
 const q=[pt(23.5,-33),pt(23.5,33),pt(31.5,33),pt(31.5,-33)];
 R+=`<path d="M${q[0]} A${yd(23.5)} ${yd(23.5)} 0 0 1 ${q[1]} L${q[2]} A${yd(31.5)} ${yd(31.5)} 0 0 0 ${q[3]} Z" fill="${c3[i]}66" stroke="${c3[i]}" stroke-width="3"/>`;
 const t=pt(27.5,i==1?-19:0);R+=`<text x="${t[0]}" y="${t[1]+8}" text-anchor="middle" class="b" style="fill:#111;stroke:${c3[i]};stroke-width:6;paint-order:stroke">line ${i+1}</text>`});
for(let i=0;i<2;i++){const p=M(...stops[i]),q=M(...stops[i+1]);const d=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/d,(q[1]-p[1])/d];R+=`<line x1="${p[0]+u[0]*26}" y1="${p[1]+u[1]*26}" x2="${q[0]-u[0]*38}" y2="${q[1]-u[1]*38}" stroke="#fff" stroke-width="6" marker-end="url(#a)"/>`}
stops.forEach(([x,y],i)=>{const p=M(x,y);R+=`<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1]+8}" text-anchor="middle" class="b">B${i+1}</text>`});
const html=`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.b{font-size:22px;font-weight:700}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}</style><div class=w><div class=c><h2>Where you stand (seen from above)</h2><p>Left and right = when you look at the boss</p><svg width=860 height=800>${L}</svg></div><div class=c><h2>Where the boss goes</h2><p>B1 at the pull. After each smash: next B. Blue = snow that stays.</p><svg width=860 height=800><defs><marker id=a markerWidth=5 markerHeight=5 refX=2 refY=2.5 orient=auto><path d="M0 0L5 2.5L0 5Z" fill="#fff"/></marker></defs>${R}</svg></div></div>`;
fs.writeFileSync(process.argv[2],html);
