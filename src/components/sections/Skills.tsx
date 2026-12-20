import { skillCategories } from "@/data/skills";
import { SKILL_ICON_MAP } from "@/components/ui/skillIcons";

export function Skills() {
  return (
    <section id="skills" className="wrap block-section">
      <h2>Technical skills<span>.</span></h2>
      <div className="skills-grid">
        {skillCategories.map(group => (
          <article className="panel" key={group.category}>
            <h3>{group.category}</h3>
            <div className="tags">
              {group.skills.map(skill => {
                const Icon = SKILL_ICON_MAP[skill.icon];
                return <span key={skill.label}><Icon size={15} aria-hidden="true" />{skill.label}</span>;
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
