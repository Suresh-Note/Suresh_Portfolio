import { Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Work History" title="Experience" />

        <div className="relative mt-14 space-y-8 border-l border-black/10 pl-8 dark:border-white/10">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={0.1 * i} className="relative">
              <span className="absolute -left-[38.5px] flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white ring-4 ring-white dark:ring-[#07070f]">
                <Briefcase className="h-3.5 w-3.5" />
              </span>

              <div className="glass-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                  <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-medium text-purple-600 dark:text-purple-400">
                  {item.organization} · {item.location}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
