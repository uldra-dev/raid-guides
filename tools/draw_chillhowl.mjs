import fs from 'fs';
const img='data:image/png;base64,'+fs.readFileSync('Barrows Deeps/1_Chillhowl/operator arena boundry.png').toString('base64');
const col={T:'#4a90ff',M:'#ff9f43',R:'#c77dff',H:'#3ddc84'};
const rad=d=>d*Math.PI/180;
// LEFT: formation, 1 yd = 13 px, boss at (430,270), ranged side down
const k=13,B=[430,300];const P=(r,off)=>[B[0]+r*k*Math.sin(rad(off)),B[1]+r*k*Math.cos(rad(off))]; // off 0 = down, + = image right
const pl=[['T','Tank',7.6,180],['T','Tank 2',7.6,-100],['M','',7.6,-26],['M','',7.6,26],['M','Melee (stacking is fine)',8.4,0],
['R','Range',25,-25],['R','Range',25,0],['R','Range',25,25],['H','Healer',22,-70],['H','Healer',22,70]];
let L='';
L+=`<circle cx="${B[0]}" cy="${B[1]}" r="${20*k}" fill="#3b82f622" stroke="#60a5fa" stroke-width="3" stroke-dasharray="10 8"/>`;
L+=`<text x="${B[0]-50}" y="${B[1]+215}" class="s" fill="#93c5fd">smash: 20 yd</text>`;
const w1=P(17,180-35),w2=P(17,180+35);L+=`<path d="M${B} L${w1} A${17*k} ${17*k} 0 0 0 ${w2} Z" fill="#ef444455" stroke="#ef4444" stroke-width="2"/><text x="${B[0]}" y="${B[1]-14.2*k}" text-anchor="middle" class="s" fill="#fecaca">CONE: only the tank</text>`;
const a=P(25,-25),b=P(25,0),c=P(25,25);
L+=`<path d="M${a} A${25*k} ${25*k} 0 0 0 ${c}" fill="none" stroke="#c77dff66" stroke-width="3"/>`;
const lab=(p,q,t,dy)=>`<line x1="${p[0]+24}" y1="${p[1]}" x2="${q[0]-24}" y2="${q[1]}" stroke="#facc15" stroke-width="3"/><text x="${(p[0]+q[0])/2}" y="${(p[1]+q[1])/2+dy}" class="s" fill="#facc15" text-anchor="middle">${t}</text>`;
L+=lab(a,b,'5+ yd',-14)+lab(b,c,'5+ yd',-14);
L+=`<circle cx="${B[0]}" cy="${B[1]}" r="44" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="${B[0]}" y="${B[1]+7}" text-anchor="middle" class="b">BOSS</text>`;
for(const[t,n,r,o]of pl){const p=P(r,o);const up=t=='T';L+=`<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="${col[t]}" stroke="#111" stroke-width="3"/>`;
 const side=Math.abs(o)==100?1:0;L+=`<text x="${p[0]+(side?Math.sign(o)*30:0)}" y="${p[1]+(side?7:n=='Tank'?-30:46)}" text-anchor="${side?(o>0?'start':'end'):'middle'}" class="n">${n}</text>`}
L+=`<rect x="200" y="8" width="460" height="30" rx="4" fill="#334155"/><text x="430" y="30" text-anchor="middle" class="n">WALL</text>`;
// RIGHT: arena, operator px * z
const z=1.75,ox=185,oy=118,Y=0.4269;const M=(x,y)=>[(x-ox)*z,(y-oy)*z];const yd=v=>v/Y*z;
const stops=[[398,158,105],[428,206,105],[446,260,105]];/* back wall, then each time just outside the last 20 yd frost circle, along the right wall */let R=`<image href="${img}" x="${-ox*z}" y="${-oy*z}" width="${823*z}" height="${740*z}"/><rect width="860" height="860" fill="#0005"/>`;
stops.forEach(([x,y,ax],i)=>{const p=M(x,y);R+=`<circle cx="${p[0]}" cy="${p[1]}" r="${yd(20)}" fill="#60a5fa30" stroke="#60a5fa" stroke-width="2"/>`});
const dots=[];
stops.forEach(([x,y,ax],i)=>{const p=M(x,y);const pt=(r,o)=>[p[0]+yd(r)*Math.cos(rad(ax+o)),p[1]+yd(r)*Math.sin(rad(ax+o))];
 dots.push(...[[25,-25],[25,0],[25,25],[22,-70],[22,70]].map(([r,o])=>{const h=pt(r,o);return `<circle cx="${h[0]}" cy="${h[1]}" r="13" fill="${r==22?'#3ddc84':'#c77dff'}" stroke="#111" stroke-width="2"/><text x="${h[0]}" y="${h[1]+6}" text-anchor="middle" style="fill:#111;font-size:17px;font-weight:700">${i+1}</text>`}))});
for(let i=0;i<2;i++){const p=M(...stops[i]),q=M(...stops[i+1]);const d=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/d,(q[1]-p[1])/d];R+=`<line x1="${p[0]+u[0]*26}" y1="${p[1]+u[1]*26}" x2="${q[0]-u[0]*38}" y2="${q[1]-u[1]*38}" stroke="#fff" stroke-width="6" marker-end="url(#a)"/>`}
stops.forEach(([x,y],i)=>{const p=M(x,y);R+=`<circle cx="${p[0]}" cy="${p[1]}" r="24" fill="#b91c1c" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1]+8}" text-anchor="middle" class="b">${i+1}</text>`});
const tag=(x,y,t,an='middle')=>{const p=M(x,y);return `<text x="${p[0]}" y="${p[1]}" text-anchor="${an}" style="fill:#fde047;font-size:22px;font-weight:700;paint-order:stroke;stroke:#000;stroke-width:5px">${t}</text>`};
R+=tag(398,133,'BACK WALL')+tag(505,240,'RIGHT WALL','start')+tag(358,340,'PILLAR')+tag(454,440,'PILLAR')+tag(480,520,'LAKE');
const html=`<!doctype html><meta charset=utf8><style>body{margin:0;background:#15171c;color:#fff;font-family:Segoe UI,Arial}svg text{fill:#fff;font-family:Segoe UI,Arial}.b{font-size:22px;font-weight:700}.n{font-size:21px;font-weight:600}.s{font-size:18px}h2{margin:14px 20px 6px;font-size:27px}p{margin:0 20px 10px;font-size:19px;color:#cbd5e1}.w{display:flex}.c{width:860px}.c+.c{margin-left:20px}</style><div class=w><div class=c><h2>Where you stand (seen from above)</h2><p>Left and right = when you look at the boss</p><svg width=860 height=800>${L}</svg></div><div class=c><h2>Where the boss goes</h2><p>Start: back wall. After each smash: edge of the frost circle (blue), along the right wall.</p><svg width=860 height=800><defs><marker id=a markerWidth=5 markerHeight=5 refX=2 refY=2.5 orient=auto><path d="M0 0L5 2.5L0 5Z" fill="#fff"/></marker></defs>${R}</svg></div></div>`;
fs.writeFileSync(process.argv[2],html);
