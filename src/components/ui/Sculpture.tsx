"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { drawField } from "@/lib/field";

const names = ["Neural mesh", "Latent torus", "Wave field"];

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [shape, setShape] = useState(0);
  const [paused, setPaused] = useState(false);
  const angle = useRef(0);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let last = 0;
    let visible = false;
    let drag: number | null = null;
    function paint() {
      drawField(ctx!, shape, angle.current, document.documentElement.classList.contains("light"));
    }
    function animate(now: number) {
      if (now - last >= 32) {
        angle.current += Math.min(now - last, 50) * 0.00016;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(animate);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      if (!paused && visible && drag === null) frame = requestAnimationFrame(animate);
    }
    const resize = new ResizeObserver(() => {
      const size = Math.min(1440, Math.round(el.clientWidth * Math.max(1.5, devicePixelRatio)));
      el.width = el.height = size;
      paint();
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const theme = new MutationObserver(paint);
    resize.observe(el);
    watch.observe(el);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    el.onpointerdown = e => {
      el.setPointerCapture(e.pointerId);
      drag = e.clientX;
      schedule();
    };
    el.onpointermove = e => {
      if (drag === null) return;
      angle.current += (e.clientX - drag) * 0.01;
      drag = e.clientX;
      paint();
    };
    el.onlostpointercapture = () => { drag = null; schedule(); };
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      theme.disconnect();
      el.onpointerdown = el.onpointermove = el.onlostpointercapture = null;
    };
  }, [shape, paused]);

  return (
    <figure className="sculpture">
      <canvas ref={canvas} aria-label="Abstract particle sculpture. Drag horizontally to rotate." />
      <figcaption className={paused ? "is-paused" : undefined}>
        <button className="icon" aria-label="Previous visualization" onClick={() => setShape((shape + names.length - 1) % names.length)}><ArrowLeft size={16}/></button>
        <button className="playback mono" aria-label={paused ? "Play visualization" : "Pause visualization"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
          <span aria-live="polite">{names[shape]}</span>
        </button>
        <button className="icon" aria-label="Next visualization" onClick={() => setShape((shape + 1) % names.length)}><ArrowRight size={16}/></button>
      </figcaption>
    </figure>
  );
}
