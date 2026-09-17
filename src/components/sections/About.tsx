import { Code2, TestTube2, TrendingUp, Database } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const stats = [
  { value: "1M+", label: "Rows processed", icon: Database },
  { value: "162+", label: "Automated tests", icon: TestTube2 },
  { value: "85%", label: "ML accuracy", icon: Code2 },
  { value: "27%", label: "Above baseline", icon: TrendingUp },
];

export function About() {
  return (
    <section id="about" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="About Me"
          title="Building at the intersection of data and AI"
        />

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-pretty leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.about}
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 * i}>
              <div className="group glass-card flex h-full flex-col items-center justify-center gap-2 px-4 py-6 text-center transition-transform hover:-translate-y-1">
                <stat.icon className="h-5 w-5 text-purple-500 transition-transform group-hover:scale-110" />
                <span className="font-display gradient-text text-2xl font-bold sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
