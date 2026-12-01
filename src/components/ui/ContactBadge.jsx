// A single contact/social link shown as an outline button with an icon.
// icon = a Bootstrap Icons name without the "bi-" prefix, e.g. "github"
function ContactBadge({ label, href, icon }) {
  // mailto: links should open the mail app, not a new browser tab
  const isWebLink = href.startsWith("http");

  return (
    <a
      className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
      href={href}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
    >
      <i className={`bi bi-${icon}`} aria-hidden="true"></i>
      {label}
    </a>
  );
}

export default ContactBadge;
