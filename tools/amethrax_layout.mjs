// Amethrax: the layout, shared by amethrax_check.mjs and draw_amethrax.mjs. Yards, Warcraft Logs coordinates (y up).
// Stops: clockwise along the outer wall like the top kills, moved in so that the tank spot is on floor players really used (40 kills). deg: 0 = front (tank, wall side), + = right when you stand behind him = where the raid walks next.
export const STOPS=[[-1,818],[27,804],[44,775],[39,744],[15,720],[-18,716],[-46,732]];
export const CEN=[0,770];
export const PL=[['T','Tank',9,0],['T','Tank 2',9,75],['M','Melee',8,125],['M','Melee',8,150],['M','Melee',8,175],['H','Healer',22,180],['R','Range',26,162],['R','Range',26,144],['R','Range',26,126],['H','Healer',22,103]];
export const PILLARS=[[-43.7,803.9,14],[-8,758,12]];
// How far out players really stood (4+ of 40 kills), per direction from CEN in degrees (0 = east, 90 = north).
export const FLOOR={110:75,100:69,90:69,80:69,70:59,60:60,50:57,40:59,30:57,20:62,10:61,0:58,'-10':60,'-20':62,'-30':62,'-40':56,'-50':63,'-60':69,'-70':70,'-80':62,'-90':62,'-100':63,'-110':71,'-120':75,'-130':76,'-140':76};
export const toEdge=p=>{const a=Math.max(-130,Math.min(109.9,Math.atan2(p[1]-CEN[1],p[0]-CEN[0])*180/Math.PI)),l=Math.floor(a/10)*10;return(FLOOR[l]*(l+10-a)+FLOOR[l+10]*(a-l))/10-d(p,CEN)};
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const place=(s,r,deg)=>{const f=Math.atan2(s[1]-CEN[1],s[0]-CEN[0])-deg*Math.PI/180;return[s[0]+r*Math.cos(f),s[1]+r*Math.sin(f)]};
