"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { gmailComposeUrl, profile } from "@/data/profile";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copy, setCopy] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const result = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!result.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy("Copied");
    } catch {
      setCopy("Select the address to copy it");
    }
    setTimeout(() => setCopy(""), 2600);
  }

  return (
    <section id="contact" className="block-section">
      <div className="wrap split">
        <div>
          <h2>Let’s talk<span>.</span></h2>
          <p className="lead">I’m open to AI/ML engineering and data analyst roles. Have a project or an opportunity in mind?</p>
          <div className="row email">
            <a href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" title="Compose in Gmail">
              <Mail size={19}/>{profile.email}
            </a>
            <button className="icon" aria-label="Copy email" onClick={copyEmail}>
              {copy === "Copied" ? <Check size={16}/> : <Copy size={16}/>}
            </button>
            <span role="status">{copy}</span>
          </div>
          <a href={`tel:${profile.phone.replaceAll("-", "")}`}><Phone size={19}/>{profile.phone}</a>
          <div className="row networks">
            <a href={profile.links.github} target="_blank" rel="noreferrer"><FaGithub />GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin />LinkedIn</a>
          </div>
        </div>
        <form className="panel" action="https://formspree.io/f/mqpakjka" method="post" onSubmit={submit}
          onChange={() => { if (status !== "sending") setStatus("idle"); }}>
          <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
          <label>Email<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" /></label>
          <label>Message<textarea name="message" required rows={4} placeholder="Tell me about your project or role" /></label>
          <button className="btn primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"} <Send size={16} /></button>
          <div role="status">
            {status === "sent" && "Thanks, your message was sent."}
            {status === "error" && "Couldn’t send your message. Please try again or email me directly."}
          </div>
        </form>
      </div>
    </section>
  );
}
