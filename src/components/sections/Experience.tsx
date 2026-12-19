import { ChevronDown } from "lucide-react";
import { experience } from "@/data/experience";
import { Certifications } from "./Certifications";

export function Experience() {
  return (
    <section id="experience" className="wrap block-section split">
      <div>
        <h2>Experience<span>.</span></h2>
        {experience.map(job => (
          <article key={job.organization} className="job">
            <div className="mono">{job.period}</div>
            <h3>{job.role}</h3>
            <p>{job.organization}<br/>{job.location}</p>
            <p>{job.highlights[0]}</p>
            <details>
              <summary>More responsibilities <ChevronDown size={17}/></summary>
              <ul>{job.highlights.slice(1).map(h => <li key={h}>{h}</li>)}</ul>
            </details>
          </article>
        ))}
      </div>
      <Certifications />
    </section>
  );
}
