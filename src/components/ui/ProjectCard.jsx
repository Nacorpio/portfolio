// Receives one project object (see src/data/projects.js)
function ProjectCard({ project }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{project.title}</h5>
        <p className="card-text">{project.description}</p>

        <div className="d-flex flex-wrap gap-2 mb-3">
          {project.tech.map((name) => (
            <span className="badge text-bg-secondary" key={name}>
              {name}
            </span>
          ))}
        </div>

        <a
          className="btn btn-primary mt-auto align-self-start"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.linkLabel}
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
