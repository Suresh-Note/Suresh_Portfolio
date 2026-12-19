import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <div id="certifications">
      <h3>Certifications</h3>
      {certifications.map(c => (
        <article key={c.title}>
          <Award size={22} />
          <div>
            {c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a> : c.title}
            <p>{c.issuer} · {c.year}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
