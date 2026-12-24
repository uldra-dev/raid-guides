// Checks a boss spot + raid line against the arena (yards to edge, rocks, sight line). Numbers below are Chillhowl.
// Usage: node tools/formation.mjs run
// operator px -> yards (local frame: X right, Y down on the operator screenshot)
const Y=0.4269; // yd per operator px (4 rock match)
const poly=[[317,140],[360,137],[435,145],[448,165],[468,210],[485,250],[510,320],[540,365],[572,385],[580,405],[557,435],[575,452],[608,460],[618,510],[600,540],[560,553],[525,567],[508,590],[480,603],[440,590],[400,565],[388,545],[390,520],[408,497],[352,450],[330,395],[300,340],[265,317],[235,320],[215,290],[207,250],[225,232],[270,210],[300,190],[315,165]];
const rocks=[[357,315,8.5],[454,418,10.5]];
const inside=(x,y)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=poly[i],[d,e]=poly[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const seg=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1];let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1);t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const wall=p=>{let m=1e9;for(let i=0,j=poly.length-1;i<poly.length;j=i++)m=Math.min(m,seg(p,poly[j],poly[i]));return m*Y*(inside(...p)?1:-1)};
const rock=p=>Math.min(...rocks.map(r=>Math.hypot(p[0]-r[0],p[1]-r[1])*Y-r[2]));
const los=(a,b)=>Math.min(...rocks.map(r=>seg(r,a,b)*Y-r[2]));
export const slots=[[25,-25],[25,0],[25,25],[22,-70],[22,70]]; // 3 range behind, 1 healer per side; 0 = straight behind the boss
export const place=(B,ax,r,off)=>{const a=(ax+off)*Math.PI/180;return[B[0]+Math.cos(a)*r/Y,B[1]+Math.sin(a)*r/Y]};
export function score(B,ax,S=slots){ // returns min margins
 if(!inside(...B)||wall(B)<12)return null; // tank 7 yd + 5
 let w=99,l=99,run=99;for(const[r,o]of S){const p=place(B,ax,r,o);w=Math.min(w,wall(p),rock(p));l=Math.min(l,los(p,B));
  for(let d=r;d<=38;d+=1){const q=place(B,ax,d,o);run=Math.min(run,wall(q)+4,rock(q)+1)/* a run may touch the edge, not a rock */}}
 return{w,l,run,m:Math.min(w,l,run)}}
if(process.argv[2]=='run'){
 const best=[];for(let x=210;x<=600;x+=6)for(let y=145;y<=480;y+=6)for(let a=0;a<360;a+=10){const s=score([x,y],a);if(s&&s.m>=3)best.push({x,y,a,...s})}
 console.log('valid placements',best.length);
 const uniq={};for(const b of best){const k=b.x+','+b.y;if(!uniq[k]||uniq[k].m<b.m)uniq[k]=b}
 const U=Object.values(uniq);const D=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)*Y;
 const near=U.filter(u=>Math.hypot(u.x-396,u.y-240)*Y<14).sort((p,q)=>q.m-p.m).slice(0,6);console.log('near pull',near.map(n=>JSON.stringify(n,(k,v)=>typeof v=='number'?+v.toFixed(1):v)).join('\n'));
 console.log('boss-spot region x',Math.min(...U.map(u=>u.x)),Math.max(...U.map(u=>u.x)),'y',Math.min(...U.map(u=>u.y)),Math.max(...U.map(u=>u.y)),'count',U.length);
 // draft scale
 console.log('draft: px/yd', (Math.hypot(210,212)/Math.hypot(97,100)/Y).toFixed(2),'circle 143px =',(143/(Math.hypot(210,212)/Math.hypot(97,100)/Y)).toFixed(1),'yd');
 for(const[s,ang]of[[25,30]]){}
 const P=slots.map(([r,o])=>[r*Math.cos(o*Math.PI/180),r*Math.sin(o*Math.PI/180)]);let mm=99;P.forEach((a,i)=>P.forEach((b,j)=>{if(i<j)mm=Math.min(mm,Math.hypot(a[0]-b[0],a[1]-b[1]))}));console.log('min spacing ranged/healers',mm.toFixed(1));
 console.log('star spacing at 7.6yd',(2*7.6*Math.sin(Math.PI/5)).toFixed(1));
}
