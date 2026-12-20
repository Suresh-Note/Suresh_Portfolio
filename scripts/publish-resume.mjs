import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync, statSync, unlinkSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const repository = "https://github.com/Suresh-Note/Suresh_Portfolio.git";
const target = "public/resume-ai-ml-engineer.pdf";
const liveUrl = "https://suresh-portfolio-gilt.vercel.app/resume-ai-ml-engineer.pdf";

export function readResume(path) {
  const file = statSync(path);
  if (!file.isFile() || extname(path).toLowerCase() !== ".pdf" || file.size > 100 * 1024 * 1024) {
    throw new Error("Select a PDF file up to 100 MB.");
  }
  const pdf = readFileSync(path);
  if (pdf.subarray(0, 5).toString() !== "%PDF-" || !pdf.subarray(-1024).includes("%%EOF")) {
    throw new Error("The PDF appears incomplete. Export it again and retry.");
  }
  return pdf;
}

export function publish(pdf, cwd = root, expectedRemote = repository) {
  function git(args, options = {}) {
    return execFileSync("git", args, {
      cwd, encoding: "utf8", stdio: ["pipe", "pipe", "inherit"], ...options,
    }).trim();
  }

  const fetchUrl = git(["remote", "get-url", "origin"]);
  const pushUrl = git(["remote", "get-url", "--push", "--all", "origin"]);
  if (fetchUrl !== expectedRemote || pushUrl !== expectedRemote) {
    throw new Error("This folder is not connected to the expected portfolio repository.");
  }
  git(["fetch", "--no-tags", "origin", "refs/heads/main:refs/remotes/origin/main"]);
  const base = git(["rev-parse", "refs/remotes/origin/main"]);
  const blob = git(["hash-object", "-w", "--stdin"], { input: pdf });
  const changed = git(["rev-parse", base + ":" + target]) !== blob;
  let revision = base;

  if (changed) {
    // Build a one-file commit from the remote branch, independent of local edits or commits.
    const index = join(git(["rev-parse", "--absolute-git-dir"]), "resume-" + randomUUID());
    const env = { ...process.env, GIT_INDEX_FILE: index };
    git(["read-tree", base], { env });
    try {
      git(["update-index", "--add", "--cacheinfo", "100644", blob, target], { env });
      const tree = git(["write-tree"], { env });
      revision = git(["commit-tree", tree, "-p", base, "-m", "Update portfolio resume"]);
    } finally {
      unlinkSync(index);
    }
    // A concurrent change on GitHub must stop this push. Never force it.
    git(["push", "origin", revision + ":refs/heads/main"]);
  }

  // Local development can continue even when this checkout has unrelated work.
  try {
    if (git(["branch", "--show-current"]) === "main" && !git(["status", "--porcelain"])) {
      git(["merge", "--ff-only", revision]);
    } else {
      console.log("Your local work was left untouched. Sync main when ready.");
    }
  } catch {
    console.warn("GitHub has the PDF. Your local checkout could not fast-forward.");
  }
  return { changed, revision };
}

export async function isLive(pdf, request = fetch) {
  const response = await request(liveUrl, {
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  return response.ok && Buffer.from(await response.arrayBuffer()).equals(pdf);
}

function runDialog(args) {
  return execFileSync("powershell.exe", ["-NoProfile", "-STA", ...args], {
    encoding: "utf8", stdio: ["ignore", "pipe", "inherit"],
  }).trim();
}

async function main() {
  const path = runDialog(["-File", join(root, "scripts", "choose-resume.ps1")]);
  if (!path) return;
  const pdf = readResume(path);
  console.log("Checking GitHub and uploading only the selected PDF...");
  const { changed, revision } = publish(pdf);
  console.log(changed ? "Published to GitHub." : "GitHub already has this PDF.", revision.slice(0, 7));
  console.log("Waiting for your live portfolio to serve the new PDF...");
  const deadline = Date.now() + 150000;
  do {
    if (await isLive(pdf).catch(() => false)) {
      console.log("Verified:", liveUrl);
      runDialog(["-Command", "Add-Type -AssemblyName System.Windows.Forms; [void][Windows.Forms.MessageBox]::Show('Your resume is live. View CV and Download CV now use the selected PDF.', 'Portfolio updated')"]);
      return;
    }
    await delay(5000);
  } while (Date.now() < deadline);
  throw new Error("GitHub has the PDF, but the live file is not verified yet. Check Vercel and " + liveUrl);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
