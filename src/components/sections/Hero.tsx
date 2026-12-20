"use client";

import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiPython, SiPytorch, SiLangchain, SiFastapi, SiDocker, SiPostgresql } from "react-icons/si";
import { useResume } from "@/components/ResumeProvider";
import { gmailComposeUrl, profile } from "@/data/profile";
import { Sculpture } from "@/components/ui/Sculpture";

const stack = [
  ["Python", SiPython], ["PyTorch", SiPytorch], ["LangChain", SiLangchain],
  ["FastAPI", SiFastapi], ["Docker", SiDocker], ["PostgreSQL", SiPostgresql],
] as const;

export function Hero() {
  const { resumeUrl } = useResume();
  const [first, last] = profile.name.split(" ");
  return (
    <section id="hero">
      <div className="wrap intro">
        <div className="identity">
          <a href="#contact" className="available"><i />Open to work</a>
          <h1>{first}<br />{last}<span>.</span></h1>
          <p className="role">{profile.role}</p>
          <p className="summary">{profile.tagline}</p>
          <div className="row ctas">
            <a className="btn primary" href="#projects">View projects <ArrowDown size={18} /></a>
            <a className="btn" href={resumeUrl} download="Suresh-Kanchamreddy-Resume.pdf">
              <Download size={17} /> Download CV
            </a>
          </div>
          <div className="row social">
            <a href={profile.links.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href={profile.links.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer"
              aria-label={`Email ${profile.email} in Gmail`} title={`Open Gmail to email ${profile.email}`}>
              <Mail size={22} />
            </a>
            <span><MapPin size={16} /> Hyderabad, India</span>
          </div>
        </div>
        <Sculpture />
      </div>
      <div className="stack">
        <div className="wrap">
          <a href="#skills" className="mono">Core stack</a>
          {stack.map(([label, Logo]) => <span key={label}><Logo />{label}</span>)}
        </div>
      </div>
    </section>
  );
}
