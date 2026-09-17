"use client";

import { motion } from "framer-motion";
import { Mail, ChevronDown, FileDown, ArrowRight, Circle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { useResume } from "@/components/ResumeProvider";

const ROLE_WORDS = [
  "AI/ML Engineer",
  "Agentic AI Builder",
  "RAG Systems Developer",
  "Data Analyst",
];

const CODE_LINES = [
  { indent: 0, text: "agent = LangGraphAgent(", color: "text-blue-400" },
  { indent: 1, text: 'tools=["nl2sql", "rag", "forecast"],', color: "text-emerald-400" },
  { indent: 1, text: "verify=True,", color: "text-purple-400" },
  { indent: 0, text: ")", color: "text-blue-400" },
  { indent: 0, text: "", color: "" },
  { indent: 0, text: 'result = agent.run("Show Q4 revenue")', color: "text-amber-400" },
  { indent: 0, text: "# ✓ SQL validated ✓ Executed ✓ Insights ready", color: "text-slate-500" },
];

export function Hero() {
  const { resumeUrl } = useResume();
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-5 pt-24 sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr,auto]">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400"
          >
            <Circle className="h-2 w-2 fill-current motion-safe:animate-pulse" />
            Open to Opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-display mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{profile.name.split(" ")[0]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300 sm:text-xl"
          >
            <TypewriterText words={ROLE_WORDS} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mx-auto mt-6 max-w-xl text-balance text-slate-600 dark:text-slate-400 lg:mx-0"
          >
            I build agentic AI systems, RAG pipelines, and ML forecasting
            models — from prototype to production, backed by rigorous testing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-transform hover:scale-105"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-800 transition-transform hover:scale-105 dark:text-slate-100"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-transform hover:scale-110 hover:text-blue-600 dark:text-slate-200"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-transform hover:scale-110 hover:text-purple-600 dark:text-slate-200"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-transform hover:scale-110 hover:text-fuchsia-600 dark:text-slate-200"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block"
        >
          <div className="glass-card w-[380px] overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-black/5 px-4 py-3 dark:border-white/10">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 text-xs text-slate-500 dark:text-slate-400">
                agent.py
              </span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-relaxed">
              {CODE_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                  className={line.color}
                  style={{ paddingLeft: line.indent * 20 }}
                >
                  {line.text || " "}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-500"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
