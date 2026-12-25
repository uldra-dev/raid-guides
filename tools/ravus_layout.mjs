// Ravus and Darlissa: the layout, shared by ravus_check.mjs and draw_ravus.mjs. Yards, Warcraft Logs coordinates (y up). The door is at high x.
// Both boss spots are where the logs hold them (114,545 and 113,606 in most kills), moved in a few yards so the healers reach both tanks.
export const RAV=[114,546],DAR=[114,604],STEP=17; // STEP: how far a marked tank walks the boss toward the far wall
export const PL=[['T','Tank',114,541],['T','Tank 2',114,609],['M','Melee',109,550],['M','Melee',114,552],['M','Melee',119,550],
 ['R','Range',100,592],['R','Range',114,590],['R','Range',128,592],['H','Healer',102,575],['H','Healer',126,575]];
// where each group drops its pools, in order. Every group keeps to its own boss's half.
export const POOLS={melee:[[135,547],[133,563],[143,555]],range:[[139,583],[142,597],[146,588]],healer:[[148,576],[152,570]],far:[[80,575],[79,569]]};
export const GROUP={2:'melee',3:'melee',4:'melee',5:'far',6:'range',7:'range',8:'far',9:'healer'}; // index in PL -> group
export const WALL={x:[77,156],y:[538,612]}; // floor players stood on in 45 kills
export const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// where everybody stands after r Ravus moves and k Darlissa moves. Melee walk with Ravus, range half the way with Darlissa (after a second move they stand close to her), healers stay in the middle of both bosses.
export const moved=(r,k)=>{const s=n=>n?STEP+(n-1)*15:0,a=s(r),b=s(k);const P=PL.map(([t,n,x,y],i)=>{let p=[x,y];if(i==0)p=[x-a,y];if(i==1)p=[x-b,y];if(t=='M')p=r>1?[[80,551.5],[83,553],[87,551]][i-2]:[x-a,y];if(t=='R')p=k>1?[[86,592],[98,588],[110,594]][i-5]:[x-b/2,y];if(t=='H')p=[x-(a+b)/4,y];return{t,n:n+i,i,p}});return{P,R:[RAV[0]-a,RAV[1]],D:[DAR[0]-b,DAR[1]]}};
