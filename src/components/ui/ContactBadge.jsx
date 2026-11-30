// A single contact/social link shown as an outline button with an icon.
// icon = a Bootstrap Icons name without the "bi-" prefix, e.g. "github"
function ContactBadge({ label, href, icon }) {
  return (
    <a
      className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <i className={`bi bi-${icon}`} aria-hidden="true"></i>
      {label}
    </a>
  );
}

export default ContactBadge;
