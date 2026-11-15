from pathlib import Path
p=Path('src/animation/CursorAgent.ts');s=p.read_text();s=s.replace('this.identity = agentIdentity(id);','this.identity = agentIdentity(id);\n    this.color = this.identity.color;');p.write_text(s)
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();s=s.replace('  private docked = 0;', '  private docked = 0;\n  private replayBuild?: {rect:DOMRect;p:number};')
a=s.index('      await this.tween(\n        button,');b=s.index('      for (const agent of this.agents)',a)
s=s[:a]+'''      const replayRect=button.getBoundingClientRect();
      const painter=this.agents[0];painter.docking=true;
      const from={x:painter.x,y:painter.y},approach={p:0};
      await this.tween(approach,{p:1,duration:.35/this.speed,onUpdate:()=>{painter.x=from.x+(replayRect.left-from.x)*approach.p;painter.y=from.y+(replayRect.top-from.y)*approach.p}});
      if(this.cancelled)return;
      const draw={p:0};this.replayBuild={rect:replayRect,p:0};
      await this.tween(draw,{p:1,duration:.55/this.speed,ease:'none',onUpdate:()=>{if(!this.replayBuild)return;this.replayBuild.p=draw.p;painter.x=replayRect.left+replayRect.width*draw.p;painter.y=replayRect.top+replayRect.height*draw.p;button.style.clipPath=`inset(0 ${(1-draw.p)*100}% 0 0)`}});
      this.replayBuild=undefined;painter.docking=false;
'''+s[b:]
s=s.replace('      for (const agent of this.agents) {\n        if (agent.docked)', '''      if(this.replayBuild){const {rect,p}=this.replayBuild;ctx.strokeStyle=this.agents[0].color;ctx.strokeRect(rect.left,rect.top,rect.width*p,rect.height*p);}
      for (const agent of this.agents) {
        if (agent.docked)''')
s=s.replace('    this.active = [];','    this.active = [];\n    this.replayBuild=undefined;')
p.write_text(s)
