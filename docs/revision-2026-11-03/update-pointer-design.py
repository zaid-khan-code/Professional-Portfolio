from pathlib import Path
from PIL import Image
root=Path('public/cursors');source=Image.open(root/'pointer.png').convert('RGBA')
for name,color in [('codex','#ef4151'),('claude','#CC785C'),('gemini','#9db7ff')]:
 rgb=tuple(int(color[i:i+2],16) for i in (1,3,5));out=source.copy()
 for y in range(out.height):
  for x in range(out.width):
   r,g,b,a=source.getpixel((x,y))
   if not a:continue
   # The CUR's light stroke becomes black; its dark interior receives the agent color.
   factor=max(0,min(1,(180-max(r,g,b))/149))
   out.putpixel((x,y),tuple(round(v*factor) for v in rgb)+(a,))
 out.save(root/f'pointer-{name}.png')
 assert out.getchannel('A').tobytes()==source.getchannel('A').tobytes()
 if name=='claude':
  assert any(p[:3]==rgb and p[3]==255 for p in out.getdata())
  assert any(p[:3]==(0,0,0) and p[3]==255 for p in out.getdata())
p=Path('src/animation/identities.ts');s=p.read_text();a=s.index('const identities:');b=s.index('export const agentIdentity',a)
s=s[:a]+'''const styles=[{name:'Codex Cursor',label:'Codex',color:'#ef4151',variant:'codex'},{name:'Claude',label:'Claude Code',color:'#CC785C',variant:'claude'},{name:'Anti-Gravity',label:'Gemini',color:'#9db7ff',variant:'gemini'}];
const identities:AgentIdentity[]=styles.map(style=>({...style,asset:`/cursors/pointer-${style.variant}.png`,width:48,height:48,hotspotX:metadata.hotspotX/metadata.width*48,hotspotY:metadata.hotspotY/metadata.height*48}));
'''+s[b:];p.write_text(s)
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();s='import {agentIdentity} from "./identities";\n'+s;s=s.replace('private cursorImage = new Image();','private cursorImages = new Map<string,HTMLImageElement>();');s=s.replace('this.cursorImage.src = "/cursors/pointer.png";','for(let i=0;i<3;i++){const src=agentIdentity(i).asset!;const image=new Image();image.src=src;this.cursorImages.set(src,image);}')
s=s.replace('document.fonts.ready,','document.fonts.ready,\n          ...[...this.cursorImages.values()].map(image=>image.decode().catch(()=>{})),')
s=s.replace('    const identity = a.identity;','    const identity = a.identity;\n    const cursorImage=identity.asset?this.cursorImages.get(identity.asset):undefined;');s=s.replace('this.cursorImage.complete','cursorImage?.complete').replace('this.cursorImage.naturalWidth','cursorImage.naturalWidth').replace('        this.cursorImage,','        cursorImage,')
p.write_text(s)
p=Path('tests/revision.test.ts');s=p.read_text().replace('"/cursors/pointer.png"','"/cursors/pointer-codex.png"');p.write_text(s)
