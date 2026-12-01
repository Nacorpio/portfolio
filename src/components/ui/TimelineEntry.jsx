import "./TimelineEntry.css";

// Receives one entry object (see src/data/timeline.js)
function TimelineEntry({ entry }) {
  return (
    <div className="timeline-entry">
      <span className="timeline-year badge text-bg-primary">{entry.year}</span>
      <h5 className="mt-2 mb-0">{entry.title}</h5>
      <p className="text-body-secondary mb-1">{entry.place}</p>
      <p className="mb-0">{entry.description}</p>
    </div>
  );
}

export default TimelineEntry;
