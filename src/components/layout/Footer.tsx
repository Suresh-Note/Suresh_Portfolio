import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/5 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-center sm:px-8">
        <div className="flex items-center gap-4">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-transform hover:scale-110 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-transform hover:scale-110 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <FaLinkedin className="h-4 w-4" />
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="glass flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-transform hover:scale-110 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
