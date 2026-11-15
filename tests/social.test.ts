import {it,expect} from 'vitest';
import {socialLinks} from '../src/data/social';
it('contains the seven supplied social profiles with the updated LinkedIn URL',()=>{expect(socialLinks).toHaveLength(7);expect(socialLinks.find(x=>x.id==='linkedin')?.url).toBe('https://www.linkedin.com/in/zaid-k-khalil/');expect(socialLinks.map(x=>x.id)).toEqual(['facebook','linkedin','x','instagram','youtube','tiktok','threads'])});
