// Umbrinoth: positions. Room in Warcraft Logs yards (map 3052005): x 391..503, y 1280..1391, entrance south.
export const ROOM={x0:391,x1:503,y0:1280,y1:1391};
// formation around the boss, boss at 0,0, raid in direction +y (the way he looks). First number: to the right when you look at the boss.
export const PL=[['T','Tank',0,7],['M','Melee',-4,12.5],['M','Melee',0,13],['M','Melee',4,12.5],['H','Healer',-6,17.5],['H','Healer',0,18],['H','Healer',6,17.5],['R','Range',-5.5,23],['R','Range',0,23],['R','Range',5.5,23]];
// two boss stops. dir = where he looks (unit vector), always to the middle of the room
export const STOPS=[{n:1,x:450,y:1371,dir:[0,-1]},{n:2,x:418,y:1331,dir:[1,0]}];
// Infernals: 4 marks at stop 1 (0:16 0:56 1:41 2:22), 8 at stop 2 (3:02 .. 7:55): five south, then three north
export const INF={1:[[487,1362],[487,1374],[487,1386],[475,1386]],2:[[428,1295],[416,1295],[440,1295],[404,1295],[452,1295],[430,1368],[418,1368],[442,1368]]};
export const DOORS={imps:[451,1391],guard:[503,1340],dogs:[391,1338]};
export const place=(s,[,,a,b])=>[s.x+s.dir[0]*b-s.dir[1]*a,s.y+s.dir[1]*b+s.dir[0]*a];
