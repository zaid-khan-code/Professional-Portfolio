from pathlib import Path
from PIL import Image
root=Path('public/cursors');source=Image.open(root/'pointer.png').convert('RGBA')
for variant,fill in [('codex',(245,245,245)),('gemini',None)]:
 out=source.copy()
 for y in range(out.height):
  for x in range(out.width):
   r,g,b,a=source.getpixel((x,y))
   if not a:continue
   f=max(0,min(1,(180-max(r,g,b))/149))
   if fill:rgb=fill
   else:
    t=max(0,min(1,(x-12+y-28)/85));stops=[(66,133,244),(107,87,225),(184,113,210),(229,128,157)];q=t*(len(stops)-1);k=min(len(stops)-2,int(q));v=q-k;rgb=tuple(round(stops[k][i]*(1-v)+stops[k+1][i]*v) for i in range(3))
   out.putpixel((x,y),tuple(round(c*f) for c in rgb)+(a,))
 out.save(root/f'pointer-{variant}.png');assert out.getchannel('A').tobytes()==source.getchannel('A').tobytes()
p=Path('src/animation/identities.ts');s=p.read_text();s=s.replace('  name: string;','  kind:"codex"|"claude"|"gemini";\n  icon:string;\n  name: string;');a=s.index('const styles=');b=s.index('const identities:',a)
s=s[:a]+'''const styles=[{kind:'codex' as const,name:'Codex Cursor',label:'Codex',color:'#F5F5F5',variant:'codex',icon:'/agent-icons/openai.svg'},{kind:'claude' as const,name:'Claude',label:'Claude Code',color:'#CC785C',variant:'claude',icon:'/agent-icons/claude.svg'},{kind:'gemini' as const,name:'Anti-Gravity',label:'Gemini',color:'#9db7ff',variant:'gemini',icon:'/agent-icons/gemini.png'}];
'''+s[b:];p.write_text(s)
p=Path('src/animation/CursorAgent.ts');s=p.read_text();s='import {turnPointer} from "./PointerMotion";\n'+s;s=s.replace('  scale = 1;','  angle=0;\n  private sampledX=0;\n  private sampledY=0;\n  private headingVx=0;\n  private headingVy=0;\n  scale = 1;');s=s.replace('    this.y = height * 0.4 + Math.sin(id) * 60;','    this.y = height * 0.4 + Math.sin(id) * 60;\n    this.sampledX=this.x;this.sampledY=this.y;');a=s.index('  move(dt:');s=s[:a]+'''  orient(dt:number){if(dt<=0)return;const weight=1-Math.exp(-dt*14);this.headingVx+=((this.x-this.sampledX)/dt-this.headingVx)*weight;this.headingVy+=((this.y-this.sampledY)/dt-this.headingVy)*weight;this.sampledX=this.x;this.sampledY=this.y;this.angle=turnPointer(this.angle,this.headingVx,this.headingVy,dt,this.tool);}
'''+s[a:];p.write_text(s)
p=Path('src/animation/types.ts');s=p.read_text();s=s.replace('  error?: string;', '''  agentStates?:{id:number;kind:'codex'|'claude'|'gemini';label:string;status:'working'|'moving'|'idle'|'docked';tool:string}[];
  error?: string;''');p.write_text(s)
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();s=s.replace('private cursorImages = new Map<string,HTMLImageElement>();','private cursorImages = new Map<string,HTMLImageElement>();\n  private iconImages=new Map<string,HTMLImageElement>();');s=s.replace('this.cursorImages.set(src,image);','this.cursorImages.set(src,image);const iconSrc=agentIdentity(i).icon;const icon=new Image();icon.src=iconSrc;this.iconImages.set(iconSrc,icon);')
s=s.replace('      docked: this.docked,','''      docked: this.docked,
      agentStates:this.agents.map(a=>({id:a.id,kind:a.identity.kind,label:a.identity.label,status:a.docked?'docked':a.taskId?'working':a.docking||this.phase==='AUTO_TOURING'||this.phase==='RETURNING_TO_TOP'?'moving':'idle',tool:a.tool})),''')
s=s.replace('...this.cursorImages.values()', '...this.cursorImages.values(),...this.iconImages.values()')
s=s.replace('        this.drawCursor(agent);','        agent.orient(realDt);\n        this.drawCursor(agent);')
s=s.replace('    const identity = a.identity;', '    const identity = a.identity;\n    ctx.save();ctx.rotate(a.angle);')
s=s.replace('    if (a.tool === "TEXT_TYPE") {\n      ctx.fillRect', '    ctx.restore();\n    if (a.tool === "TEXT_TYPE") {\n      ctx.fillRect')
a=s.index('    ctx.font = "9px Manrope,Arial";',s.index('  private drawCursor'));b=s.index('    ctx.restore();\n  }',a)
s=s[:a]+'''    ctx.font='9px Manrope,Arial';
    const label=identity.label+' '+(Math.floor(a.id/3)+1);
    const width=ctx.measureText(label).width+35;
    const lx=Math.max(-a.x+4,Math.min(12,innerWidth-a.x-width-4));
    const ly=Math.max(-a.y+4,Math.min(24,innerHeight-a.y-42));
    const mono=identity.kind==='codex';
    if(identity.kind==='gemini'){const gradient=ctx.createLinearGradient(lx,ly,lx+width,ly+20);gradient.addColorStop(0,'#202c50');gradient.addColorStop(.5,'#302549');gradient.addColorStop(1,'#42243e');ctx.fillStyle=gradient}else ctx.fillStyle=mono?'#f4f4f4':'#30201c';
    ctx.beginPath();ctx.roundRect(lx,ly,width,22,4);ctx.fill();ctx.lineWidth=.8;ctx.strokeStyle=mono?'#151515':identity.color;ctx.stroke();
    const icon=this.iconImages.get(identity.icon);if(icon?.complete&&icon.naturalWidth)ctx.drawImage(icon,lx+5,ly+3,16,16);
    ctx.fillStyle=mono?'#111111':identity.kind==='claude'?'#f0c3b4':'#e2e6ff';ctx.fillText(label,lx+26,ly+15);
    if(a.taskId){ctx.font='7px monospace';ctx.fillStyle='#c6c2cb';ctx.fillText(a.tool.replace('_',' ').toLowerCase(),lx+3,ly+33);}
'''+s[b:];p.write_text(s)
