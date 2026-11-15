export const defaults = {
  profile: { name: 'Zaid Khan', initials: 'ZK', role: 'Full-stack developer', location: 'Karachi, Pakistan', email: 'zaid.k.khalil468@gmail.com', linkedin: 'https://www.linkedin.com/in/zaid-khan-profile/', logo: '/assets/surely-white.jpg', brand: 'Surely', availability: 'Open to opportunities & project enquiries' },
  navigation: { projects: 'Selected work', about: 'About', background: 'Background', contact: 'Let’s talk' },
  hero: { eyebrow: 'DEVELOPER · PRODUCT BUILDER', title: 'Practical ideas.\nWorking software.', description: 'I’m Zaid, a full-stack developer building web applications that make everyday work a little simpler.', primary: 'Explore my work', secondary: 'Get in touch', note: 'From the interface to the database.' },
  work: { eyebrow: 'SELECTED WORK', title: 'Built to be used.', description: 'A collection of business applications and interfaces. Open a live demo and take a look around.', demoLabel: 'Explore demo', featuresLabel: 'Inside the project', emptyMessage: 'New projects are on the way.' },
  projects: [
    { name: 'EMS by Surely', number: '01', category: 'Full-stack application', title: 'A clearer view of your people.', description: 'Employee records and everyday HR workflows, together in one workspace.', technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL'], features: ['Employee profiles & records', 'Attendance tracking', 'Leave requests & approvals', 'Role-based dashboards', 'Announcements & audit history'], demoUrl: 'https://ems-by-surely.vercel.app/login', demoNote: 'Fictional data. Five demo roles available on the login page.', image: '', coverLabel: 'PEOPLE OPERATIONS', coverCaption: 'One workspace. Every HR workflow.', accent: 'green', saleNote: 'Available for purchase & customization', published: true },
    { name: 'CMS by Surely', number: '02', category: 'Frontend application', title: 'Keep your construction books in order.', description: 'A construction workspace for vendors, materials, sites, receipts and payments.', technologies: ['React', 'TypeScript', 'Vite'], features: ['Site & vendor records', 'Materials & receipt management', 'Payments & monthly ledgers', 'Spending dashboard', 'Reports & PDF exports'], demoUrl: 'https://cms-by-surely.vercel.app/', demoNote: 'Fictional data. Changes are saved locally in your browser.', image: '/assets/construction.jpg', coverLabel: 'CONSTRUCTION WORKSPACE', coverCaption: 'Sites, suppliers & every rupee.', accent: 'amber', saleNote: 'Frontend available for purchase & customization', published: true },
    { name: 'Khatahub', number: '03', category: 'Live application', title: 'Khatahub, ready to explore.', description: 'Another application in my portfolio. Try the existing live demo to explore its workflows.', technologies: [], features: [], demoUrl: 'https://khatahub-zeta.vercel.app/', demoNote: 'Demo password: onepiece', image: '', coverLabel: 'KHATAHUB', coverCaption: 'Explore the live application.', accent: 'blue', saleNote: '', published: true },
    { name: 'LearnHub', number: '04', category: 'Learning project', title: 'Learning, brought together.', description: 'Project details will be added once the demo is ready.', technologies: [], features: [], demoUrl: '', demoNote: '', image: '', coverLabel: 'LEARNHUB', coverCaption: '', accent: 'green', saleNote: '', published: false }
  ],
  about: { eyebrow: 'ABOUT ME', title: 'I build both sides\nof the experience.', description: 'I’m Muhammad Zaid Khan Khalil, a web developer based in Karachi. I work on frontend interfaces, backend APIs and databases, turning business workflows into clear, usable software.', secondary: 'I started learning to code during school after a family member suggested I try it. YouTube tutorials led to my first projects, and building things became a habit. I enjoy learning new technologies and sharing what I learn with others.', locationLabel: 'BASED IN', focusLabel: 'FOCUS', focus: 'Useful software. Clear interfaces.' },
  experience: { eyebrow: 'EXPERIENCE', title: 'Work & collaboration.', entries: [
    { name: 'Founder', organization: 'Atlas by Surely · Self-employed', period: 'June 2026 – Present', description: 'Sindh, Pakistan · Remote. Founded a freelancing platform focused on verified work delivery and freelancer portfolio growth. Developed product strategy and system design, and conducted user research to improve marketplace operations.', published: true },
    { name: 'Junior Full-Stack Developer', organization: 'ESSPL (Electronic Safety and Security Private Limited)', period: 'May 2026 – Present', description: 'Karachi, Pakistan\n\n• Contribute to internal ERP and project-management software across frontend interfaces, backend APIs, business workflows, and relational data structures.\n\n• Translate evolving requirements into implementation tasks, debug application issues, review AI-assisted code, and iterate features with senior-engineer guidance.\n\n• Work with React/TypeScript, Node.js/Express, PostgreSQL, authentication, RBAC, Git, testing, and deployment workflows in ongoing development.', published: true },
    { name: 'Full-Stack Developer Intern', organization: 'ESSPL (Electronic Safety and Security Private Limited)', period: 'November 2025 – April 2026', description: 'Karachi, Pakistan\n\n• Architected and developed HR Management System backend modules using Node.js, Express.js, PostgreSQL, JWT, and bcrypt across employee, attendance, leave, shift, and job workflows.\n\n• Designed normalized PostgreSQL schemas and migrations; built REST APIs with three-tier RBAC for super_admin, HR, and employee roles.\n\n• Developed EMS Studio with React.js, TypeScript, Tailwind CSS, shadcn/ui, Vitest, and Playwright; collaborated through sprint planning and code reviews.', published: true },
    { name: 'Class Representative and Student Guide', organization: 'Saylani Mass I.T Training (S.M.I.T) · Part-time', period: 'November 2025 – June 2026', description: 'Hybrid. Supported my batch with class updates, coordinated announcements and group discussions, and communicated student concerns to instructors.', published: true },
    { name: 'Lead Generation Executive', organization: 'Globium Clouds', period: 'April 2025 – May 2025', description: 'Chat lead generation.', published: true }
  ] },
  education: { eyebrow: 'EDUCATION', title: 'A foundation in computer science.', entries: [
    { name: 'Computer Science', organization: 'Saylani Mass I.T Training (S.M.I.T)', period: 'March 2025 – Present', description: 'MERN Stack Development.', published: true },
    { name: 'Computational Science', organization: 'Government Degree College', period: 'August 2025 – Present', description: '', published: true },
    { name: 'Matric, Computer Science', organization: 'Scholar School System', period: 'April 2020 – April 2025', description: 'Grade: C.', published: true }
  ] },
  certificates: { eyebrow: 'CERTIFICATES & TRAINING', title: 'Learning along the way.', linkLabel: 'View credential', entries: [
    { name: 'Foundations of Cybersecurity', organization: 'Google', period: 'September 2026', status: 'Issued', credentialId: 'NS2BDW0OCEMG', description: '', url: 'https://www.coursera.org/account/accomplishments/records/NS2BDW0OCEMG', image: '', published: true },
    { name: 'Network Architecture Fundamentals', organization: 'Cisco Networking Academy', period: 'September 2026', status: 'Issued', credentialId: 'HL5SIHB365L9', description: '', url: 'https://www.coursera.org/account/accomplishments/records/HL5SIHB365L9', image: '', published: true },
    { name: 'Saylani Mass I.T Training Diploma', organization: 'Saylani Mass I.T Training (S.M.I.T)', period: 'June 2026', status: 'Issued', credentialId: '', description: '', url: '', image: '', published: true },
    { name: 'CSS Essentials', organization: 'Cisco Networking Academy', period: 'December 2025', status: 'Issued', credentialId: '', description: '', url: 'https://www.credly.com/badges/c425ceba-6d23-4a79-8aa7-f63b0b0c0673', image: '', published: true },
    { name: 'JavaScript Essentials', organization: 'Cisco Networking Academy', period: 'December 2025', status: 'Issued', credentialId: '9124b8b3-3758-42cf-a367-adb256c2e181', description: 'Expires May 2036.', url: 'https://www.credly.com/badges/9124b8b3-3758-42cf-a367-adb256c2e181/public_url', image: '', published: true },
    { name: 'HTML Essentials', organization: 'Cisco Networking Academy', period: 'December 2025', status: 'Issued', credentialId: '6f3a1ddd-2303-45d7-bd43-bbb6fe508920', description: 'Expires August 2035.', url: 'https://www.credly.com/badges/6f3a1ddd-2303-45d7-bd43-bbb6fe508920/public_url', image: '', published: true },
    { name: 'Web Development', organization: 'SZABIST ZABTech iTVE', period: 'March 2024', status: 'Issued', credentialId: '00987', description: '', url: '', image: '', published: true }
  ] },
  services: { eyebrow: 'HOW I CAN HELP', title: 'Build. Improve. Maintain.', entries: [
    { name: 'Web development', description: 'Responsive interfaces and web applications shaped around the work you need to do.', published: true },
    { name: 'Maintenance', description: 'Updates and improvements to existing websites and application interfaces.', published: true }
  ] },
  earlierWork: { eyebrow: 'EARLIER WORK', title: 'Where I started.', description: 'Smaller frontend projects, experiments and learning exercises from my earlier portfolio.', linkLabel: 'Open project', entries: [
    { name: 'The Social Network', category: 'Hackathon · Frontend', description: 'A social interface with sign-up, posts, deletion and likes, using browser local storage rather than a backend.', technologies: ['HTML', 'Tailwind CSS', 'JavaScript', 'Local storage'], url: 'https://hackthon-zaid-project.web.app/', published: true },
    { name: 'Sell-In', category: 'Ecommerce learning project', description: 'A listings application with sign-up, login, product ads and image uploads using Firebase Authentication and Firestore.', technologies: ['JavaScript', 'Tailwind CSS', 'Firebase', 'Firestore'], url: 'https://sellin-code.web.app/', published: true },
    { name: 'Rock-Paper-Scissors', category: 'Browser game', description: 'An interactive game with handcrafted JavaScript logic and an AI-assisted interface.', technologies: ['HTML', 'CSS', 'JavaScript'], url: 'https://rock-paper-scissors-a.netlify.app/', published: true },
    { name: 'Head Tail', category: 'Browser game', description: 'A coin-flip game with real-time results, animations and result tracking. Interface developed with AI assistance.', technologies: ['HTML', 'CSS', 'JavaScript'], url: 'https://head-tail-a.netlify.app/', published: true },
    { name: 'Netflix UI Clone', category: 'Interface exercise', description: 'A responsive HTML and CSS recreation made as a learning exercise, with no affiliation to Netflix.', technologies: ['HTML', 'CSS'], url: 'https://solo-dev-clone.netlify.app/', published: true },
    { name: 'Devago UI Clone', category: 'Interface exercise', description: 'A responsive layout and starter interface built using HTML and CSS.', technologies: ['HTML', 'CSS'], url: 'https://devago-solo-dev.netlify.app/', published: true },
    { name: 'Earlier Portfolio', category: 'AI-assisted experiment', description: 'An earlier personal website generated with AI assistance, used to explore portfolio layouts and presentation.', technologies: ['HTML', 'CSS', 'JavaScript'], url: 'https://my-portfolio-codes.netlify.app/', published: true }
  ] },
  contact: { eyebrow: 'WHAT’S NEXT?', title: 'Have something\nin mind?', description: 'For development opportunities, software enquiries or a project you’d like to discuss, get in touch.', emailLabel: 'Send an email', linkedinLabel: 'Find me on LinkedIn' },
  footer: { line: 'Designed around the work.', copyright: 'Zaid Khan · Surely', topLabel: 'Back to top' }
};
defaults.profile.fullName = 'Muhammad Zaid Khan Khalil';
defaults.profile.phone = '+92 3213809914';
defaults.profile.whatsapp = 'https://api.whatsapp.com/send/?phone=923213809914';
defaults.profile.github = 'https://github.com/zaid-khan-code';
defaults.profile.resume = 'https://zaid-khan-code.web.app/Assets/Resume/zaid-khan-cv.pdf';
defaults.contact.phoneLabel = 'Call me';
defaults.contact.whatsappLabel = 'WhatsApp';
defaults.contact.githubLabel = 'GitHub';
defaults.contact.resumeLabel = 'View CV from my earlier portfolio';

defaults.hero.firstLine = 'Zaid';
defaults.hero.secondLine = 'Khan';
defaults.hero.italicWord = 'builds';
defaults.hero.thirdLine = 'Software';
defaults.hero.portrait = '/assets/surely-white.jpg';
defaults.hero.portraitAlt = 'Surely brand mark. Replace this image with your portrait in the admin editor.';
defaults.hero.badges = [
  {label:'Currently',value:'ESSPL'},
  {label:'Building',value:'Surely'},
  {label:'Based in',value:'Karachi ↗'}
];
defaults.hero.stats = [
  {value:'03',label:'Featured projects'},
  {value:'07',label:'Earlier projects'},
  {value:'07',label:'Certificates & training'},
  {value:'2025',label:'Started professional work'}
];
defaults.presentation = {
  enableAnimations:true,
  marquee:['React','Next.js','PostgreSQL','Supabase','Surely'],
  principles:[{name:'Useful software',description:'Applications shaped around everyday business workflows.'},{name:'From interface to database',description:'Frontend experiences backed by clear APIs and structured data.'},{name:'Always building',description:'Learning through projects, feedback and iteration.'}],
  showEarlierWork:true,showEducation:true,showCertificates:true,showServices:true,
  workTitle:'Selected work',workItalic:'Built to be used.',experienceTitle:'Work & collaboration',experienceItalic:'The journey so far.',
  contactFirst:'Let’s build',contactItalic:'something',contactLast:'together.',
  lightBackground:'#F1EDE2',lightAccent:'#719000',lightOrange:'#E8480C',darkBackground:'#0D0D0E',darkAccent:'#C6F135',darkOrange:'#FF5A1F'
};
defaults.projects.forEach(project=>{project.imageAlt=`${project.name} cover`;});
for(const [index,name] of ['ems','cms','khatahub'].entries()){
  defaults.projects[index].image=`/assets/reel/${name}-preview.webp`;
  defaults.projects[index].imageAlt=`${defaults.projects[index].name} live demo dashboard`;
}
defaults.projects[2].description='A workshop workspace for vehicles, vendors, receivables, payables and expenses.';
defaults.projects[2].features=['Vehicle and vendor records','Workshop service history','Receivables and payables','Expense tracking','Financial reports'];
defaults.reel = {
  accent:'#FFB020',paper:'#EFE6D2',ink:'#0D0C0A',
  logoImage:'/assets/reel/surely-mark.png',depthImage:'/assets/reel/surely-depth.png',
  enable3D:true,enablePinnedScenes:true,
  openingLabel:'Opening',premiseLabel:'The premise',servicesLabel:'Title cards',experienceLabel:'Back story',workLabel:'The reel',educationLabel:'Education',certificatesLabel:'Credentials',earlierLabel:'Earlier takes',contactLabel:'End credits',
  heroTake:'Take 01',heroRoll:'A',scrollCue:'Scroll to play the reel',
  serviceWords:['Build.','Improve.','Maintain.'],
  creditsTitle:'A Zaid Khan production',creditsNameLabel:'Portfolio by',creditsRoleLabel:'Currently',creditsBrandLabel:'Building',creditsLocationLabel:'On location',creditsAvailabilityLabel:'Open to',
  closingTitle:'The end.',closingNote:'Every good project starts with a conversation.',
  menuLabel:'Menu',closeMenuLabel:'Close',projectLinkLabel:'Explore live demo',
  contactCredit:'Made with intent. Built to be used.'
};
