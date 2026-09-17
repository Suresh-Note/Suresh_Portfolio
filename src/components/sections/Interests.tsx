import { BookOpen, Music, Sparkles, Cpu, Gamepad2, Globe, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { interests, type Interest } from "@/data/interests";

const ICONS: Record<Interest["icon"], LucideIcon> = {
  "book-open": BookOpen,
  music: Music,
  sparkles: Sparkles,
  cpu: Cpu,
  gamepad: Gamepad2,
  globe: Globe,
};

export function Interests() {
  return (
    <section id="interests" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Outside Work" title="Hobbies & Interests" />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {interests.map((interest, i) => {
            const Icon = ICONS[interest.icon];
            return (
              <Reveal key={interest.label} delay={0.06 * i}>
                <div className="glass-card flex flex-col items-center gap-3 px-3 py-6 text-center transition-transform hover:-translate-y-1.5">
                  <span className="animate-float flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {interest.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
