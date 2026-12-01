import timeline from "../../data/timeline";
import TimelineEntry from "../ui/TimelineEntry";

function Experience() {
  return (
    <section id="experience" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Experience &amp; Education</h2>
        <div className="mx-auto" style={{ maxWidth: "56rem" }}>
          <div className="timeline">
            {timeline.map((entry, index) => (
              <TimelineEntry
                key={entry.id}
                entry={entry}
                defaultOpen={index === 0} /* newest entry starts expanded */
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
