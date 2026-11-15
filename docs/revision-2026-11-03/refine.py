from pathlib import Path
p=Path('src/App.tsx');s=p.read_text();s=s.replace('const gesture=()=>{','const gesture=(event:Event)=>{if((event.target as Element)?.closest?.(".sound-control"))return;');s=s.replace('<button aria-label={soundLabel}', '<button className="sound-control" aria-label={soundLabel}');p.write_text(s)
p=Path('src/animation/SwarmEngine.ts');s=p.read_text();a=s.index('        } else if (task.type === "LINE_DRAW")');b=s.index('        } else if (task.type === "DUPLICATE")',a)
s=s[:a]+'''        } else if (task.type === "LINE_DRAW") {
          const vertical=h>w*2;tx=vertical?x:x+w*work;ty=vertical?y+h*work:clampedY;
          ctx.beginPath();ctx.moveTo(x,vertical?y:ty);ctx.lineTo(tx,ty);ctx.stroke();ctx.fillRect(x-2,(vertical?y:ty)-2,4,4);ctx.fillRect(tx-2,ty-2,4,4);
          if(!task.synthetic){task.node.style.visibility='visible';task.node.style.clipPath=vertical?`inset(0 0 ${(1-work)*100}% 0)`:`inset(0 ${(1-work)*100}% 0 0)`;}
'''+s[b:]
s=s.replace('    this.finaleTweens=[];',"    this.finaleTweens=[];\n    const replay=document.getElementById('replay-control');if(replay)gsap.set(replay,{clearProps:'transform,borderColor,clipPath'});")
p.write_text(s)
