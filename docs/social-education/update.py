from pathlib import Path
p=Path('src/components/Portfolio.tsx');s=p.read_text(encoding='utf-8-sig');s='import {socialLinks} from "../data/social";\nimport {ContactIcon} from "./ContactIcon";\nimport {EducationFoundation} from "./EducationFoundation";\n'+s
a=s.index('          <div className="hero-bottom">');b=s.index('        </section>',a);s=s[:a]+s[b:]
a=s.index('            <div>\n              <B className="micro column-title">EDUCATION');b=s.index('            <div>\n              <B className="micro column-title">',a+30);s=s[:a]+'            <EducationFoundation/>\n'+s[b:]
s=s.replace('THE NEXT BUILD COUNT. <span>✳</span>','THE NEXT BUILD COUNT. <span className="quote-code-mark" aria-hidden="true">&lt;/&gt;</span>')
a=s.index('            <div className="contact-methods">');b=s.index('          </div>\n          <footer>',a)
s=s[:a]+'''            <div className="contact-methods">{[
{ id:'email',label:'Email',handle:d.profile.email,url:'mailto:'+d.profile.email },
{ id:'whatsapp',label:'Phone / WhatsApp',handle:d.profile.phone,url:d.profile.whatsapp },
{ id:'github',label:'GitHub',handle:'zaid-khan-code',url:d.profile.github },
...socialLinks,
{ id:'location',label:'Based in',handle:d.profile.location,url:'https://www.google.com/maps/search/Karachi' }
].map(item=><B className="contact-method" key={item.id}><a href={item.url} {...(item.url.startsWith('http')?ext:{})} aria-label={item.label+': '+item.handle}><span className={'contact-icon contact-icon-'+item.id}><ContactIcon name={item.id}/></span><span className="contact-copy"><small>{item.label}</small><span>{item.handle}</span></span><span className="contact-arrow" aria-hidden="true">↗</span></a></B>)}</div>
'''+s[b:];p.write_text(s,encoding='utf-8')
p=Path('src/data/content.ts');s=p.read_text(encoding='utf-8-sig').replace('https://www.linkedin.com/in/zaid-khan-profile/','https://www.linkedin.com/in/zaid-k-khalil/');p.write_text(s,encoding='utf-8')
p=Path('src/animation/SwarmEngine.ts');s=p.read_text(encoding='utf-8');s=s.replace('  private last = 0;','  private last = 0;\n  private introStarted=0;');s=s.replace('      this.last = performance.now();','      this.last = performance.now();\n      this.introStarted=this.last;');s=s.replace('await this.delay(850);','await this.delay(1000);');s=s.replace('        if (!agent.taskId && !agent.docking) {','''        if(this.phase==='SWARM_INTRO'){
          const t=(now-this.introStarted)/1000*Math.PI*2+agent.id/this.agents.length*Math.PI*2;
          const radius=Math.min(innerWidth*.25,125);
          agent.x=innerWidth*.5+Math.cos(t)*radius;agent.y=innerHeight*.44+Math.sin(t)*radius;
        }else if (!agent.taskId && !agent.docking) {''');s=s.replace('        if (!agent.taskId && !agent.docking)\n          agent.move', '        if (!agent.taskId && !agent.docking&&this.phase!=="SWARM_INTRO")\n          agent.move');p.write_text(s,encoding='utf-8')
p=Path('src/App.tsx');s=p.read_text(encoding='utf-8-sig');s=s.replace('      {!live && (','      {snapshot.phase==="SWARM_INTRO"&&<div className="swarm-loading" role="status"><strong>Preparing the canvas</strong><span>Your portfolio is taking shape</span></div>}\n      {!live && (');p.write_text(s,encoding='utf-8')
