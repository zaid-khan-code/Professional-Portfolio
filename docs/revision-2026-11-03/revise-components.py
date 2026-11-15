from pathlib import Path
p=Path('src/components/Portfolio.tsx');s=p.read_text(encoding='utf-8-sig');start=s.index('export const B =');end=s.index('const ext =');s=s[:start]+"import {B} from './Build';\nimport {Credentials,Career} from './Timelines';\n"+s[end:];s=s.replace('useEffect, type ReactNode','useEffect').replace('headings, process, milestones, type Mode','headings, process')
a=s.index('export function Portfolio(');b=s.index('  const projects =',a)
s=s[:a]+'''export function Portfolio({onProject,onReplay}:{onProject:(p:Project)=>void;onReplay:()=>void}) {
 const h=headings.personalized;
 const [category,setCategory]=useState('All');
 const [query,setQuery]=useState('');
 const [menu,setMenu]=useState(false);
'''+s[b:]
s=s.replace('            ? p.category.includes("Frontend")','            ? p.category.includes("Frontend")')
a=s.index('        <section id="awards"');b=s.index('        <section id="about"',a);s=s[:a]+'        <Credentials/>\n'+s[b:]
a=s.index('        <section id="experience"');b=s.index('        <section id="additional"',a);s=s[:a]+'        <Career/>\n'+s[b:]
a=s.index('          <div className="hero-bottom">');b=s.index('        </section>',a)
s=s[:a]+'''          <div className="hero-bottom"><B><a href={d.profile.resume} target="_blank" rel="noopener noreferrer">VIEW CV ↗</a></B><B><a href="#portfolio">SCROLL TO DISCOVER ↓</a></B><B><a href={d.profile.resume} download>DOWNLOAD CV ↓</a></B></div>
'''+s[b:]
a=s.index('            <B type="RECTANGLE_DRAW">\n              <button className="media-panel"');b=s.index('          </div>\n          <footer>',a);s=s[:a]+s[b:]
a=s.index('      {mode === "reference"');b=s.index('    </div>\n  );',a);s=s[:a]+s[b:]
s=s.replace('02 / BEHIND THE BUILDS','03 / BEHIND THE BUILDS').replace('04 / YOUR NEXT IDEA','06 / YOUR NEXT IDEA').replace('EARLIER WORK / THE BUILDING BLOCKS','05 / EARLIER WORK & SERVICES').replace('↓ EARLIER CV ↗','↓ VIEW CV ↗')
s=s.replace('String(projects.length).padStart(2, "0")','String(projects.length).padStart(2, "0")').replace('["07", "EARLIER BUILDS"]','[String(d.earlierWork.entries.filter(e=>e.published).length).padStart(2,"0"), "EARLIER BUILDS"]').replace('["07", "CREDENTIALS & TRAINING"]','[String(d.certificates.entries.filter(e=>e.published).length).padStart(2,"0"), "CREDENTIALS & TRAINING"]')
a=s.index('export function MediaDialog');s=s[:a]+'''export function ProjectDialog({project,onClose}:{project:Project;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=ref.current;const trigger=document.activeElement as HTMLElement|null;el?.showModal();return()=>{el?.close();trigger?.focus()}},[]);
 return <dialog ref={ref} className="detail-dialog" onCancel={onClose} onClick={e=>{if(e.target===ref.current){const r=ref.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose()}}} aria-labelledby="detail-title"><div className="dialog-content"><button className="dialog-close" onClick={onClose} aria-label="Close dialog">✕</button><img src={project.image} alt={project.imageAlt}/><p className="micro accent">{project.category}</p><h2 id="detail-title" className="display">{project.name}</h2><h3>Purpose</h3><p>{project.purpose}</p><h3>My contribution</h3><p>{project.contribution}</p><h3>Implemented workflows</h3><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul><h3>Architecture</h3><p>{project.architecture}</p>{project.technologies.length>0&&<p className="muted">{project.technologies.join(' · ')}</p>}<h3>Public demonstration</h3><p>{project.demoNote}</p><a className="primary-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">EXPLORE LIVE DEMO ↗</a>{project.sourceUrl&&<a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">View permitted source ↗</a>}</div></dialog>
}
'''
p.write_text(s,encoding='utf-8')
