import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="wrap row">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <div className="row">
        <a target="_blank" rel="noreferrer" href={profile.resume}>View CV</a>
        <a href="#hero" className="icon" aria-label="Back to top"><ArrowUp size={19}/></a>
      </div>
    </footer>
  );
}
