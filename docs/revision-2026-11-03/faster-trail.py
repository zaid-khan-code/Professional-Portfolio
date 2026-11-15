from pathlib import Path
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();s='import {trailSample,trailDuration} from "./DockingTrail";\n'+s
a=s.index('      for (const agent of this.agents) {',s.index('this.replayBuild=undefined;painter.docking=false;'))
b=s.index('      this.audio.tick("COMPLETE");',a)
s=s[:a]+'''      const rect=button.getBoundingClientRect();
      const target={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
      const trailStart={x:innerWidth*.48,y:innerHeight*.38};
      const origins=this.agents.map(agent=>({x:agent.x,y:agent.y}));
      this.agents.forEach(agent=>agent.docking=true);
      const gather={p:0};
      await this.tween(gather,{p:1,duration:.25/this.speed,ease:'power2.out',onUpdate:()=>{this.agents.forEach((agent,i)=>{const point=trailSample(0,i,trailStart,target);agent.x=origins[i].x+(point.x-origins[i].x)*gather.p;agent.y=origins[i].y+(point.y-origins[i].y)*gather.p})}});
      if(this.cancelled)return;
      const clock={time:0};
      await this.tween(clock,{time:trailDuration(this.agents.length),duration:trailDuration(this.agents.length)/this.speed,ease:'none',onUpdate:()=>{
        this.agents.forEach((agent,i)=>{if(agent.docked)return;const point=trailSample(clock.time,i,trailStart,target);agent.x=point.x;agent.y=point.y;agent.scale=point.scale;if(point.docked){agent.docked=true;agent.docking=false;this.docked++;this.audio.tick('DOCK');gsap.fromTo(button,{scale:1.05,borderColor:agent.color},{scale:1,duration:.08/this.speed,overwrite:true,clearProps:'transform,borderColor'});this.publish()}});
      }});
      if(this.cancelled)return;
'''+s[b:]
p.write_text(s)
