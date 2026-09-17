import { ExternalLink, Workflow, ShieldCheck, Pill, Warehouse, Star, type LucideIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/data/projects";

function NeuralNetworkBg() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice">
      {/* grid dots */}
      {Array.from({ length: 12 }).map((_, r) =>
        Array.from({ length: 20 }).map((_, c) => (
          <circle key={`d${r}-${c}`} cx={c * 26 + 13} cy={r * 26 + 13} r="1" fill="white" opacity="0.12" />
        ))
      )}
      {/* neural nodes layer 1 */}
      <circle cx="80" cy="60" r="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      <circle cx="80" cy="150" r="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      <circle cx="80" cy="240" r="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      {/* layer 2 */}
      <circle cx="200" cy="90" r="10" fill="none" stroke="white" strokeWidth="1.5" opacity="0.35" />
      <circle cx="200" cy="200" r="10" fill="none" stroke="white" strokeWidth="1.5" opacity="0.35" />
      {/* layer 3 */}
      <circle cx="320" cy="80" r="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      <circle cx="320" cy="150" r="12" fill="white" opacity="0.12" />
      <circle cx="320" cy="220" r="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      {/* output */}
      <circle cx="430" cy="150" r="14" fill="white" opacity="0.15" />
      <circle cx="430" cy="150" r="14" fill="none" stroke="white" strokeWidth="1.5" opacity="0.4" />
      {/* connections */}
      <g stroke="white" strokeWidth="0.8" opacity="0.15">
        <line x1="88" y1="60" x2="190" y2="90" /><line x1="88" y1="60" x2="190" y2="200" />
        <line x1="88" y1="150" x2="190" y2="90" /><line x1="88" y1="150" x2="190" y2="200" />
        <line x1="88" y1="240" x2="190" y2="90" /><line x1="88" y1="240" x2="190" y2="200" />
        <line x1="210" y1="90" x2="312" y2="80" /><line x1="210" y1="90" x2="312" y2="150" />
        <line x1="210" y1="90" x2="312" y2="220" /><line x1="210" y1="200" x2="312" y2="80" />
        <line x1="210" y1="200" x2="312" y2="150" /><line x1="210" y1="200" x2="312" y2="220" />
        <line x1="328" y1="80" x2="416" y2="150" /><line x1="332" y1="150" x2="416" y2="150" />
        <line x1="328" y1="220" x2="416" y2="150" />
      </g>
      {/* floating data tokens */}
      <rect x="140" y="40" width="20" height="10" rx="2" fill="white" opacity="0.08" />
      <rect x="360" y="250" width="30" height="10" rx="2" fill="white" opacity="0.08" />
      <rect x="250" y="20" width="16" height="8" rx="2" fill="white" opacity="0.06" />
    </svg>
  );
}

