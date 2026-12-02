import "./ProjectCard.css";

// Receives one project object (see src/data/projects.js)
function ProjectCard({ project }) {
  // GitHub links get the GitHub logo, other links a generic "open" icon
  const linkIcon = project.link.includes("github.com")
    ? "github"
    : "box-arrow-up-right";

  return (
    <div
      className={`card h-100 shadow-sm${project.featured ? " card-beam" : ""}`}
    >
      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-3 d-flex align-items-center gap-2">
          {project.title}
          {project.aiAssisted && (
            <span
              className="badge text-bg-info"
              title="Built with AI assistance (I designed the architecture and reviewed the code)"
            >
              AI
            </span>
          )}
        </h5>
        <p className="card-text">{project.description}</p>

        <div className="d-flex flex-wrap gap-2 mb-3">
          {project.tech.map((name) => (
            <span className="badge text-bg-secondary" key={name}>
              {name}
            </span>
          ))}
        </div>

        <a
          className="btn btn-primary mt-auto align-self-start d-inline-flex align-items-center gap-2"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className={`bi bi-${linkIcon}`} aria-hidden="true"></i>
          {project.linkLabel}
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
