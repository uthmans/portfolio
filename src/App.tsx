import { useEffect, useRef, useState } from "react";
import Chart from "./survey/Chart";
import { sample, summarize } from "./survey/data";
import {
  airtableProject,
  helpAreas,
  makeProject,
  programmeProject,
  recruitmentProject,
  statusFlow,
  surveyProject,
  toolGroups,
  profile,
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
              {project.status === "Case study" ? project.category : `Case study · ${project.category}`}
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
          {project.context && <p className="case-study-context">{project.context}</p>}
          {project.media && <p className="case-study-context">{project.media}</p>}
          {project.images && (
            <div className="case-study-gallery">
              {project.images.map((image) => (
                <figure key={image.src}>
                  {/* Opens the PNG in a new tab, where phones can pinch-zoom the full-size image. */}
                  <a href={import.meta.env.BASE_URL + image.src} target="_blank" rel="noreferrer">
                    <img src={import.meta.env.BASE_URL + image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{image.caption} · <span>tap to open full size</span></figcaption>
                </figure>
              ))}
            </div>
          )}
          {project.demoUrl && (
            <a className="text-button case-study-demo" href={project.demoUrl}>
              Try the demo <Arrow />
            </a>
          )}
          {project.sections ? (
            project.sections.map((section) => (
              <div className="detail-block" key={section.heading}>
                <h3>{section.heading}</h3>
                {section.text && <p>{section.text}</p>}
                {section.list &&
                  (section.ordered ? (
                    <ol>{section.list.map((item) => <li key={item}>{item}</li>)}</ol>
                  ) : (
                    <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>
                  ))}
              </div>
            ))
          ) : (
            <>
          <div className="detail-block">
            <h3>The problem</h3>
            <p>{project.problem}</p>
            {project.audience && (
              <p>
                <strong>For:</strong> {project.audience}
              </p>
            )}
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
              {project.walkthrough?.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          {!!project.features?.length && <details className="detail-block case-study-features">
            <summary>All features in this version</summary>
            <ul>
              {project.features?.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>}
          <div className="detail-block">
            <h3>How it was checked</h3>
            <ul>
              {project.verification?.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
            {project.demoUrl && (
              <p className="case-study-testing-note">
                Automated AI checks use controlled responses. Live AI wording
                can vary; review suggestions before using them. The demos share
                a limited free AI allowance.
              </p>
            )}
          </div>
            </>
          )}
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

// Fictional illustration of the change described in the recruitment case study; no real data.
function BeforeAfter() {
  return (
    <figure className="before-after">
      <div className="ba-pane" aria-hidden="true">
        <span className="ba-label">Before</span>
        <div className="ba-sheet">
          {["#e8dfb8", "#cfe0c4", "#e9c9c0", "#e8dfb8", "#cfe0c4"].map((color, index) => (
            <i key={index} style={{ background: color }} />
          ))}
        </div>
      </div>
      <div className="ba-pane" aria-hidden="true">
        <span className="ba-label">After</span>
        <div className="ba-record">
          <b>One record</b>
          <span>Meeting Booked</span>
          <span>Pre-Approved</span>
        </div>
      </div>
      <figcaption>Illustration: a colour-coded sheet became one record per applicant. Fictional.</figcaption>
    </figure>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article id={`project-${project.id}`} className="more-work-card">
      <div className="project-meta"><span>{project.category}</span>{project.status !== "Case study" && <span className="status">{project.status}</span>}</div>
      {project.images && (
        <img className="more-work-preview" src={import.meta.env.BASE_URL + project.images[0].src} alt={project.images[0].alt} width={project.images[0].width} height={project.images[0].height} loading="lazy" decoding="async" />
      )}
      {project.id === "recruitment" && <BeforeAfter />}
      <h3>{project.title}</h3>
      {project.points ? (
        <dl className="card-points">
          {project.points.map((point) => (
            <div key={point.label}>
              <dt>{point.label}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>{project.description}</p>
      )}
      <div className="more-work-actions">
        {project.demoUrl && <a className="text-button" href={project.demoUrl}>{project.demoLabel ?? "Try the demo"} <Arrow /></a>}
        <button className="text-button" aria-label={`Read case study: ${project.title}`} onClick={() => onOpen(project)}>Read case study <Arrow /></button>
      </div>
    </article>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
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
          <small>Programme operations</small>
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
            ["How I help", "#help"],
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
          <div className="hero-copy">
            <p className="hero-tags">
              <span>Programme &amp; project operations · Digital systems</span>
              <span className="availability">
                <i />
                {profile.availability}
              </span>
            </p>
            <h1 id="hero-heading">
              {profile.headline[0]} <span>{profile.headline[1]}</span>
            </h1>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">
                See my work <Arrow />
              </a>
              <a className="button-secondary" href={profile.cvUrl} target="_blank" rel="noreferrer">
                Open CV (PDF)
              </a>
            </div>
          </div>
          <figure className="status-demo">
            <div className="demo-card">
              <div className="demo-head">
                <span>Applicants</span>
                <span>Shared base</span>
              </div>
              <p className="demo-name">Lina Haddad</p>
              <dl className="demo-fields">
                <div><dt>Programme</dt><dd>Residential seminar</dd></div>
                <div><dt>Status</dt><dd><mark>{statusFlow[step].status}</mark></dd></div>
              </dl>
              <div className="demo-steps" role="group" aria-label="Change the applicant’s status">
                {statusFlow.map((item, index) => (
                  <button
                    key={item.status}
                    type="button"
                    aria-pressed={step === index}
                    onClick={() => setStep(index)}
                  >
                    {item.status}
                  </button>
                ))}
              </div>
              <p className="demo-next" aria-live="polite">
                <span>Then, automatically</span>
                {statusFlow[step].next}
              </p>
            </div>
            <figcaption>Try the statuses. A fictional applicant, following the Tech2Peace recruitment flow.</figcaption>
          </figure>
        </section>

        <section className="hero-impact" aria-label="Tech2Peace in figures">
          <p className="hero-impact-label">At Tech2Peace, 2021–2026</p>
          <dl>
            {profile.impact.map((item) => (
              <div key={item.figure}>
                <dt>{item.figure}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="help" className="section help-section" aria-labelledby="help-heading">
          <div className="section-heading">
            <h2 id="help-heading">Where I can help</h2>
            <p>Three kinds of work, each with a case study below.</p>
          </div>
          <ul className="help-grid">
            {helpAreas.map((area) => (
              <li key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <a href={`#project-${area.projectId}`} className="text-button">
                  See the case study <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="work"
          className="section work-section"
          aria-labelledby="work-heading"
        >
          <div className="section-heading">
            <h2 id="work-heading">Operations work and small tools</h2>
            <p>
              Case studies from Tech2Peace first, then demo tools built with AI
              assistance.
            </p>
          </div>
          <div className="more-work" aria-labelledby="operations-heading">
            <h3 id="operations-heading">Operations case studies</h3>
            <div className="more-work-grid more-work-grid-cases more-work-grid-three">
              {[airtableProject, recruitmentProject, programmeProject].map((project) => (
                <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
              ))}
            </div>
          </div>
          <div className="more-work" aria-labelledby="demos-heading">
            <h3 id="demos-heading">Demo tools</h3>
            <p className="more-work-note">
              The Make demo and Survey Insights Studio are demos with fictional
              data. They were not tools used at Tech2Peace.
            </p>
            <div className="more-work-grid more-work-grid-single">
              <ProjectCard project={makeProject} onOpen={setSelectedProject} />
            </div>
          </div>
          <article
            id="project-survey"
            className="featured-project survey-feature"
          >
            <div className="survey-feature-visual">
              <span className="eyebrow">Fictional sample data</span>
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
                <span>CSV to charts and themes</span>
                <span>Source-linked findings</span>
              </div>
              <div className="more-work-actions">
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
            </div>
          </article>
        </section>

        <section
          id="about"
          className="section about-section"
          aria-labelledby="about-heading"
        >
          <div className="about-copy">
            <h2 id="about-heading">Hi, I’m Uthman</h2>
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
                Ran residential seminars and alumni programmes, built and kept
                the organisation’s Airtable workspace, and connected application
                forms, interview scheduling and recurring emails to it.
              </p>
            </div>
            <p>
              My work also covered technical courses, instructor coordination
              and hackathons, programme budgets, grant applications and donor
              reporting. I worked with the CEO on resource development,
              contributing to more than EUR 60,000 in secured funding.
            </p>
            <p>
              I built the demo tools here with AI assistance. They were never
              part of my work at Tech2Peace.
            </p>
            <p>
              B.A. in Computer Science, minor in Media &amp; TV — Al-Quds Bard
              College, 2014–2018.
            </p>
          </div>
          <aside className="about-side" aria-label="Tools and languages">
            <h3>Tools</h3>
            {toolGroups.map((group) => (
              <div className="tool-group" key={group.label}>
                <span className="tool-group-label">{group.label}</span>
                <div className="tool-list">
                  {group.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            ))}
            <h3>Languages</h3>
            <p className="languages">Spanish — Native · English — C2 (EF SET 74/100) · Arabic — Intermediate spoken, basic written</p>
            <p className="about-note">
              References available on request. The case studies describe my work
              at Tech2Peace. Its systems and data were never made public here,
              and this portfolio does not imply an endorsement.
            </p>
          </aside>
        </section>

        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-heading"
        >
          <div className="contact-overview">
            <div>
              <h2 id="contact-heading">Get in touch</h2>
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
                    <a className="contact-link" href={`mailto:${profile.email}`}>
                      Email me <Arrow />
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
                  <strong>Contact details coming soon</strong>
                  <p>This portfolio is taking shape. A direct way to reach me will be added here.</p>
                </div>
              )}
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
        </section>
      </main>
      <footer className="site-footer">
        <a className="wordmark" href="#" aria-label="us. — Back to top">
          us<span>.</span>
        </a>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with AI assistance</span>
        <a href="#">Back to top ↑</a>
      </footer>
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
