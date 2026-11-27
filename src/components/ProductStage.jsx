import { Link } from "react-router-dom";

/** Stageshow-inspired product window: hard crop, chrome, satellite. */
export default function ProductStage({ project, satellite, className = "" }) {
  if (!project) return null;
  return (
    <div className={`product-stage ${className}`.trim()}>
      <Link
        className="stage-window"
        to={`/project/${project.id}`}
        aria-label={`Explore ${project.title}`}
      >
        <div className="stage-chrome">
          <span className="stage-traffic" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="stage-url">{project.title.toLowerCase()}.app</span>
        </div>
        <div className="stage-viewport">
          <img
            src={project.img}
            alt=""
            width="1440"
            height="1000"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </Link>
      {satellite && (
        <Link
          className="stage-satellite"
          to={`/project/${satellite.id}`}
          aria-label={`Explore ${satellite.title}`}
        >
          <div className="stage-chrome stage-chrome-compact">
            <span className="stage-traffic" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <img
            src={satellite.img}
            alt=""
            width="720"
            height="500"
            loading="lazy"
          />
        </Link>
      )}
    </div>
  );
}
