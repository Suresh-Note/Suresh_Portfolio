import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Background" title="Education" />

        <div className="relative mt-14 space-y-8 border-l border-black/10 pl-8 dark:border-white/10">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={0.1 * i} className="relative">
              <span className="absolute -left-[38.5px] flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white ring-4 ring-white dark:ring-[#07070f]">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>

              <div className="glass-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{item.degree}</h3>
                  <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-medium text-purple-600 dark:text-purple-400">
                  {item.institution}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.detail} · {item.location}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
