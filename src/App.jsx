import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useParams } from "react-router-dom";
import { portfolio_data as data } from "../public/portfoliodata";
import { profile } from "./portfolio-profile";
import "./portfolio.css";
import ScreenshotSlider from "./components/ScreenshotSlider";
import ToolkitIcon from "./components/ToolkitIcon";
import ProjectList from "./components/ProjectList";
import ScrollMotion from "./components/ScrollMotion";
import SiteMotion from "./components/SiteMotion";
import CameraSilhouette from "./components/CameraSilhouette";
import HeroBeams from "./components/HeroBeams";
import ProductStage from "./components/ProductStage";
import { aichiefProject } from "./aichief-project";
import { placedProject } from "./placed-project";
import { waaimoProject } from "./waaimo-project";

const projects = [
  waaimoProject,
  aichiefProject,
  placedProject,
  ...data.ProjectSection.project,
];
const social = data.AboutSection.links;
const nav = ["About", "Experience", "Projects", "Skills", "Education"];

const Arrow = () => (
  <span aria-hidden="true" className="arrow-icon">
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  </span>
);

const External = ({ href, children, ...props }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);

function Effects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = "Mehroz Farooq — Software Engineer";
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return (
    <header className="site-header">
      <div className="header-shell">
        <Link to="/" className="wordmark" aria-label="Mehroz Farooq, home">
          mehroz<span>.</span>
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="navigation"
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {nav.map((label, i) => (
            <Link key={label} to={`/#${label.toLowerCase()}`}>
              <span className="nav-index">0{i + 1}</span>
              {label}
            </Link>
          ))}
          <Link className="nav-contact" to="/#contact">
            Let’s talk <Arrow />
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SectionKicker({ index, label }) {
  return (
    <p className="section-kicker">
      <span>{index}</span>
      <span className="kicker-rule" aria-hidden="true" />
      {label}
    </p>
  );
}

function Home({ cameraStatus, onEnableCamera }) {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-field" aria-hidden="true" />
        <HeroBeams hidden={cameraStatus === "active"} />
        <div className="hero-mast wrap">
          <div className="hero-mast-top">
            <p className="mono-label">Full stack · Lahore · PKT</p>
            <div className="hero-status">
              <span className="live-dot" aria-hidden="true" />
              Building at Xihawks · AIChief
            </div>
          </div>
          <h1 className="hero-brand">
            mehroz<span>.</span>
          </h1>
          <div className="hero-mast-bottom">
            <p className="hero-line">
              Software for products that ship — SaaS, ERP, and AI systems from
              the interface to the infrastructure.
            </p>
            <div className="hero-actions">
              <a className="button button-signal" href="#projects">
                See selected work
              </a>
              <External className="button button-ghost" href="/Mehroz_Farooq_Resume.pdf">
                Résumé <Arrow />
              </External>
            </div>
          </div>
        </div>
        <div className="hero-cinema">
          <ProductStage
            className="hero-stage"
            project={waaimoProject}
            satellite={aichiefProject}
          />
          <div className="hero-cinema-meta wrap">
            <div className="hero-social">
              <External href={social.github}>GitHub</External>
              <External href={social.linkdin}>LinkedIn</External>
            </div>
            <p className="mono-label hero-cinema-note">
              Featured · Waaimo + AIChief
            </p>
            <button
              className="camera-enable"
              onClick={onEnableCamera}
              disabled={cameraStatus === "loading" || cameraStatus === "active"}
            >
              {cameraStatus === "active"
                ? "Silhouette on"
                : cameraStatus === "loading"
                  ? "Starting…"
                  : "Pixel silhouette"}
            </button>
          </div>
        </div>
      </section>

      <section className="metrics-band" aria-label="Impact metrics">
        <div className="wrap metrics-track">
          {[
            ["03+", "Years shipping production software"],
            ["30k+", "Monthly users on AIChief"],
            ["23s → 500ms", "Critical API response cut"],
            ["10M+", "Property records cleaned"],
          ].map(([value, label]) => (
            <div className="metric-cell" key={value}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block" id="about">
        <div className="about-statement">
          <div className="wrap">
            <SectionKicker index="01" label="About" />
            <h2 className="about-display">
              <span className="about-display-line">Build for the problem,</span>
              <span className="about-display-line about-display-accent">
                not the stack fashion.
              </span>
            </h2>
          </div>
        </div>
        <div className="wrap about-dossier">
          <figure className="about-portrait">
            <img
              src={data.HeroSection.img}
              alt="Mehroz Farooq"
              width="886"
              height="1184"
              loading="lazy"
            />
            <figcaption>
              <span className="mono-label">Portrait</span>
              <strong>Mehroz Farooq</strong>
            </figcaption>
          </figure>
          <div className="about-narrative">
            <p className="lead">
              I work across React and Next.js interfaces, Node backends, APIs,
              and data layers — with caching and queues when reliability
              matters.
            </p>
            <p>
              Over 3+ years I’ve shipped SaaS products, ERP systems, scrapers,
              directories, and chatbots. Today I’m a Full Stack Developer at
              Xihawks on AIChief, and I’m pursuing an MS in Artificial
              Intelligence at UMT Lahore.
            </p>
            <External className="text-link" href={social.linkdin}>
              LinkedIn profile <Arrow />
            </External>
          </div>
          <aside className="about-rail" aria-label="Quick facts">
            <div>
              <span className="mono-label">Now</span>
              <p>Xihawks · AIChief</p>
            </div>
            <div>
              <span className="mono-label">Study</span>
              <p>MS AI · UMT Lahore</p>
            </div>
            <div>
              <span className="mono-label">Focus</span>
              <p>Performance · systems</p>
            </div>
            <div>
              <span className="mono-label">Base</span>
              <p>Lahore, Pakistan</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="block experience-block" id="experience">
        <div className="wrap">
          <div className="block-head">
            <div>
              <SectionKicker index="02" label="Experience" />
              <h2>Roles where the work compounded.</h2>
            </div>
            <External className="text-link" href="/Mehroz_Farooq_Resume.pdf">
              Full résumé <Arrow />
            </External>
          </div>
          <div className="experience-stack">
            {profile.experience.map((job, i) => (
              <article className="experience-plate" key={job.company}>
                <div className="experience-meta">
                  <span className="experience-index mono-label">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="experience-date">{job.date}</p>
                  {i === 0 && <span className="live-pill">Current</span>}
                </div>
                <div className="experience-body">
                  <h3>{job.role}</h3>
                  <p className="experience-company">
                    {job.company}
                    <span> · {job.location}</span>
                  </p>
                  {job.projectId && (
                    <Link
                      className="text-link"
                      to={`/project/${job.projectId}`}
                    >
                      Case study: {job.projectTitle || "project"} <Arrow />
                    </Link>
                  )}
                  <ul className="experience-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block projects-block" id="projects">
        <div className="wrap">
          <div className="block-head">
            <div>
              <SectionKicker index="03" label="Selected work" />
              <h2>Products in the wild.</h2>
            </div>
            <Link className="text-link" to="/projects">
              All {projects.length} projects <Arrow />
            </Link>
          </div>
          <ProjectList projects={projects} />
        </div>
      </section>

      <section className="block skills-block" id="skills">
        <div className="wrap">
          <div className="block-head invert">
            <div>
              <SectionKicker index="04" label="Toolkit" />
              <h2>Tools I reach for when shipping.</h2>
            </div>
            <p className="block-aside">
              Frontend to infrastructure — chosen for the job, not the trend.
            </p>
          </div>
          <div className="skills-mosaic">
            {profile.skills.map((group, i) => (
              <article className="skill-panel" key={group.title}>
                <header>
                  <span className="mono-label">0{i + 1}</span>
                  <h3>{group.title}</h3>
                </header>
                <ul>
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <ToolkitIcon name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block education-block" id="education">
        <div className="wrap">
          <SectionKicker index="05" label="Education" />
          <h2>Always learning.</h2>
          <div className="education-grid">
            {data.EducationSection.education.map((item, i) => (
              <article className="education-card" key={item.degree}>
                <span className="mono-label">{item.startend}</span>
                {i === 0 && <span className="live-pill">In progress</span>}
                <h3>{item.degree}</h3>
                <p className="education-place">{item.institute}</p>
                <p>{item.description}</p>
              </article>
            ))}
            <article className="education-card education-cert">
              <span className="mono-label">Certification</span>
              <h3>Full Stack Web Application Development</h3>
              <p className="education-place">
                National Vocational & Technical Training Commission
              </p>
              <p>Jan – Jul 2022</p>
            </article>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}

function Contact() {
  return (
    <section className="contact-block" id="contact">
      <div className="wrap contact-layout">
        <div className="contact-copy">
          <SectionKicker index="06" label="Contact" />
          <h2>
            Have a product
            <br />
            that needs shipping?
          </h2>
          <p>
            Tell me about the problem. I’ll tell you how I’d approach the
            build.
          </p>
          <a className="button button-signal" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="contact-links">
          <External href={social.linkdin}>
            <span className="mono-label">LinkedIn</span>
            Connect <Arrow />
          </External>
          <External href={social.github}>
            <span className="mono-label">GitHub</span>
            Code <Arrow />
          </External>
          <div>
            <span className="mono-label">Based in</span>
            Lahore, Pakistan
          </div>
        </div>
      </div>
    </section>
  );
}

function AllProjects() {
  const [query, setQuery] = useState("");
  const visible = projects.filter((p) =>
    `${p.title} ${p.description} ${p.tags.join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <section className="wrap block subpage">
      <Link className="text-link" to="/">
        ← Home
      </Link>
      <SectionKicker index="∞" label="Archive" />
      <h1>
        Everything
        <br />
        I’ve built.
      </h1>
      <p className="lead archive-lead">
        Platforms, tools, and experiments across the stack.
      </p>
      <label className="search-label" htmlFor="project-search">
        Filter by name or stack
      </label>
      <input
        className="project-search"
        id="project-search"
        type="search"
        placeholder="React, NestJS, inventory…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p className="result-count" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <ProjectList projects={visible} headingLevel={2} />
      {!visible.length && (
        <div className="empty-state">
          <h2>No matches.</h2>
          <p>
            Try another keyword, or{" "}
            <button className="text-link" onClick={() => setQuery("")}>
              clear the filter
            </button>
            .
          </p>
        </div>
      )}
    </section>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [image, setImage] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    setImage(null);
  }, [id]);
  useEffect(() => {
    if (!image) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      trigger.current?.focus();
    };
  }, [image]);
  if (!project) return <NotFound />;
  const d = project.projectData;
  return (
    <div className="wrap block subpage project-detail">
      <Link className="text-link" to="/projects">
        ← All projects
      </Link>
      <p className="mono-label">Project / {id.padStart(2, "0")}</p>
      <h1>{project.title}</h1>
      {d.context && <p className="project-context">{d.context}</p>}
      <p className="lead">{project.description.split(" Dummy login:")[0]}</p>
      <div className="detail-links">
        {d.liveDemo && (
          <External className="button button-signal" href={d.liveDemo}>
            {d.liveDemo.includes("drive.google.com")
              ? "Watch demo"
              : "Visit live project"}{" "}
            <Arrow />
          </External>
        )}
        {d.repo && (
          <External className="text-link" href={d.repo}>
            Source code <Arrow />
          </External>
        )}
      </div>
      <img
        className="detail-banner"
        src={d.banner || project.img}
        alt={`${project.title} overview`}
        width="1200"
        height="750"
      />
      {d.highlight && (
        <section
          className="engineering-highlight"
          aria-labelledby="engineering-highlight-title"
        >
          <p className="mono-label">{d.highlight.label}</p>
          <h2 id="engineering-highlight-title">{d.highlight.title}</h2>
          <p>{d.highlight.description}</p>
          <p className="highlight-outcome">{d.highlight.outcome}</p>
        </section>
      )}
      <div className="detail-columns">
        <div>
          <p className="mono-label">Overview</p>
          <h2>About the project</h2>
          <p>{d.about}</p>
          {d.challenges && (
            <>
              <h3>The challenge</h3>
              <p>{d.challenges}</p>
            </>
          )}
          {d.features?.length > 0 && (
            <>
              <h3>Key features</h3>
              <ul className="feature-list">
                {d.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
        </div>
        <aside>
          <p className="mono-label">{d.stackLabel || "Built with"}</p>
          <ul className="technology-list">
            {d.technologies?.map((t) => (
              <li key={t.title}>{t.title}</li>
            ))}
          </ul>
        </aside>
      </div>
      {d.pages?.length > 0 && (
        <ScreenshotSlider
          key={id}
          pages={d.pages}
          onOpen={(page, button) => {
            trigger.current = button;
            setImage(page);
          }}
        />
      )}
      {image && (
        <dialog
          className="image-dialog"
          ref={dialog}
          aria-label={image.title}
          onClose={() => setImage(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current.close();
          }}
        >
          <button
            className="dialog-close"
            aria-label="Close screenshot"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
          <img src={image.img} alt={image.title} />
          <p>{image.title}</p>
        </dialog>
      )}
      <Link className="text-link" to="/projects">
        ← Back to archive
      </Link>
    </div>
  );
}

function NotFound() {
  return (
    <section className="wrap block subpage">
      <p className="mono-label">404</p>
      <h1>Wrong turn.</h1>
      <p>This page doesn’t exist.</p>
      <Link className="button button-signal" to="/">
        Back home
      </Link>
    </section>
  );
}

export default function App() {
  const [cameraStatus, setCameraStatus] = useState("idle");
  const camera = useRef(null);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Effects />
      <ScrollMotion />
      <SiteMotion />
      <CameraSilhouette ref={camera} onStatus={setCameraStatus} />
      {(cameraStatus === "active" || cameraStatus === "loading") && (
        <button className="camera-stop" onClick={() => camera.current?.stop()}>
          {cameraStatus === "loading" ? "Cancel camera" : "Turn off camera"}
        </button>
      )}
      <Header />
      <main id="main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                cameraStatus={cameraStatus}
                onEnableCamera={() => camera.current?.start()}
              />
            }
          />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link className="wordmark" to="/">
            mehroz<span>.</span>
          </Link>
          <p>© {new Date().getFullYear()} Mehroz Farooq</p>
          <a className="text-link" href="#main">
            Top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
