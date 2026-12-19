"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/profile";

type ResumeCtx = {
  resumeUrl: string;
  pickFile: () => void;
};

const Ctx = createContext<ResumeCtx>({ resumeUrl: profile.resume, pickFile: () => {} });

export function useResume() {
  return useContext(Ctx);
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      className="fixed bottom-6 left-1/2 z-[200] -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] shadow-lg"
    >
      <CheckCircle2 className="h-4 w-4" />
      {message}
    </motion.div>
  );
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeUrl, setResumeUrl] = useState(profile.resume);
  const [toast, setToast] = useState<string | null>(null);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (resumeUrl.startsWith("blob:")) URL.revokeObjectURL(resumeUrl);
  }, [resumeUrl]);

  function pickFile() {
    ref.current?.click();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeUrl(URL.createObjectURL(file));
    setToast(`Previewing CV locally: ${file.name}`);
  }

  return (
    <Ctx value={{ resumeUrl, pickFile }}>
      <input
        ref={ref}
        type="file"
        accept=".pdf"
        onChange={handleChange}
        hidden
        aria-label="Upload new resume"
      />
      {children}
      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </Ctx>
  );
}
