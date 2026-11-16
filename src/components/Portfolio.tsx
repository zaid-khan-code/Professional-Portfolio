import {socialLinks} from "../data/social";
import {ContactIcon} from "./ContactIcon";
import {EducationFoundation} from "./EducationFoundation";
import { useState, useRef, useEffect } from "react";
import { defaults as d } from "../data/content";
import { headings, process } from "../data/presentation";
import { B } from "./Build";
import { Credentials, Career } from "./Timelines";
const technologies = [...new Set(d.projects.filter((project) => project.published).flatMap((project) => project.technologies))];

const ext = { target: "_blank", rel: "noopener noreferrer" };
type Project = (typeof d.projects)[number];
export function Portfolio({
  onProject,
  onReplay,
}: {
  onProject: (p: Project) => void;
  onReplay: () => void;
}) {
  const h = headings.personalized;
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const projects = d.projects.filter((p) => p.published);
  const filtered = projects.filter(
    (p) =>
      (category === "All" ||
        (category === "Full-stack"
          ? p.category.includes("Full-stack")
          : category === "Frontend"
            ? p.category.includes("Frontend")
            : Boolean(p.demoUrl))) &&
      `${p.name} ${p.description} ${p.technologies.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="portfolio">
      <header className="site-header" data-section="header">
        <B>
          <a className="wordmark" href="#home">
            ZAID<span>®</span>
          </a>
        </B>
        <nav
          className={menu ? "desktop-nav open" : "desktop-nav"}
          aria-label="Main navigation"
        >
          {[
            ["Work", "portfolio"],
            ["Credentials", "awards"],
            ["About", "about"],
            ["Journey", "experience"],
            ["Contact", "contact"],
          ].map(([name, id]) => (
            <B key={id}>
              <a href={"#" + id} onClick={() => setMenu(false)}>
                {name}
              </a>
            </B>
          ))}
        </nav>
        <B>
          <a href="#contact" className="header-contact">
            Let’s talk <em>↗</em>
          </a>
        </B>
        <button
          className="menu-toggle"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          Menu {menu ? "−" : "+"}
        </button>
      </header>
      <main>
        <section id="home" className="hero">
          <div className="hero-top">
            <B>
              <span className="accent">FULL-STACK / BACKEND DEVELOPER</span>
              <br />
              <span className="muted">
                CURRENTLY PURSUING CYBERSECURITY
              </span>
            </B>
            <B className="availability">● AVAILABLE FOR COLLABORATION</B>
          </div>
          <B className="hero-title display" type="STYLE_APPLY">
            PORTFOLIO
          </B>
          <B className="hero-portrait" type="IMAGE_REVEAL">
            <img
              src="/assets/portrait-gold-rim-v2.png"
              alt="Zaid Khan with laptop, microphone, flag and chair"
              fetchPriority="high"
            />
          </B>
          <div className="hero-intro">
            <B className="handwriting">Hello, I’m</B>
            <B>
              <h1 className="display">
                ZAID KHAN<span>.</span>
              </h1>
            </B>
            <B>
              <p className="hero-role">
                FULL-STACK DEVELOPER<br />
                CYBERSECURITY STUDENT
              </p>
            </B>
            <B className="hero-description">{d.hero.description}</B>
            <B type="RECTANGLE_DRAW">
              <a className="primary-link" href="#portfolio">
                Explore my work <span>↓</span>
              </a>
            </B>
            <B className="hero-location">⌖ KARACHI, PAKISTAN</B>
          </div>
          <div className="hero-side">
            {[
              [
                String(projects.length).padStart(2, "0"),
                "FEATURED APPLICATIONS",
              ],
              [
                String(
                  d.earlierWork.entries.filter((e) => e.published).length,
                ).padStart(2, "0"),
                "EARLIER BUILDS",
              ],
              [
                String(
                  d.certificates.entries.filter((e) => e.published).length,
                ).padStart(2, "0"),
                "CREDENTIALS & TRAINING",
              ],
            ].map(([value, label]) => (
              <div className="hero-stat" key={label}>
                <B className="display">{value}</B>
                <B>{label}</B>
              </div>
            ))}
            <div className="hero-cv-actions"><B type="RECTANGLE_DRAW"><a className="cv-button cv-button-primary" href={d.profile.resume} {...ext}>View CV <span aria-hidden="true">↗</span></a></B><B type="RECTANGLE_DRAW"><a className="cv-button cv-button-secondary" href={d.profile.resume} download="Zaid-Khan-CV.pdf">Download CV <span aria-hidden="true">↓</span></a></B></div>
          </div>
        </section>
        <section id="portfolio" className="work section">
          <Label left="01 / SELECTED WORK" />
          <B>
            <h2 className="work-title display">{h.work}</h2>
          </B>
          <div className="project-tools">
            <B className="micro">SELECTED APPLICATIONS</B>
            <div className="filters">
              {["All", "Full-stack", "Frontend", "Live app"].map((c) => (
                <B key={c} type="RECTANGLE_DRAW">
                  <button
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                </B>
              ))}
            </div>
            <B>
              <label className="search">
                Search{" "}
                <input
                  aria-label="Search projects"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search work…"
                />
              </label>
            </B>
          </div>
          <div className="project-grid">
            {filtered.map((p, i) => (
              <article className="project-card" key={p.name}>
                <B
                  type={i ? "DUPLICATE" : "RECTANGLE_DRAW"}
                  className="project-shell"
                >
                  <B type="IMAGE_REVEAL" className="project-media">
                    <img src={p.image} alt={p.imageAlt} loading="lazy" />
                    <span className="media-tag">{p.category}</span>
                    <button
                      aria-label={"View " + p.name}
                      onClick={() => onProject(p)}
                    >
                      ↗
                    </button>
                  </B>
                  <div className="project-info">
                    <B className="project-number">{p.number}</B>
                    <div>
                      <B>
                        <button
                          className="project-name"
                          onClick={() => onProject(p)}
                        >
                          {p.name}
                        </button>
                      </B>
                      <B className="micro muted">
                        {p.technologies.join(" / ") || "LIVE APPLICATION"} /
                        2026
                      </B>
                    </div>
                  </div>
                </B>
              </article>
            ))}
          </div>
          {!filtered.length && (
            <p className="empty">
              No matching projects. Try a different search or category.
            </p>
          )}
          <div className="technology-ticker">
            <B className="micro">BUILT WITH THE RIGHT TOOLS</B>
            <B className="technology-window" type="RECTANGLE_DRAW">
              <div className="technology-track" data-paused={tickerPaused}>
                {[false, true].map((duplicate) => (
                  <ul className="technology-list" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                    {technologies.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                ))}
              </div>
            </B>
            <button className="technology-toggle" type="button"
              aria-label={tickerPaused ? "Resume technology ticker" : "Pause technology ticker"}
              onClick={() => setTickerPaused(!tickerPaused)}>
              <span aria-hidden="true">{tickerPaused ? "▶" : "Ⅱ"}</span>
            </button>
          </div>
        </section>
        <Credentials />
        <section id="about" className="section about">
          <Label left="03 / BEHIND THE BUILDS" />
          <B>
            <h2 className="display about-heading">
              {h.about[0]}
              <br />
              <em>{h.about[1]}</em>
            </h2>
          </B>
          <B className="about-lead muted">{d.about.description}</B>
          <div className="about-columns">
            <EducationFoundation/>
            <div>
              <B className="micro column-title">
                FROM IDEA TO WORKING SOFTWARE
              </B>
              <div className="process">
                {process.map(([name, description], i) => (
                  <div className="process-step" key={name}>
                    <B className="process-node" type="RECTANGLE_DRAW">
                      0{i + 1}
                    </B>
                    <div>
                      <B className="micro">{name}</B>
                      <B className="muted">{description}</B>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <B type="RECTANGLE_DRAW" className="quote-panel">
              <B className="quote-mark">“</B>
              <B>
                <blockquote>
                  From the
                  <br />
                  first idea,
                  <br />
                  to the interface,
                  <br />
                  to the database.
                </blockquote>
              </B>
              <B className="signature">Zaid Khan</B>
              <B className="micro quote-footer">
                LET’S MAKE
                <br />
                THE NEXT BUILD COUNT. <span className="quote-code-mark" aria-hidden="true">&lt;/&gt;</span>
              </B>
            </B>
          </div>
        </section>
        <Career />
        <section id="additional" className="section additional">
          <Label left="05 / EARLIER WORK & SERVICES" />
          <B>
            <h2 className="display">
              SMALL BUILDS. <em>BIG LESSONS.</em>
            </h2>
          </B>
          <div className="earlier-grid">
            {d.earlierWork.entries
              .filter((x) => x.published)
              .map((e) => (
                <B className="earlier-item" type="RECTANGLE_DRAW" key={e.name}>
                  <B>
                    <a href={e.url} {...ext}>
                      {e.name} <em>↗</em>
                    </a>
                  </B>
                  <B className="muted">{e.description}</B>
                  <B className="micro accent">{e.technologies.join(" / ")}</B>
                </B>
              ))}
          </div>
          <div className="services-row">
            {d.services.entries.map((s) => (
              <B className="service" type="RECTANGLE_DRAW" key={s.name}>
                <B>
                  <h3>{s.name} ↗</h3>
                </B>
                <B className="muted">{s.description}</B>
              </B>
            ))}
          </div>
        </section>
        <section id="contact" className="section contact">
          <Label left="06 / YOUR NEXT IDEA" />
          <div className="contact-grid">
            <div>
              <B>
                <h2 className="display">
                  LET’S WORK
                  <br />
                  TOGETHER<span>.</span>
                </h2>
              </B>
              <B className="muted">
                Have a project you’d like to bring to life?
                <br />
                Let’s build something worth using.
              </B>
              <B>
                <a className="primary-link" href={"mailto:" + d.profile.email}>
                  START A CONVERSATION ↗
                </a>
              </B>
            </div>
            <div className="contact-methods">{[
{ id:'email',label:'Email',handle:d.profile.email,url:'mailto:'+d.profile.email },
{ id:'whatsapp',label:'Phone / WhatsApp',handle:d.profile.phone,url:d.profile.whatsapp },
{ id:'github',label:'GitHub',handle:'zaid-khan-code',url:d.profile.github },
...socialLinks,
{ id:'location',label:'Based in',handle:d.profile.location,url:'https://www.google.com/maps/search/Karachi' }
].map(item=><B className="contact-method" key={item.id}><a href={item.url} {...(item.url.startsWith('http')?ext:{})} aria-label={item.label+': '+item.handle}><span className={'contact-icon contact-icon-'+item.id}><ContactIcon name={item.id}/></span><span className="contact-copy"><small>{item.label}</small><span>{item.handle}</span></span><span className="contact-arrow" aria-hidden="true">↗</span></a></B>)}</div>
          </div>
          <footer>
            <B>
              <a className="wordmark" href="#home">
                ZAID<span>®</span>
              </a>
            </B>
            <B className="micro muted">
              © 2026 ZAID KHAN. EVERY BUILD HAS A PURPOSE.
            </B>
            <B>
              <button className="footer-replay" onClick={onReplay}>
                ↻ REPLAY CONSTRUCTION
              </button>
            </B>
          </footer>
        </section>
      </main>
    </div>
  );
}
function Label({ left, right = "" }: { left: string; right?: string }) {
  return (
    <div className="section-label">
      <B>{left}</B>
      <B>{right}</B>
    </div>
  );
}
export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    el?.showModal();
    return () => {
      el?.close();
      trigger?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="detail-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = ref.current.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
      aria-labelledby="detail-title"
    >
      <header className="dialog-header">
        <h2 id="detail-title" className="display">{project.name}</h2>
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close dialog"
          autoFocus
        >
          ✕
        </button>
      </header>
      <div className="dialog-content" tabIndex={0} role="region" aria-label="Project details">
        <img src={project.image} alt={project.imageAlt} />
        <p className="micro accent">{project.category}</p>
        <h3>Purpose</h3>
        <p>{project.purpose}</p>
        <h3>My contribution</h3>
        <p>{project.contribution}</p>
        <h3>Implemented workflows</h3>
        <ul>
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <h3>Architecture</h3>
        <p>{project.architecture}</p>
        {project.technologies.length > 0 && (
          <p className="muted">{project.technologies.join(" · ")}</p>
        )}
        <h3>Public demonstration</h3>
        <p>{project.demoNote}</p>
        <a
          className="primary-link"
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          EXPLORE LIVE DEMO ↗
        </a>
        {project.sourceUrl && (
          <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
            View permitted source ↗
          </a>
        )}
      </div>
    </dialog>
  );
}

