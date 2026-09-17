import { Award, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Credentials" title="Certifications" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={0.06 * i}>
              <div className="glass-card flex items-start gap-4 p-5 transition-transform hover:-translate-y-1">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-purple-600 text-white">
                  <Award className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="font-medium leading-snug">{cert.title}</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {cert.issuer} · {cert.year}
                    </p>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-purple-600 transition-colors hover:text-purple-500 dark:text-purple-400"
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
