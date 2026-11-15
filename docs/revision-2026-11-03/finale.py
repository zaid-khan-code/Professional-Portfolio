from pathlib import Path
p=Path('src/animation/CursorAgent.ts');s=p.read_text().replace('  docked=false;','  docked=false;\n  docking=false;');p.write_text(s)
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();s="import {gsap} from 'gsap';\n"+s
s=s.replace('  private tasks: Blueprint[] = [];', '''  private cursorImage=new Image();
  private finaleTweens:gsap.core.Tween[]=[];
  private docked=0;
  private tasks: Blueprint[] = [];''')
s=s.replace('    this.ctx = ctx;',"    this.ctx = ctx;\n    this.cursorImage.src='/cursors/pointer.png';")
s=s.replace('      agents: this.agents.length,','      agents: this.agents.length-this.docked,\n      docked:this.docked,')
s=s.replace('this.phase === "FINALIZING"','this.phase === "FINALIZING"')
a=s.index('      this.state("FINALIZING");');b=s.index('    } catch (error)',a)
s=s[:a]+'''      this.state("RETURNING_TO_TOP");
      this.audio.tick('AUTO_TOURING');
      await this.tour.moveTo(0,this.speed);
      if(this.cancelled)return;
      this.state('DOCKING_TO_REPLAY');
      await this.delay(80);
      const button=document.getElementById('replay-control');
      if(!button)throw Error('Replay destination unavailable');
      await this.tween(button,{clipPath:'inset(0 0% 0 0)',duration:.5/this.speed},{clipPath:'inset(0 100% 0 0)'});
      for(const agent of this.agents){
        if(this.cancelled)return;
        const rect=button.getBoundingClientRect();
        const start={x:agent.x,y:agent.y};const target={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
        const curve={x:(start.x+target.x)/2+Math.min(120,innerWidth*.15),y:Math.max(60,Math.min(start.y,target.y)-130)};
        const travel={p:0};agent.docking=true;
        await this.tween(travel,{p:1,duration:.7/this.speed,ease:'power2.inOut',onUpdate:()=>{const t=travel.p;agent.x=(1-t)*(1-t)*start.x+2*(1-t)*t*curve.x+t*t*target.x;agent.y=(1-t)*(1-t)*start.y+2*(1-t)*t*curve.y+t*t*target.y;}});
        if(this.cancelled)return;
        this.audio.tick('DOCK');
        gsap.fromTo(button,{scale:1,borderColor:agent.color},{scale:1.1,borderColor:agent.color,duration:.12/this.speed,yoyo:true,repeat:1,clearProps:'transform,borderColor'});
        await this.tween(agent,{scale:0,duration:.22/this.speed,ease:'back.in(1.5)'});
        agent.docked=true;agent.docking=false;this.docked++;this.publish();
      }
      this.audio.tick('COMPLETE');
      if(!this.cancelled)this.finish();
'''+s[b:]
s=s.replace('      for (const agent of this.agents) {\n        if (!agent.taskId) {','      for (const agent of this.agents) {\n        if(agent.docked)continue;\n        if (!agent.taskId && !agent.docking) {')
s=s.replace('if (!agent.taskId) agent.move(realDt, this.agents, false);','if (!agent.taskId&&!agent.docking) agent.move(realDt, this.agents, false);')
s=s.replace('    ctx.translate(a.x, a.y);','    ctx.translate(a.x, a.y);\n    ctx.scale(a.scale,a.scale);')
s=s.replace('    ctx.fillStyle = a.color;\n    ctx.lineWidth = 1.3;\n    if (a.tool', '''    ctx.fillStyle = a.color;
    ctx.lineWidth = 1.3;
    const identity=a.identity;
    if(identity.asset&&this.cursorImage.complete&&this.cursorImage.naturalWidth){ctx.drawImage(this.cursorImage,-identity.hotspotX,-identity.hotspotY,identity.width,identity.height)}
    else {ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(15,12);ctx.lineTo(8,14);ctx.lineTo(5,22);ctx.closePath();ctx.fill();ctx.stroke();}
    if (a.tool''')
# Existing tool branch also draws a vector pointer; retain crosshair/ibeam overlays but remove redundant pointer branch.
a=s.index('    } else {\n      ctx.beginPath();',s.index('  private drawCursor'));b=s.index('    if (a.taskId)',a)
s=s[:a]+'    }\n'+s[b:]
a=s.index('    if (a.taskId)',s.index('  private drawCursor'));b=s.index('    ctx.restore();',a)
s=s[:a]+'''    ctx.font='9px Manrope,Arial';
    const label=identity.label+(a.id>=3?' '+(Math.floor(a.id/3)+1):'');
    const width=ctx.measureText(label).width+10;
    const lx=Math.max(-a.x+4,Math.min(12,innerWidth-a.x-width-4));
    ctx.fillStyle=a.color;ctx.fillRect(lx,24,width,17);ctx.fillStyle='#090909';ctx.fillText(label,lx+5,36);
    if(a.taskId){ctx.font='7px monospace';ctx.fillStyle='#dedade';ctx.fillText(a.tool.replace('_',' ').toLowerCase(),lx,51)}
'''+s[b:]
s=s.replace('    this.tour.stop();','    this.tour.stop();\n    this.finaleTweens.forEach(t=>t.kill());\n    this.finaleTweens=[];\n    this.viewport.scrollTop=0;')
s=s.replace('      error: reason,','      error: reason,\n      docked:this.docked,')
a=s.index('  finish(reason?: string)')
s=s[:a]+'''  private tween(target:gsap.TweenTarget,vars:gsap.TweenVars,from?:gsap.TweenVars){return new Promise<void>(resolve=>{const config={...vars,onComplete:resolve,onInterrupt:resolve};const tween=from?gsap.fromTo(target,from,config):gsap.to(target,config);this.finaleTweens.push(tween)})}
'''+s[a:]
p.write_text(s)
