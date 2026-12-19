"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["hero", "Home"], ["projects", "Projects"], ["about", "About"],
  ["skills", "Skills"], ["experience", "Experience"], ["publications", "Research"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("hero");
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section");
    function update() {
      let active = "hero";
      for (const section of sections) {
        if (section.getBoundingClientRect().top < innerHeight * 0.35) active = section.id;
      }
      setCurrent(active);
    }
    function dismiss(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <nav aria-label="Main" className="wrap">
        <a className="brand" href="#hero" aria-label="Suresh Kanchamreddy home" onClick={() => setOpen(false)}>
          <svg width="53" height="34" viewBox="0 0 58 36" fill="currentColor" aria-hidden>
            <path d="M8 2H30L25 9H10L8 14H19Q26 14 24 21L22 28Q20 34 13 34H0L2 27H15L17 21H8Q-1 21 1 14L3 7Q4 2 8 2Z" />
            <path d="M32 2H40L36 15L49 2H58L41 19L50 34H41L34 22L31 34H23Z"/>
          </svg>
          <i />
        </a>
        <div id="nav-links" className={open ? "navigation expanded" : "navigation"}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <div className="row actions">
          <button className="icon theme" aria-label="Toggle color theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun size={20} /><Moon size={20} />
          </button>
          <a href="#contact" className="btn talk" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17} /></a>
          <button className="icon menu" aria-label="Toggle menu" aria-controls="nav-links"
            aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
    </header>
  );
}
