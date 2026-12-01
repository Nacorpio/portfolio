import { useState } from "react";
import useInView from "../../hooks/useInView";
import "./TimelineEntry.css";

// Receives one entry object (see src/data/timeline.js).
// defaultOpen: whether the description is expanded on first render.
function TimelineEntry({ entry, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const [ref, inView] = useInView();
  const panelId = `timeline-panel-${entry.id}`;

  return (
    <div
      ref={ref}
      className={`timeline-entry${inView ? " is-visible" : ""}${open ? " is-open" : ""}`}
    >
      <span className="timeline-dot" aria-hidden="true"></span>

      <div className="timeline-card">
        <button
          type="button"
          className="timeline-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          <span className="badge text-bg-primary">{entry.year}</span>
          <span className="timeline-heading">
            <span className="d-block fw-semibold">{entry.title}</span>
            <span className="d-block small text-body-secondary">
              {entry.place}
            </span>
          </span>
          <i className="bi bi-chevron-down timeline-chevron" aria-hidden="true"></i>
        </button>

        <div id={panelId} className="timeline-panel">
          <div className="timeline-panel-inner">
            <p className="mb-0 pt-3">{entry.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimelineEntry;
