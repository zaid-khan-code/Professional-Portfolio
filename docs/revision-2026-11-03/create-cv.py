import json, pathlib, html, shutil
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet,ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import pymupdf
root=pathlib.Path(r'C:\Surely-Portfolio\projects\portfolio-noir');out=pathlib.Path(r'C:\Users\zaidb\Documents\Codex\2026-10-02\x20-okay-here-is-the-thing\outputs');out.mkdir(exist_ok=True)
d=json.loads((root/'docs/revision-2026-11-03/content-revised.json').read_text(encoding='utf-8'))
for name,file in [('Arial','arial.ttf'),('Arial-Bold','arialbd.ttf')]:pdfmetrics.registerFont(TTFont(name,str(pathlib.Path('C:/Windows/Fonts')/file)))
styles=getSampleStyleSheet();styles.add(ParagraphStyle(name='NameCV',fontName='Arial-Bold',fontSize=22,leading=26,spaceAfter=7));styles.add(ParagraphStyle(name='RoleCV',fontName='Arial',fontSize=11,leading=15,spaceAfter=8));styles.add(ParagraphStyle(name='HCV',fontName='Arial-Bold',fontSize=12,leading=16,spaceBefore=17,spaceAfter=9,textColor=colors.HexColor('#172b42'),keepWithNext=True));styles.add(ParagraphStyle(name='EntryCV',fontName='Arial-Bold',fontSize=10.5,leading=15,spaceBefore=9,spaceAfter=4,keepWithNext=True));styles.add(ParagraphStyle(name='BodyCV',fontName='Arial',fontSize=10,leading=14,spaceAfter=6));styles.add(ParagraphStyle(name='SmallCV',fontName='Arial',fontSize=9,leading=12,spaceAfter=5))
story=[];md=[]
def add(text,style='BodyCV'):
 story.append(Paragraph(text,styles[style]));md.append(text.replace('<br/>','\n'))
def esc(t):return html.escape(t)
def heading(t):add(t,'HCV')
def entry(e):
 add(esc(e['name'])+' | '+esc(e['organization']),'EntryCV');add(esc(e['period']),'SmallCV')
 for line in e['description'].split('\n'):
  if line.strip():add(esc(line.strip().lstrip('•').strip()))
def link(url,label):return '<a href="'+esc(url)+'" color="#144e80">'+esc(label)+'</a>'
add('MUHAMMAD ZAID KHAN','NameCV');add('Full-Stack Developer | Backend Developer | Cybersecurity Learner','RoleCV');add('Karachi, Pakistan | '+link('mailto:'+d['profile']['email'],d['profile']['email'])+' | '+esc(d['profile']['phone']),'SmallCV');add(link(d['profile']['linkedin'],'LinkedIn: zaid-khan-profile')+' | '+link(d['profile']['github'],'GitHub: zaid-khan-code'),'SmallCV')
heading('PROFESSIONAL SUMMARY');add('Junior Full-Stack Developer with professional development experience at ESSPL across an internship (November 2025–April 2026) and a continuing developer role (May 2026–present). Builds web interfaces, backend APIs and relational data workflows using React, TypeScript, Node.js, Express and PostgreSQL. Works with senior-engineer feedback, testing and AI-assisted development. Developing a further foundation in cybersecurity and networking.')
heading('TECHNICAL SKILLS')
for text in ['Languages: JavaScript (ES6+), TypeScript, HTML5, CSS3.','Frontend: React, Next.js, Tailwind CSS, shadcn/ui, Radix UI, Vite, responsive interfaces.','Backend and data: Node.js, Express, REST APIs, PostgreSQL, Prisma ORM, schema migrations, Firebase Firestore; basic MongoDB.','Identity and testing: JWT, bcrypt, RBAC, NextAuth.js, Google OAuth 2.0, Vitest, Playwright, ESLint.','Delivery tools: Git, GitHub, GitHub Actions, Vercel, Bun; AI-assisted prototyping, debugging and implementation review.']:add(text)
heading('ENGINEERING EXPERIENCE')
for name in ['Junior Full-Stack Developer','Full-Stack Developer Intern']:entry(next(e for e in d['experience']['entries'] if e['name']==name))
story.append(PageBreak());md.append('\n--- PAGE 2 ---\n');heading('SELECTED PROJECTS')
for p in d['projects'][:3]:
 name=p['name']+(' — Construction Management System' if p['number']=='02' else ' — Employee Management System' if p['number']=='01' else ' — Workshop Management')
 add(esc(name),'EntryCV');add(link(p['demoUrl'],'Live demo: '+p['demoUrl']),'SmallCV');add(esc(p['purpose']));add('<b>Contribution:</b> '+esc(p['contribution'] if p['number']!='03' else 'Built a workshop-management application covering operational and financial workflows.'));add('<b>Implementation:</b> '+esc(p['architecture'] if p['number']!='03' else 'Workshop application interface with vehicle, vendor, service and accounting workflows. Backend source is private.'));add('<b>Workflows:</b> '+esc('; '.join(p['features']))+'.');add('<b>Demo scope:</b> '+esc(p['demoNote'] if p['number']!='03' else 'Public workshop demonstration; backend source is not published.'))
