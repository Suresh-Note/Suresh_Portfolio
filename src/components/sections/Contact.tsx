"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle2, Loader2 } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
  },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
  { icon: FaLinkedin, label: "LinkedIn", value: "kanchamreddy-suresh", href: profile.links.linkedin },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mqpakjka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setValues({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-label="Contact" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          description={`Based in ${profile.location} — actively looking for AI/ML Engineer and Data Analyst roles.`}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {CONTACT_CARDS.map((card, i) => (
            <Reveal key={card.label} delay={0.08 * i}>
              <a
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="glass-card flex flex-col items-center gap-2 px-4 py-6 text-center transition-transform hover:-translate-y-1"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white">
                  <card.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {card.label}
                </span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {card.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-8">
          <form onSubmit={handleSubmit} className="glass-card grid gap-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={values.name}
                  onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                  className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm outline-none ring-purple-500/40 transition focus:ring-2 dark:border-white/10 dark:bg-white/5"
                  placeholder="Your name"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm outline-none ring-purple-500/40 transition focus:ring-2 dark:border-white/10 dark:bg-white/5"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                className="resize-none rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm outline-none ring-purple-500/40 transition focus:ring-2 dark:border-white/10 dark:bg-white/5"
                placeholder="What would you like to talk about?"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              {status === "error" && (
                <p className="text-xs text-red-500">Something went wrong — please try again.</p>
              )}
              {status === "sent" && (
                <p className="text-xs text-emerald-500">Message sent successfully!</p>
              )}
              {(status === "idle" || status === "sending") && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your message is sent directly to my inbox.
                </p>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={status === "sending"}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-blue-500 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : status === "sent" ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Sent!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
