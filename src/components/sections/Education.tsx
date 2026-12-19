import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";

export function Education() {
  return (
    <div id="education" className="degree panel">
      <GraduationCap size={36} />
      <div className="mono">Education</div>
      {education.map(e => (
        <div key={e.degree}>
          <h3>{e.degree}</h3>
          <p>{e.institution}<br/>{e.location}</p>
          <div className="row"><span>{e.period}</span><strong>{e.detail}</strong></div>
        </div>
      ))}
    </div>
  );
}
