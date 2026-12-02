import projects from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";
import RevealCol from "../ui/RevealCol";

function Projects() {
  return (
    <section id="projects" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Projects</h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 justify-content-center">
          {projects.map((project, index) => (
            <RevealCol key={project.id} index={index}>
              <ProjectCard project={project} />
            </RevealCol>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
