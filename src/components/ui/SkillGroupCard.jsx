// Receives one skill group object (see src/data/skills.js)
function SkillGroupCard({ skill }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title d-flex align-items-center gap-2 mb-3">
          <i className={`bi bi-${skill.icon}`} aria-hidden="true"></i>
          {skill.group}
        </h5>

        <div className="d-flex flex-wrap gap-2">
          {skill.items.map((item, index) => (
            <span
              className="badge rounded-pill text-bg-secondary skill-badge"
              style={{ "--b": index }}
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillGroupCard;