add('LearnHub — Learning Management System','EntryCV');add('Next.js, React, TypeScript, PostgreSQL, Prisma ORM, NextAuth.js. Developed within a six-person team. Contributed to a multi-role LMS with authentication, protected routes, course publishing, progress tracking, REST APIs and relational models.')
story.append(PageBreak());md.append('\n--- PAGE 3 ---\n');heading('ADDITIONAL EXPERIENCE')
for name in ['Founder','Class Representative and Student Guide','Lead Generation Executive']:entry(next(e for e in d['experience']['entries'] if e['name']==name))
heading('CREDENTIALS & PROFESSIONAL TRAINING')
for c in sorted(d['certificates']['entries'],key=lambda x:x['issueDate'],reverse=True):
 title=link(c['url'],c['name']) if c['url'] else esc(c['name']);add(title+' | '+esc(c['organization']),'EntryCV');add(esc(c['kind']+' · '+c['period'])+(' | ID: '+esc(c['credentialId']) if c['credentialId'] else ''),'SmallCV')
heading('EDUCATION')
for e in d['education']['entries']:
 add(esc(e['name'])+' | '+esc(e['organization']),'EntryCV');add(esc(e['period'])+(' · '+esc(e['description']) if e['description'] and 'Grade:' not in e['description'] else ''),'SmallCV')
def footer(canvas,doc):
 canvas.saveState();canvas.setFont('Arial',8);canvas.setFillColor(colors.HexColor('#666666'));canvas.drawString(42,25,'Muhammad Zaid Khan | Updated November 2026');canvas.drawRightString(553,25,str(doc.page));canvas.restoreState()
pdf=out/'Zaid-Khan-CV-2026-11.pdf';SimpleDocTemplate(str(pdf),pagesize=(595.28,841.89),rightMargin=42,leftMargin=42,topMargin=36,bottomMargin=42,title='Muhammad Zaid Khan — CV',author='Muhammad Zaid Khan').build(story,onFirstPage=footer,onLaterPages=footer)
(out/'Zaid-Khan-CV-2026-11.md').write_text('# Muhammad Zaid Khan — editable CV source\n\n'+'\n\n'.join(md),encoding='utf-8')
(root/'public/cv').mkdir(exist_ok=True);shutil.copy2(pdf,root/'public/cv'/pdf.name)
doc=pymupdf.open(pdf);print('CV pages:',len(doc),'links:',sum(len(p.get_links()) for p in doc));
for i,page in enumerate(doc):page.get_pixmap(matrix=pymupdf.Matrix(1.3,1.3)).save(str(root/f'docs/revision-2026-11-03/cv-page-{i+1}.png'))
(root/'docs/revision-2026-11-03/cv-extracted.txt').write_text('\n'.join(p.get_text() for p in doc),encoding='utf-8')

