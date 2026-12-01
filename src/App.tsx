import { useEffect, useRef, useState, type CSSProperties } from "react";
import Chart from "./survey/Chart";
import ContactForm from "./components/ContactForm";
import Walkthrough from "./components/Walkthrough";
import RoomScene from "./business/RoomScene";
import { sample, summarize } from "./survey/data";
import {
  experienceTools,
  portfolioProject,
  surveyProject,
  businessProject,
  profile,
  hubProject,
  transitProject,
  type Project,
} from "./content";

function Arrow() {
  return (
    <svg
      className="arrow-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ProjectDetails({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (project && element && !element.open) element.showModal();
    if (!project && element?.open) element.close();
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-detail-title"
      onCancel={onClose}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button, a[href], input, select, textarea, summary, [tabindex="0"]',
          ),
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            onClose();
        }
      }}
    >
      {project && (
        <>
          <div className="dialog-top">
            <span className="eyebrow">
              Case study · {project.category}
            </span>
            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close project details"
            >
              ×
            </button>
          </div>
          <h2 id="project-detail-title">{project.title}</h2>
          <p className="dialog-intro">{project.description}</p>
          <p className="case-study-context">
            {project.status === "In progress" ? "Ongoing application · " : project.demoUrl ? "Fictional demo · " : "Personal website · "}
            Built with AI coding assistance · {project.status}
          </p>
          {project.demoUrl && (
            <a className="text-button case-study-demo" href={project.demoUrl}>
              {project.status === "In progress" ? "Explore the current app" : "Try the demo"} <Arrow />
            </a>
          )}
          <div className="detail-block">
            <h3>The problem</h3>
            <p>{project.problem}</p>
            <p>
              <strong>For:</strong> {project.audience}
            </p>
          </div>
          <div className="detail-block">
            <h3>My role & AI assistance</h3>
            <p>{project.contribution}</p>
          </div>
          <div className="detail-block">
            <h3>Key decisions & limitations</h3>
            <p>{project.decisions}</p>
          </div>
          <div className="detail-block">
            <h3>What it does today</h3>
            <p>{project.result}</p>
          </div>
          <div className="detail-block">
            <h3>Try the workflow</h3>
            <ol>
              {project.walkthrough.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <details className="detail-block case-study-features">
            <summary>All features in this version</summary>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>
          <div className="detail-block">
            <h3>How it was checked</h3>
            <ul>
              {project.verification.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
            {project.demoUrl && project.status !== "In progress" && (
              <p className="case-study-testing-note">
                Automated AI checks use controlled responses. Live AI wording
                can vary; review suggestions before using them. The demos share
                a limited free AI allowance.
              </p>
            )}
          </div>
          <div className="tags">
            {project.technology.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          {project.sourceUrl && (
            <div className="project-links">
              <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                Source code ↗
              </a>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const hasContact = Boolean(profile.email || profile.linkedInUrl);
  const surveySummary = summarize(sample, "satisfaction");

  useEffect(() => {
    if (!selectedProject) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedProject]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#" className="wordmark" aria-label="us. — Uthman Salama, home">
          us<span>.</span>
        </a>
        <span className="header-name">
          Uthman Salama
          <br />
          <small>Independent portfolio</small>
        </span>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
        </button>
        <nav
          id="site-navigation"
          className={menuOpen ? "nav-open" : ""}
          aria-label="Main navigation"
        >
          {[
            ["Work", "#work"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ].map(([label, link]) => (
            <a key={link} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact">
            Let’s connect <Arrow />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-meta">
            <span className="eyebrow">Programme operations & digital systems</span>
            <span className="availability">
              <i />
              {profile.availability}
            </span>
          </div>
          <div className="hero-layout">
            <div>
              <h1 id="hero-heading">
                {profile.headline[0]}
                <br />
                {profile.headline[1]}
                <br />
                <span>{profile.headline[2]}</span>
              </h1>
              <p>{profile.introduction}</p>
              <p className="hero-experience">More than five years at Tech2Peace: programme delivery, community coordination and Airtable systems with 10,000+ records. <a href="#about">More about my experience <Arrow /></a></p>
              <a className="primary-link" href="#work">
                Explore my work{" "}
                <span className="arrow-down">
                  <Arrow />
                </span>
              </a>
            </div>
            <figure className="hero-art">
              <div className="phone" aria-hidden="true">
                <div className="phone-bar">Kufr Malik Transit</div>
                <div className="phone-card">
                  <div className="phone-row">
                    <strong>Driver route</strong>
                    <span className="phone-legend"><i className="live" />Live <i />Last seen</span>
                  </div>
                  <div className="phone-route">
                    <span className="van live" style={{ left: "24%" }}>4 seats</span>
                    <span className="van live" style={{ left: "62%", "--drop": "30px" } as CSSProperties}>Full</span>
                    <span className="van" style={{ left: "88%", "--drop": "60px" } as CSSProperties}>Last seen</span>
                    <div className="road">
                      {[0, 22.6, 37, 52.6, 75.6, 100].map((p) => <b key={p} style={{ left: `${p}%` }} />)}
                      <i className="live" style={{ left: "24%" }} />
                      <i className="live" style={{ left: "62%" }} />
                      <i style={{ left: "88%" }} />
                    </div>
                    <div className="phone-row phone-ends"><span>Kufr Malik</span><span>Ramallah</span></div>
                  </div>
                </div>
                <div className="phone-card">
                  <div className="phone-row">
                    <strong>Silwad · To Ramallah</strong>
                    <span className="phone-leaving">In 4 min</span>
                  </div>
                  <div className="road road-small">
                    {[0, 22.6, 37, 52.6, 75.6, 100].map((p) => <b key={p} style={{ left: `${p}%` }} />)}
                    <i className="live" style={{ left: "24%" }} />
                  </div>
                  <p>4 seats available</p>
                  <div className="phone-actions"><span className="call">Call</span><span>WhatsApp</span></div>
                </div>
              </div>
              <figcaption>Kufr Malik Transit, the phone app I’m building for Android and iPhone. Sample data.</figcaption>
            </figure>
          </div>
          <div className="hero-footer">
            <span>Based in Ramallah, Palestine</span>
            <span>
              Scroll to explore{" "}
              <span className="arrow-down">
                <Arrow />
              </span>
            </span>
          </div>
        </section>

        <section
          id="work"
          className="section work-section"
          aria-labelledby="work-heading"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 id="work-heading">
                A place for things
                <br />
                that work.
              </h2>
            </div>
            <p>
              Working websites, data tools, and AI workflows.{" "}
              <br />
              Try a demo or read the decisions behind the build.
            </p>
          </div>
          <article id="project-transit" className="featured-project transit-feature">
            <div className="transit-feature-visual">
              <span className="eyebrow">Currently building · Community transport</span>
              <div className="transit-route" aria-hidden="true">
                <div className="transit-scene-heading"><span className="eyebrow">Village to city</span><span className="transit-edition">The daily route</span></div>
                <svg className="transit-landscape" viewBox="0 0 500 330" fill="none">
                  <circle cx="389" cy="64" r="36" fill="#d9deab" />
                  <path d="M0 160Q90 64 208 145T500 116V330H0Z" fill="#d7dfc6" />
                  <path d="M0 212Q120 115 258 195T500 158V330H0Z" fill="#becbad" />
                  <path d="M0 277Q151 172 305 248T500 223V330H0Z" fill="#a2b392" />
                  <path d="M74 145C64 223 278 115 301 200S399 246 435 191" stroke="#f4f3ed" strokeWidth="20" strokeLinecap="round" />
                  <path d="M74 145C64 223 278 115 301 200S399 246 435 191" stroke="#657851" strokeWidth="2" strokeDasharray="5 8" />
                  <g fill="#f4f3ed" stroke="#637653" strokeWidth="2"><path d="M49 111V92L64 81L79 92V111Z" /><path d="M80 111V98H101V111Z" /><path d="M405 164V132H422V164M425 164V118H443V164M447 164V140H462V164" /></g>
                  <g fill="#243c31" stroke="#f4f3ed" strokeWidth="4"><circle cx="74" cy="145" r="7"/><circle cx="435" cy="191" r="7"/></g>
                  <g transform="translate(218 163) rotate(-10)"><rect width="49" height="27" rx="7" fill="#243c31"/><path d="M8 5H34L41 15H8Z" fill="#dceaaf"/><circle cx="12" cy="28" r="5" fill="#243c31"/><circle cx="38" cy="28" r="5" fill="#243c31"/></g>
                </svg>
                <span className="transit-stop transit-stop-origin">Kufr Malik<small>Start of the route</small></span>
                <span className="transit-stop transit-stop-destination">Ramallah<small>Al-Mawqif station</small></span>
                <div className="transit-app-peek"><div><span className="transit-app-icon">↗</span><span>Kufr Malik Transit<small>كفر مالك · رام الله</small></span></div><p>Live seats and<br/>driver locations.</p><span className="transit-app-action">Route & driver directory</span></div>
              </div>
              <span className="transit-preview-note">Concept illustration · Arabic & English · Android & iPhone</span>
            </div>
            <div className="featured-copy">
              <div className="project-meta"><span>{transitProject.category}</span><span className="status"><i />In progress</span></div>
              <h3>{transitProject.title}</h3>
              <p>{transitProject.description}</p>
              <div className="tags"><span>Arabic & English</span><span>Android & iPhone app</span></div>
              {transitProject.demoUrl && <a className="text-button" href={transitProject.demoUrl}>Explore the current app <Arrow /></a>}
              <button className="text-button survey-details-button" aria-label={`Read case study: ${transitProject.title}`} onClick={() => setSelectedProject(transitProject)}>Read case study <Arrow /></button>
            </div>
          </article>
          <article
            id="project-survey"
            className="featured-project survey-feature"
          >
            <div className="survey-feature-visual">
              <span className="eyebrow">Working demo · Fictional sample</span>
              <div className="survey-feature-screen" aria-hidden="true">
                <div className="survey-preview-heading">
                  <strong>Survey Insights Studio</strong>
                  <span>{sample.length} fictional responses</span>
                </div>
                <p>Session satisfaction</p>
                <Chart summary={surveySummary} />
                <span>
                  {surveySummary.answered} answered · {surveySummary.missing}{" "}
                  missing · Mean {surveySummary.mean?.toFixed(2) ?? "—"} / 5
                </span>
              </div>
            </div>
            <div className="featured-copy">
              <div className="project-meta">
                <span>{surveyProject.category}</span>
                <span className="status">
                  <i />
                  {surveyProject.status}
                </span>
              </div>
              <h3>{surveyProject.title}</h3>
              <p>{surveyProject.description}</p>
              <div className="tags">
                <span>CSV → charts → AI themes</span>
                <span>Source-linked findings</span>
              </div>
              <a className="text-button" href="survey/">
                Try the live demo <Arrow />
              </a>
              <button
                className="text-button survey-details-button"
                aria-label={`Read case study: ${surveyProject.title}`}
                onClick={() => setSelectedProject(surveyProject)}
              >
                Read case study <Arrow />
              </button>
            </div>
          </article>
          <article
            id="project-business"
            className="featured-project business-feature"
          >
            <div className="business-feature-visual">
              <span className="eyebrow">Working demo · Fictional business</span>
              <div className="business-feature-scene" aria-hidden="true">
                <div>
                  <strong>FORM & FIELD</strong>
                  <span>Thoughtful spaces. Everyday living.</span>
                </div>
                <RoomScene variant="nook" />
              </div>
            </div>
            <div className="featured-copy">
              <div className="project-meta">
                <span>{businessProject.category}</span>
                <span className="status">
                  <i />
                  {businessProject.status}
                </span>
              </div>
              <h3>{businessProject.title}</h3>
              <p>{businessProject.description}</p>
              <div className="tags">
                <span>AI service guide</span>
                <span>Fixed-rule estimates</span>
              </div>
              <a className="text-button" href="business/">
                Try Form & Field <Arrow />
              </a>
              <button
                className="text-button survey-details-button"
                aria-label={`Read case study: ${businessProject.title}`}
                onClick={() => setSelectedProject(businessProject)}
              >
                Read case study <Arrow />
              </button>
            </div>
          </article>
          <div className="more-work" aria-labelledby="more-work-heading">
            <h3 id="more-work-heading">More work</h3>
            <div className="more-work-grid">
              {[hubProject, portfolioProject].map(project => (
                <article id={`project-${project.id}`} className="more-work-card" key={project.id}>
                  <div className="project-meta"><span>{project.category}</span><span className="status">{project.status}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="more-work-actions">
                    {project.demoUrl && <a className="text-button" href={project.demoUrl}>Try the Project Hub <Arrow /></a>}
                    <button className="text-button" aria-label={`Read case study: ${project.title}`} onClick={() => setSelectedProject(project)}>Read case study <Arrow /></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <Walkthrough />
        </section>

        <section
          id="about"
          className="section about-section"
          aria-labelledby="about-heading"
        >
          <div className="about-art" aria-hidden="true">
            <div className="about-monogram">
              us<span>.</span>
            </div>
            <div className="about-sticker">
              Curious by nature.
              <br />
              Practical by choice.
              <Arrow />
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">About</span>
            <h2 id="about-heading">Hi, I’m Uthman.</h2>
            <p className="about-lead">
              Programme coordination, practical systems and clear follow-through.
            </p>
            <p>
              From May 2021 to September 2026, I worked at Tech2Peace across
              programme delivery, technical learning, community coordination,
              digital systems, donor reporting and resource development.
            </p>
            <div className="experience-summary">
              <span className="eyebrow">Tech2Peace · 2021–2026</span>
              <h3>Tech &amp; Community Coordinator, Resource Development</h3>
              <p>
                Coordinated 20+ residential seminars and approximately 40 alumni
                events annually. Independently consolidated scattered records
                into a linked Airtable database with 10,000+ records and 700+
                alumni, and connected application forms, interview scheduling
                and recurring email workflows.
              </p>
            </div>
            <p>
              My work also covered technical courses, instructor coordination
              and hackathons, programme budgets, grant applications and donor
              reporting. I worked with the CEO on resource development,
              contributing to more than EUR 60,000 in secured funding.
            </p>
            <p>
              Today, I’m extending that experience through independent
              AI-assisted web projects. These demonstrate my approach to useful
              workflows and interface design; they are separate from my
              professional work at Tech2Peace.
            </p>
            <p>
              B.A. in Computer Science, minor in Media &amp; TV — Al-Quds Bard
              College, 2014–2018.
            </p>
            <div
              className="tool-list"
              aria-label="Tools I have experience with"
            >
              {experienceTools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <p className="languages">Spanish — Native · English — C2 (EF SET 74/100) · Arabic — Intermediate spoken, basic written</p>
            <p className="about-note">
              All projects here are independent. Organizational systems, data,
              and materials remain private; this portfolio does not imply an
              endorsement.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-heading"
        >
          <div className="contact-overview">
            <div>
              <span className="eyebrow">Contact</span>
              <h2 id="contact-heading">
                Good work starts
                <br />
                with a conversation.
              </h2>
              <p>
                Based in Ramallah, Palestine, and available immediately for remote
                roles in programme operations and digital systems. From February
                2027, working hours can be agreed around my master’s studies.
              </p>
            </div>
            <div className="contact-actions">
              {hasContact ? (
                <>
                  {profile.email && (
                    <a className="contact-link" href="#enquiry-heading">
                      Send a message <Arrow />
                    </a>
                  )}
                  {profile.linkedInUrl && (
                    <a
                      className="contact-secondary"
                      href={profile.linkedInUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Connect on LinkedIn <Arrow />
                    </a>
                  )}
                </>
              ) : (
                <div className="contact-pending">
                  <span className="contact-mark" aria-hidden="true">
                    <Arrow />
                  </span>
                  <strong>Contact details coming soon</strong>
                  <p>
                    This portfolio is taking shape.
                    <br />A direct way to reach me will be added here.
                  </p>
                </div>
              )}
              <a className="contact-secondary" href={`mailto:${profile.email}`}>Email me directly <Arrow /></a>
              {profile.githubUrl && (
                <a
                  className="contact-secondary"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow />
                </a>
              )}
              {profile.cvUrl && (
                <>
                <a className="contact-secondary" href={profile.cvUrl} target="_blank" rel="noreferrer">
                  View my CV (PDF) <Arrow />
                </a>
                <a className="contact-secondary" href={profile.cvUrl} download>
                  Download my CV <Arrow />
                </a>
                </>
              )}
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#" aria-label="us. — Back to top">
          us<span>.</span>
        </a>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Made with curiosity & AI assistance.</span>
        <a href="#">Back to top ↑</a>
      </footer>
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