function PipelineFlowBg() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice">
      {/* grid dots */}
      {Array.from({ length: 12 }).map((_, r) =>
        Array.from({ length: 20 }).map((_, c) => (
          <circle key={`d${r}-${c}`} cx={c * 26 + 13} cy={r * 26 + 13} r="1" fill="white" opacity="0.1" />
        ))
      )}
      {/* pipeline boxes */}
      <rect x="30" y="115" width="70" height="40" rx="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      <rect x="140" y="115" width="70" height="40" rx="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      <rect x="250" y="115" width="70" height="40" rx="8" fill="white" opacity="0.1" />
      <rect x="250" y="115" width="70" height="40" rx="8" fill="none" stroke="white" strokeWidth="1.5" opacity="0.35" />
      <rect x="360" y="115" width="70" height="40" rx="8" fill="none" stroke="white" strokeWidth="1.2" opacity="0.3" />
      {/* arrows between boxes */}
      <g stroke="white" strokeWidth="1" opacity="0.2">
        <line x1="100" y1="135" x2="140" y2="135" />
        <polygon points="137,131 143,135 137,139" fill="white" stroke="none" opacity="0.2" />
        <line x1="210" y1="135" x2="250" y2="135" />
        <polygon points="247,131 253,135 247,139" fill="white" stroke="none" opacity="0.2" />
        <line x1="320" y1="135" x2="360" y2="135" />
        <polygon points="357,131 363,135 357,139" fill="white" stroke="none" opacity="0.2" />
      </g>
      {/* retry loop arrow */}
      <path d="M 395 155 Q 395 200 285 200 Q 175 200 175 155" fill="none" stroke="white" strokeWidth="0.8" opacity="0.15" strokeDasharray="4 3" />
      <polygon points="173,158 175,152 179,158" fill="white" opacity="0.15" />
      {/* verification checkmarks */}
      <g stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.25">
        <path d="M 275 128 L 280 134 L 290 122" />
        <path d="M 385 128 L 390 134 L 400 122" />
      </g>
      {/* document icons */}
      <rect x="45" y="50" width="18" height="22" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.15" />
      <line x1="50" y1="57" x2="58" y2="57" stroke="white" strokeWidth="0.6" opacity="0.12" />
      <line x1="50" y1="61" x2="58" y2="61" stroke="white" strokeWidth="0.6" opacity="0.12" />
      <line x1="50" y1="65" x2="55" y2="65" stroke="white" strokeWidth="0.6" opacity="0.12" />
      <rect x="420" y="50" width="18" height="22" rx="2" fill="none" stroke="white" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}

function DataChartBg() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice">
      {/* grid */}
      <g stroke="white" strokeWidth="0.5" opacity="0.08">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h${i}`} x1="40" y1={40 + i * 30} x2="460" y2={40 + i * 30} />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v${i}`} x1={40 + i * 30} y1="40" x2={40 + i * 30} y2="260" />
        ))}
      </g>
      {/* trend line */}
      <polyline
        points="60,220 100,200 140,210 180,170 220,160 260,120 300,130 340,90 380,70 420,80 450,50"
        fill="none" stroke="white" strokeWidth="2" opacity="0.25" strokeLinejoin="round" strokeLinecap="round"
      />
      {/* area fill */}
      <polygon
        points="60,220 100,200 140,210 180,170 220,160 260,120 300,130 340,90 380,70 420,80 450,50 450,260 60,260"
        fill="white" opacity="0.05"
      />
      {/* data points */}
      {[[60,220],[140,210],[220,160],[300,130],[380,70],[450,50]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="white" opacity="0.3" />
      ))}
      {/* bar chart in corner */}
      <g opacity="0.12">
        <rect x="380" y="190" width="14" height="50" rx="2" fill="white" />
        <rect x="400" y="170" width="14" height="70" rx="2" fill="white" />
        <rect x="420" y="200" width="14" height="40" rx="2" fill="white" />
        <rect x="440" y="180" width="14" height="60" rx="2" fill="white" />
      </g>
      {/* molecule / pill icon */}
      <circle cx="80" cy="70" r="12" fill="none" stroke="white" strokeWidth="1" opacity="0.15" />
      <circle cx="100" cy="55" r="8" fill="none" stroke="white" strokeWidth="1" opacity="0.15" />
      <line x1="90" y1="62" x2="95" y2="60" stroke="white" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}

