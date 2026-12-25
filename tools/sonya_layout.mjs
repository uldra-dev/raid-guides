// Sonya Darkhallow: the layout, shared by sonya_check.mjs and draw_sonya.mjs. Yards, Warcraft Logs coordinates (y up), map 3052008.
// Room: middle at C. On the statue side (north) the floor reaches 52 yards from the middle, on the other side only 36 (nobody stood further out in 40+ fights).
export const C=[447.7,1043.2],STATUES=[[402.5,1068.7],[492,1068.6]];
export const wall=deg=>{const a=((deg%360)+360)%360;return a>200&&a<343?36:52}; // floor edge, seen from the middle
export const STEP=16,EXTRA=13,POOL=8,BLAST=10; // run per blast; EXTRA: how much further along the wall the tank takes her when the light is back; pool: people burned up to 8 yd from its middle (log); blast 10 yd (log)
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ring=deg=>wall(deg)-8; // she stands 8 yards off the wall, the tank between her and the wall
export const at=deg=>[C[0]+ring(deg)*Math.cos(deg*Math.PI/180),C[1]+ring(deg)*Math.sin(deg*Math.PI/180)];
// the walk: start left of the statues, clockwise along the wall (wall on your left hand), one step = STEP yards in a straight line
export const next=(deg,step=STEP)=>{const p=at(deg);let a=deg;while(d(at(a),p)<step)a-=.25;return a};
export const START=178;
export const walk=(step=STEP)=>{let a=START;const stops=[a],pools=[];for(let k=0;k<3;k++){for(let i=0;i<3;i++){pools.push(at(a));a=next(a,step)}a=next(a,EXTRA);stops.push(a)}return{stops,pools}}; // stops: light 1, light 2, light 3, Avatar
// people around her. x = along the wall (minus = the side we came from, where the last pool is), y = toward the wall
export const PL=[['T','Tank',0,4],['T','Tank 2',7.5,1],['M','Melee',-1.5,-4],['M','Melee',0,-5.5],['M','Melee',1.5,-4],
 ['R','Range',-14,-22.5],['R','Range',0,-25],['R','Range',14,-22.5],['H','Healer',-13.8,-9.5],['H','Healer',16,-9]];
export const place=(deg,[x,y])=>{const p=at(deg),r=deg*Math.PI/180;const out=[Math.cos(r),Math.sin(r)],cw=[Math.sin(r),-Math.cos(r)];return[p[0]+out[0]*y+cw[0]*x,p[1]+out[1]*y+cw[1]*x]};
