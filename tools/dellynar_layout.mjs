// Del'lynar Songwood: the layout, shared by dellynar_check.mjs and draw_dellynar.mjs. Yards, boss at 0,0. x: - = melee side, + = range side. y: across the orb line.
// 'Tank' = the one who has him. 'Tank 2' = the other one, beside the boss, outside both orb lines.
export const PL=[['T','Tank',4,0],['T','Tank 2',0,6],['M','Melee',-5,0],['M','Melee',-4,1.5],['M','Melee',-6,1],['H','Healer',-10,0],['H','Healer',10,0],['R','Range',14,0],['R','Range',14,5],['R','Range',14,-5]];
// Where the tank is when the orb reaches him: 5 yd past the last soaker
export const OUT={melee:[-15,0],range:[19,0]};
// Room (Warcraft Logs map 3052006, yards): walls and middle. He starts at 91,983.
export const ROOM={x:[45,157],y:[926,1038],mid:[101,982],start:[91,983]};
// Sweep (log, 71 of 72 sweeps): he and 4 images in one row, columns 22 yd apart. Rows 43 and 21 yd before the middle, the middle, 22 behind it. Seconds after the first blast.
export const ROWS=[[-43,0],[-21,5],[1,7.5],[23,10]],BLAST=10,SAFE=45;
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
