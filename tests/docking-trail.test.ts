import {it,expect} from 'vitest';
import {trailSample,TRAIL_LAG,trailDuration} from '../src/animation/DockingTrail';
it('keeps consecutive cursors on the same path with a short time gap',()=>{const start={x:200,y:200},end={x:900,y:700};const lead=trailSample(.5,0,start,end),follower=trailSample(.5+TRAIL_LAG,1,start,end);expect(follower.x).toBeCloseTo(lead.x);expect(follower.y).toBeCloseTo(lead.y);expect(trailDuration(12)).toBeLessThan(2);expect(trailSample(trailDuration(12),11,start,end).docked).toBe(true)});
