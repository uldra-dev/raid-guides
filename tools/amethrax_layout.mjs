// Amethrax: the layout, shared by amethrax_check.mjs and draw_amethrax.mjs. Yards, Warcraft Logs coordinates (y up).
// Stops = where top kills park him (28 kills, 2-2-3-3), clockwise. deg: 0 = front (tank, wall side), + = right when you stand behind him = where the raid walks next.
export const STOPS=[[-3,827],[25,814],[46,787],[48,756],[36,728],[8,713],[-26,717]];
export const CEN=[0,770];
export const PL=[['T','Tank',10,0],['T','Tank 2',9,75],['M','Melee',8,125],['M','Melee',8,150],['M','Melee',8,175],['H','Healer',22,180],['R','Range',26,162],['R','Range',26,144],['R','Range',26,126],['H','Healer',22,103]];
export const PILLARS=[[-43.7,803.9,14],[-8,758,12]];
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const place=(s,r,deg)=>{const f=Math.atan2(s[1]-CEN[1],s[0]-CEN[0])-deg*Math.PI/180;return[s[0]+r*Math.cos(f),s[1]+r*Math.sin(f)]};
