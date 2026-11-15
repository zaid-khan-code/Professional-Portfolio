export const TRAIL_LAG=.055;
const TRAVEL=.85,SHRINK=.12;
export const trailDuration=(count:number)=>TRAVEL+Math.max(0,count-1)*TRAIL_LAG+SHRINK+.001;
export function trailSample(time:number,index:number,start:{x:number;y:number},end:{x:number;y:number}){
 const age=time-index*TRAIL_LAG,t=Math.min(1,age/TRAVEL);const control={x:start.x+(end.x-start.x)*.62,y:Math.max(40,start.y-100)};
 return {x:(1-t)**2*start.x+2*(1-t)*t*control.x+t*t*end.x,y:(1-t)**2*start.y+2*(1-t)*t*control.y+t*t*end.y,scale:Math.max(0,1-Math.max(0,age-TRAVEL)/SHRINK),docked:age>=TRAVEL+SHRINK};
}
