"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { ArrowUpRight, ChevronDown, Download, Eye, FileText, Upload, X } from "lucide-react";
import { profile, siteUrl } from "@/data/profile";
import styles from "./ResumeActions.module.css";

const filename = profile.resume.slice(1);
const githubUpload = `${profile.links.github}/Suresh_Portfolio/upload/main/public`;
const downloadName = "Suresh-Kanchamreddy-Resume.pdf";

type Draft = { file: File; url: string };

export function ResumeActions() {
  const actions = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [above, setAbove] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const url = draft?.url ?? profile.resume;
  const saveAs = draft ? filename : downloadName;

  useEffect(() => {
    if (draft) return () => URL.revokeObjectURL(draft.url);
  }, [draft]);

  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: Event) {
      if (!actions.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [expanded]);

  function closeMenu() {
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function review() {
    closeMenu();
    setOpen(true);
    dialog.current?.showModal();
  }

  function discard() {
    setError("");
    setMessage("");
    setDraft(null);
  }

  async function selectPdf(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    try {
      if (!/\.pdf$/i.test(file.name) || file.size > 25 * 1024 * 1024) {
        setError("Choose a PDF up to 25 MB.");
        return;
      }
      const header = await file.slice(0, 5).text();
      const tail = await file.slice(-1024).text();
      if (header !== "%PDF-" || !tail.includes("%%EOF")) {
        setError("This PDF looks incomplete. Export it again and retry.");
        return;
      }
      const pdf = new Blob([file], { type: "application/pdf" });
      setDraft({ file, url: URL.createObjectURL(pdf) });
      setMessage("");
      review();
    } catch {
      setError("Couldn’t read this file. Choose another PDF.");
    }
  }

  async function verifyPublished() {
    if (!draft) return;
    setChecking(true);
    setMessage("");
    try {
      const response = await fetch(new URL(profile.resume, siteUrl), {
        cache: "no-store", signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error();
      const live = new Uint8Array(await response.arrayBuffer());
      const selected = new Uint8Array(await draft.file.arrayBuffer());
      if (live.length === selected.length && live.every((byte, i) => byte === selected[i])) {
        setDraft(null);
        setMessage("Your selected PDF is live.");
      } else {
        setMessage("The live CV is different. If you just committed, wait for deployment and check again.");
      }
    } catch {
      setMessage("Couldn’t check the live CV. Try again when you’re online.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <>
      <div className={styles.actions} ref={actions}
        onKeyDown={event => { if (expanded && event.key === "Escape") closeMenu(); }}>
        <input ref={input} hidden type="file" accept=".pdf,application/pdf"
          aria-label="Select résumé PDF" onChange={selectPdf} />
        <button type="button" className="btn" ref={trigger}
          aria-expanded={expanded} aria-controls="resume-options"
          onClick={event => {
            const rect = event.currentTarget.getBoundingClientRect();
            setAbove(window.innerHeight - rect.bottom < 170 && rect.top > 245);
            setExpanded(!expanded);
          }}>
          <FileText size={17}/> Résumé <ChevronDown size={16}/>
        </button>
        <div id="resume-options" className={styles.options} hidden={!expanded} data-above={above}>
          <button type="button" onClick={review} aria-haspopup="dialog">
            <Eye size={17}/> Review
          </button>
          <a href={url} download={saveAs} onClick={closeMenu}>
            <Download size={17}/> Download CV
          </a>
          <button type="button" disabled={checking} title="Choose a PDF for private review"
            onClick={() => { closeMenu(); input.current?.click(); }}>
            <Upload size={17}/> Upload PDF
          </button>
        </div>
      </div>
      {error && <p className={styles.note} role="alert">{error}</p>}
      {draft && (
        <div className={styles.note}>
          <span>Private preview · {draft.file.name}</span>
          <button type="button" disabled={checking} onClick={discard}>Restore live CV</button>
        </div>
      )}
      <dialog className={styles.viewer} ref={dialog} aria-labelledby="resume-title"
        onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className={styles.body}>
          <div className={styles.heading}>
            <FileText size={23}/>
            <div>
              <h2 id="resume-title">{draft ? "Private résumé preview" : "Review résumé"}</h2>
              <p>{draft ? draft.file.name : profile.name}</p>
            </div>
            <button type="button" className="icon" aria-label="Close review" onClick={() => dialog.current?.close()}>
              <X size={20}/>
            </button>
          </div>
          {draft && (
            <details className={styles.publish}>
              <summary>Publish this résumé <span>Owner only</span></summary>
              <p>This preview stays in this tab. To update the public CV, use <strong>Update Resume.cmd</strong> on your PC or follow these steps.</p>
              <ol>
                <li><a href={draft.url} download={filename}>Save a copy</a> named <strong>{filename}</strong>.</li>
                <li><a href={githubUpload} target="_blank" rel="noopener noreferrer">Open GitHub upload ↗</a>, select that copy and commit to <strong>main</strong>. The PDF and its history will be public.</li>
                <li>After Vercel deploys, <button type="button" onClick={verifyPublished} disabled={checking}>{checking ? "checking…" : "check the live CV"}</button>.</li>
              </ol>
            </details>
          )}
          {message && <p role="status" className={styles.status}>{message}</p>}
          {open && <iframe key={url} title="Résumé PDF" src={url + "#view=FitH"} />}
          <div className={styles.controls}>
            <a href={url} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight size={16}/></a>
            {draft && <button type="button" onClick={discard} disabled={checking}>Discard</button>}
            <a className="btn primary" href={url} download={saveAs}><Download size={16}/> Download CV</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
