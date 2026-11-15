import { defaults as data } from './content.mjs';
const $ = selector => document.querySelector(selector);
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const external = 'target="_blank" rel="noopener noreferrer"';
const published = items => items.filter(item => item.published !== false);
const projects = published(data.projects);
$('#projects').innerHTML = projects.map((project, index) => `<article class="project-card"><div class="project-cover"><img src="${escape(project.image)}" alt="${escape(project.imageAlt)}" loading="lazy"><button data-project="${index}" aria-label="View ${escape(project.name)} details">↗</button></div><h3><span>0${index + 1}</span>${escape(project.name)}</h3><div class="project-meta"><span>${escape(project.category)}</span><span>${escape(project.technologies.join(' / '))}</span></div><p>${escape(project.description)}</p><div class="project-links"><a href="${escape(project.demoUrl)}" ${external}>EXPLORE LIVE DEMO ↗</a><button class="text-button" data-project="${index}">PROJECT DETAILS +</button></div></article>`).join('');
$('#bio').textContent = data.about.description;
$('#story').textContent = data.about.secondary;
$('#certificates').innerHTML = published(data.certificates.entries).map((item, index) => `<article><div class="row-top"><h3>${escape(item.name)}</h3><time>${escape(item.period)}</time></div><p>${escape(item.organization)}${item.credentialId ? ` · ${escape(item.credentialId)}` : ''}</p>${item.url ? `<a href="${escape(item.url)}" ${external}>VIEW CREDENTIAL ↗</a>` : '<p>Credential listed in portfolio</p>'}${item.description ? `<p>${escape(item.description)}</p>` : ''}</article>`).join('');
$('#experience').innerHTML = published(data.experience.entries).map(item => `<details><summary><h3>${escape(item.name)}</h3><time>${escape(item.period)}</time><p>${escape(item.organization)}</p></summary><p>${escape(item.description)}</p></details>`).join('');
$('#education').innerHTML = published(data.education.entries).map(item => `<article><div class="row-top"><h3>${escape(item.name)}</h3><time>${escape(item.period)}</time></div><p>${escape(item.organization)}</p>${item.description ? `<p>${escape(item.description)}</p>` : ''}</article>`).join('');
$('#services-list').innerHTML = published(data.services.entries).map((item,index) => `<article class="service"><h3><span>0${index + 1}</span>${escape(item.name)} ↗</h3><p>${escape(item.description)}</p></article>`).join('');
$('#earlier-work').innerHTML = published(data.earlierWork.entries).map(item => `<article class="earlier-card"><a href="${escape(item.url)}" ${external}>${escape(item.name)}<span>↗</span></a><p>${escape(item.description)}</p><small>${escape(item.technologies.join(' / '))}</small></article>`).join('');
const profile = data.profile;
const contacts = [ ['Email', `mailto:${profile.email}`, profile.email], ['LinkedIn', profile.linkedin, 'Let’s connect'], ['GitHub', profile.github, 'Explore the code'], ['WhatsApp', profile.whatsapp, 'Start a conversation'], ['Phone', `tel:${profile.phone.replace(/\s/g,'')}`, profile.phone], ['Earlier CV', profile.resume, 'From my earlier portfolio'] ];
$('#contact-links').innerHTML = contacts.map(([label,url,note]) => `<a href="${escape(url)}" ${url.startsWith('http') ? external : ''}>${escape(label)}<span>↗</span><small>${escape(note)}</small></a>`).join('');
const dialog = $('#project-dialog');
let opener;
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-project]');
  if (!trigger) return;
  opener = trigger;
  const project = projects[Number(trigger.dataset.project)];
  $('#project-details').innerHTML = `<img class="dialog-image" src="${escape(project.image)}" alt="${escape(project.imageAlt)}"><p class="eyebrow">${escape(project.category)}</p><h2 id="dialog-title">${escape(project.name)}</h2><p>${escape(project.description)}</p><ul>${project.features.map(feature => `<li>${escape(feature)}</li>`).join('')}</ul><p>${escape(project.technologies.join(' · '))}</p><p>${escape(project.demoNote)}</p>${project.saleNote ? `<p>${escape(project.saleNote)}</p>` : ''}<a class="button" href="${escape(project.demoUrl)}" ${external}>EXPLORE LIVE DEMO ↗</a>`;
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.showModal();
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close', () => opener?.focus());
const menu = $('.menu-button');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); $('nav').classList.toggle('open', open); menu.textContent = open ? 'Close −' : 'Menu +'; });
$('nav').addEventListener('click', event => { if (event.target.closest('a')) { menu.setAttribute('aria-expanded', 'false'); $('nav').classList.remove('open'); menu.textContent = 'Menu +'; } });
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
document.querySelectorAll('.section-heading,.project-card,.about-grid,.credentials-grid,.background-grid,.service,.earlier-card,.contact-grid').forEach(element => { element.classList.add('reveal'); observer.observe(element); });
// Independent cursor choreography. No code from the extension is used.
const stage = $('#cursor-stage');
const colors = ['#f04259','#f5e7ce','#b8b4e8','#88d4bd','#e7af6c','#e5c6df'];
const labels = ['layout','type','pixels','motion','details','build'];
let animation = 0;
let cleanupTimer;
let outlined = [];
function stopBuild() { cancelAnimationFrame(animation); clearTimeout(cleanupTimer); stage.replaceChildren(); outlined.forEach(node => node.classList.remove('build-outline')); outlined = []; }
function runBuild() {
  stopBuild();
  if (motion.matches) return;
  const count = innerWidth < 600 ? 4 : 6;
  const nodes = Array.from({ length: count }, (_, index) => { const node = document.createElement('div'); node.className = 'agent'; node.style.setProperty('--agent-color',colors[index]); node.innerHTML = `<svg viewBox="0 0 18 24"><path d="M1 1L16 14L9 15L6 22Z" fill="${colors[index]}" stroke="#101015" stroke-width="1.3"/></svg><span>${labels[index]}</span>`; stage.append(node); return node; });
  const targets = [...document.querySelectorAll('.hero-copy,.hero-type,.hero-photo,.hero-meta,.hero-bottom,.hero-side')];
  const start = performance.now();
  function frame(now) {
    const elapsed = (now - start) / 1000;
    nodes.forEach((node, index) => {
      const target = targets[index % targets.length];
      const rect = target.getBoundingClientRect();
      const t = Math.max(0, elapsed - index * .18);
      const phase = Math.min(t / 2, 1);
      const ease = 1 - Math.pow(1 - phase, 3);
      const orbitX = innerWidth * .5 + Math.cos(t * 2 + index) * 90;
      const orbitY = innerHeight * .45 + Math.sin(t * 2 + index) * 70;
      const goalX = Math.min(innerWidth - 90, Math.max(10, rect.left + rect.width * (.2 + .6 * ((Math.sin(t * 1.6 + index) + 1) / 2))));
      const goalY = Math.min(innerHeight - 70, Math.max(85, rect.top + rect.height * (.2 + .55 * ((Math.cos(t * 1.3 + index) + 1) / 2))));
      const x = orbitX + (goalX - orbitX) * ease;
      const y = orbitY + (goalY - orbitY) * ease;
      node.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.sin(t + index) * 9}deg)`;
      if (elapsed > 1.5 && elapsed < 4.8 && index < 3 && !outlined.includes(target)) { target.classList.add('build-outline'); outlined.push(target); }
      if (elapsed > 5) { node.style.opacity = '0'; target.classList.remove('build-outline'); }
    });
    if (elapsed < 6) animation = requestAnimationFrame(frame); else stopBuild();
  }
  animation = requestAnimationFrame(frame);
}
$('#replay').addEventListener('click', () => { window.scrollTo({ top:0, behavior:motion.matches ? 'instant':'smooth' }); cleanupTimer = setTimeout(runBuild, 300); });
motion.addEventListener('change', () => { if (motion.matches) stopBuild(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopBuild(); });
runBuild();
