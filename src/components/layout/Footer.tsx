"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { useResume } from "@/components/ResumeProvider";

export function Footer() {
  const { pickFile, resumeUrl } = useResume();
  return (
    <footer className="wrap row">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <div className="row">
        <a target="_blank" rel="noreferrer" href={resumeUrl}>View CV</a>
        {process.env.NODE_ENV === "development" && <button onClick={pickFile}>Preview local CV</button>}
        <a href="#hero" className="icon" aria-label="Back to top"><ArrowUp size={19}/></a>
      </div>
    </footer>
  );
}
