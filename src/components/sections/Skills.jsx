import skills from "../../data/skills";
import SkillGroupCard from "../ui/SkillGroupCard";
import RevealCol from "../ui/RevealCol";

function Skills() {
  return (
    <section id="skills" className="py-5 bg-body-tertiary">
      <div className="container">
        <h2 className="text-center mb-4">Skills</h2>
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {skills.map((skill, index) => (
            <RevealCol key={skill.id} index={index}>
              <SkillGroupCard skill={skill} />
            </RevealCol>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