function WarehouseGridBg() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice">
      {/* isometric grid lines */}
      <g stroke="white" strokeWidth="0.5" opacity="0.08">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`d1-${i}`} x1={i * 50} y1="0" x2={i * 50 + 150} y2="300" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`d2-${i}`} x1={i * 50 + 150} y1="0" x2={i * 50} y2="300" />
        ))}
      </g>
      {/* warehouse boxes - 3D look */}
      <g opacity="0.15">
        <rect x="60" y="100" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
        <rect x="130" y="80" width="50" height="50" rx="4" fill="white" opacity="0.4" />
        <rect x="130" y="80" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
        <rect x="200" y="110" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
      </g>
      <g opacity="0.12">
        <rect x="300" y="90" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
        <rect x="370" y="100" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
        <rect x="335" y="160" width="50" height="50" rx="4" fill="white" opacity="0.3" />
        <rect x="335" y="160" width="50" height="50" rx="4" fill="none" stroke="white" strokeWidth="1.2" />
      </g>
      {/* connection lines between warehouses */}
      <g stroke="white" strokeWidth="0.6" opacity="0.1" strokeDasharray="4 4">
        <line x1="110" y1="125" x2="130" y2="105" />
        <line x1="180" y1="105" x2="200" y2="135" />
        <line x1="250" y1="135" x2="300" y2="115" />
        <line x1="350" y1="115" x2="370" y2="125" />
      </g>
      {/* KPI indicators */}
      <g opacity="0.18">
        <rect x="70" y="200" width="80" height="30" rx="6" fill="none" stroke="white" strokeWidth="0.8" />
        <line x1="80" y1="212" x2="100" y2="208" stroke="white" strokeWidth="1" />
        <line x1="100" y1="208" x2="115" y2="218" stroke="white" strokeWidth="1" />
        <line x1="115" y1="218" x2="140" y2="205" stroke="white" strokeWidth="1" />
      </g>
      {/* rupee sign */}
      <text x="410" y="240" fill="white" opacity="0.1" fontSize="40" fontWeight="700" fontFamily="system-ui">&#x20B9;</text>
    </svg>
  );
}

const BG_PATTERNS: Record<Project["icon"], () => React.JSX.Element> = {
  workflow: NeuralNetworkBg,
  "shield-check": PipelineFlowBg,
  pill: DataChartBg,
  warehouse: WarehouseGridBg,
};

const ICONS: Record<Project["icon"], LucideIcon> = {
  workflow: Workflow,
  "shield-check": ShieldCheck,
  pill: Pill,
  warehouse: Warehouse,
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex gap-3">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105 dark:bg-white dark:text-slate-900"
        >
          <FaGithub className="h-3.5 w-3.5" />
          Code
        </a>
      ) : (
        <span
          title="Repo link coming soon"
          className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full bg-black/5 px-4 py-2 text-xs font-semibold text-slate-400 dark:bg-white/5 dark:text-slate-500"
        >
          <FaGithub className="h-3.5 w-3.5" />
          Code
        </span>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-slate-700 transition-transform hover:scale-105 dark:border-white/15 dark:text-slate-200"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Live Demo
        </a>
      )}
    </div>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;
  const FeaturedPattern = BG_PATTERNS[featured.icon];
  const FeaturedIcon = ICONS[featured.icon];

  return (
    <section id="projects" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="Systems I designed, built, and shipped end to end."
        />

        <Reveal delay={0.08} className="mt-14">
          <article className="glass-card group overflow-hidden transition-transform hover:-translate-y-1.5">
            <div className="grid md:grid-cols-[1fr,1.2fr]">
              <div
                className={`relative flex h-48 items-center justify-center overflow-hidden bg-linear-to-br md:h-full md:min-h-[280px] ${featured.gradient}`}
              >
                <FeaturedPattern />
                <FeaturedIcon
                  className="relative z-10 h-20 w-20 text-white/80 drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.2}
                />
                <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  <Star className="h-3 w-3 fill-current" />
                  Featured
                </span>
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <h3 className="font-display text-xl font-semibold">{featured.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {featured.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {featured.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-500" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/10 bg-black/3 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-2">
                  <ProjectLinks project={featured} />
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => {
            const Pattern = BG_PATTERNS[project.icon];
            const Icon = ICONS[project.icon];
            return (
              <Reveal key={project.title} delay={0.08 * (i + 1)}>
                <article className="glass-card group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1.5">
                  <div
                    className={`relative flex h-36 items-center justify-center overflow-hidden bg-linear-to-br ${project.gradient}`}
                  >
                    <Pattern />
                    <Icon
                      className="relative z-10 h-12 w-12 text-white/80 drop-shadow-lg transition-transform duration-500 group-hover:scale-110"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-semibold leading-snug">{project.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {project.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex gap-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-500" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-black/10 bg-black/3 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
