import { FileText, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { publications } from "@/data/publications";

export function Publications() {
  return (
    <section id="publications" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Research"
          title="Publications"
        />

        <div className="mt-14 space-y-6">
          {publications.map((pub, i) => (
            <Reveal key={pub.title} delay={0.1 * i}>
              <article className="glass-card p-6 transition-transform hover:-translate-y-1">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-purple-600 text-white">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-base font-semibold leading-snug sm:text-lg">
                      {pub.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-purple-600 dark:text-purple-400">
                      {pub.venue}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {pub.authors.join(", ")}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {pub.abstract}
                    </p>
                    <div className="mt-4 flex gap-3">
                      {pub.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-slate-700 transition-transform hover:scale-105 dark:border-white/15 dark:text-slate-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
