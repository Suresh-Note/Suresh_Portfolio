"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/projects";
import { ProjectArt } from "@/components/ui/ProjectArt";

const categories = ["All", ...new Set(projects.map(p => p.category))];

function Links({ project }: { project: Project }) {
  return (
    <div className="row project-links">
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}><FaGithub size={18}/> Code</a>}
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title}`}>Live demo <ArrowUpRight size={16}/></a>}
      {project.resource && (
        <a href={project.resource.url} target="_blank" rel="noreferrer"
          aria-label={`${project.resource.label} for ${project.title}`}>
          {project.resource.label} <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { title, icon, tech, category, summary, description, highlights } = project;
  return (
    <article className="project">
      <ProjectArt icon={icon} />
      <div className="project-copy">
        <div className="mono">{category}</div>
        <h3>
          <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
            {title}<ArrowRight size={23} />
          </button>
        </h3>
        <p>{summary}</p>
        <div className="tags">{tech.slice(0,4).map(t => <span key={t}>{t}</span>)}</div>
        <Links project={project} />
      </div>
      <dialog ref={dialog} aria-labelledby={icon}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="study">
          <div className="row">
            <span className="mono">{category} / Case study</span>
            <button className="icon" aria-label="Close case study" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <h3 id={icon}>{title}</h3>
          <p>{description}</p>
          <div className="tags">{tech.map(t => <span key={t}>{t}</span>)}</div>
          <h4>Engineering highlights</h4>
          <ul>{highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <Links project={project} />
        </div>
      </dialog>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <section className="block-section wrap" id="projects">
      <div className="section-top">
        <h2>Selected projects<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}
        </div>
      </div>
      <div className="cards" key={filter}>
        {projects.filter(p => filter === "All" || filter === p.category).map(p =>
          <CaseStudy key={p.title} project={p} />
        )}
      </div>
    </section>
  );
}
