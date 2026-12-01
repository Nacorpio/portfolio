import skills from "../../data/skills";
import SkillGroupCard from "../ui/SkillGroupCard";

function Skills() {
  return (
    <section id="skills" className="py-5 bg-body-tertiary">
      <div className="container">
        <h2 className="text-center mb-4">Skills</h2>
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {skills.map((skill) => (
            <div className="col" key={skill.id}>
              <SkillGroupCard skill={skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
