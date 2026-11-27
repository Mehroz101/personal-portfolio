import { Link } from "react-router-dom";

const details = {
  13: {
    category: "Assessment platform",
    role: "Full Stack · Deployments",
    summary:
      "Assessment workflows, admin dashboards, and integrity monitoring for HR teams.",
    focus: ["Assessments", "Admin", "Proctoring"],
  },
  11: {
    category: "AI marketplace",
    role: "Full Stack · Xihawks",
    summary:
      "Listings, dashboards, payments, and performance for a growing AI-tools SaaS.",
    focus: ["Next.js", "MongoDB", "Redis"],
  },
  12: {
    category: "Career platform",
    role: "Next.js · International team",
    summary:
      "APIs that turn links, text, and samples into videos, PDFs, and questions.",
    focus: ["Next.js", "APIs", "Content gen"],
  },
};

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}

export default function ProjectList({ projects, headingLevel = 3 }) {
  const featured = projects.filter((project) => details[project.id]);
  const archive = projects.filter((project) => !details[project.id]);
  const Title = `h${headingLevel}`;

  return (
    <div className="project-collection">
      {featured.length > 0 && (
        <div className="featured-rail">
          {featured.map((project, index) => {
            const meta = details[project.id];
            return (
              <article
                className={`featured-plate featured-tone-${index % 3}`}
                key={project.id}
              >
                <Link
                  className="featured-media"
                  to={`/project/${project.id}`}
                  aria-label={`Explore ${project.title}`}
                >
                  <div className="stage-chrome">
                    <span className="stage-traffic" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="stage-url">
                      {project.title.toLowerCase()}.app
                    </span>
                  </div>
                  <div className="featured-shot">
                    <img
                      src={project.img}
                      alt={`${project.title} website preview`}
                      loading="lazy"
                      width="1440"
                      height="1000"
                    />
                  </div>
                </Link>
                <div className="featured-body">
                  <p className="mono-label">
                    {String(index + 1).padStart(2, "0")} · {meta.category}
                  </p>
                  <Title>
                    <Link to={`/project/${project.id}`}>
                      {project.title}
                      <Arrow />
                    </Link>
                  </Title>
                  <p className="featured-role">{meta.role}</p>
                  <p className="featured-summary">{meta.summary}</p>
                  <ul className="chip-row" aria-label={`${project.title} focus`}>
                    {meta.focus.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="featured-links">
                    <Link className="button button-ink" to={`/project/${project.id}`}>
                      Open case study
                    </Link>
                    {project.projectData.liveDemo && (
                      <a
                        className="text-link"
                        href={project.projectData.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live site <Arrow />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {archive.length > 0 && (
        <section className="archive-panel" aria-label="Other projects">
          <div className="archive-heading">
            <Title>Archive</Title>
            <p>{archive.length} more builds across the stack.</p>
          </div>
          <ul className="archive-list">
            {archive.map((project, i) => (
              <li className="archive-row" key={project.id}>
                <span className="archive-index mono-label">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Link className="archive-name" to={`/project/${project.id}`}>
                  {project.title}
                  <Arrow />
                </Link>
                <p className="archive-summary">
                  {project.description.split(" Dummy login:")[0]}
                </p>
                <p className="archive-stack mono-label">
                  {project.projectData.technologies
                    ?.slice(0, 3)
                    .map((technology) =>
                      technology.title.replace(/ JS| js/g, ""),
                    )
                    .join(" · ") || project.tags.slice(0, 3).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
