import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/skills";
import { SKILL_ICON_MAP } from "@/components/ui/skillIcons";

const SQUARE_COLORS = [
  "bg-blue-500",
  "bg-purple-500",
  "bg-fuchsia-500",
  "bg-cyan-500",
  "bg-indigo-500",
  "bg-teal-500",
];

export function Skills() {
  return (
    <section id="skills" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="Tools and techniques I reach for across analytics, ML, and agentic AI work."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, i) => (
            <Reveal key={group.category} delay={0.08 * i}>
              <div className="glass-card h-full p-6 transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className={`h-2 w-2 rounded-sm ${SQUARE_COLORS[i % SQUARE_COLORS.length]}`} />
                    {group.category}
                  </h3>
                  <span className="font-display text-xs text-slate-400 dark:text-slate-500">
                    / {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const { Icon, color } = SKILL_ICON_MAP[skill.icon];
                    return (
                      <span
                        key={skill.label}
                        className="flex items-center gap-1.5 rounded-full border border-black/10 bg-black/3 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-purple-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" style={{ color }} />
                        {skill.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
