import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import test from "node:test";
import { isLive, publish, readResume } from "./publish-resume.mjs";

const target = "public/resume-ai-ml-engineer.pdf";
const before = Buffer.from("%PDF-1.5\noriginal\n%%EOF");
const after = Buffer.from("%PDF-1.5\nupdated\n%%EOF");

function workspace(t) {
  const parent = resolve(tmpdir());
  const dir = mkdtempSync(join(parent, "resume-test-"));
  t.after(() => {
    assert.equal(dirname(dir), parent);
    assert.match(basename(dir), /^resume-test-[a-zA-Z0-9]{6}$/);
    rmSync(dir, { recursive: true, force: true });
  });
  return dir;
}

function fixture(t) {
  const dir = workspace(t);
  const remote = join(dir, "remote.git");
  const cwd = join(dir, "working copy");
  mkdirSync(cwd);
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "--bare", "-b", "main", remote);
  git("init", "-b", "main");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.com");
  git("config", "commit.gpgsign", "false");
  git("config", "core.autocrlf", "false");
  git("remote", "add", "origin", remote);
  mkdirSync(join(cwd, "public"));
  writeFileSync(join(cwd, target), before);
  git("add", target);
  git("commit", "-m", "Initial resume");
  git("push", "origin", "main");
  return { cwd, remote, git };
}

test("accepts PDF paths with spaces and rejects renamed or incomplete files", t => {
  const dir = workspace(t);
  const path = join(dir, "My CV (updated).PDF");
  writeFileSync(path, after);
  assert.deepEqual(readResume(path), after);
  writeFileSync(path, "plain text");
  assert.throws(() => readResume(path), /incomplete/);
  writeFileSync(path, "%PDF-1.5");
  assert.throws(() => readResume(path), /incomplete/);
});

test("publishes the selected file, updates a clean checkout and skips duplicates", t => {
  const { cwd, remote, git } = fixture(t);
  assert.throws(() => publish(after, cwd, "wrong remote"), /not connected/);
  const result = publish(after, cwd, remote);
  assert.equal(result.changed, true);
  assert.equal(git("rev-parse", "HEAD"), result.revision);
  assert.equal(git("--git-dir", remote, "show", "main:" + target), after.toString());
  assert.deepEqual(readFileSync(join(cwd, target)), after);
  assert.equal(git("status", "--porcelain"), "");
  assert.deepEqual(publish(after, cwd, remote), { changed: false, revision: result.revision });
});

test("does not upload local commits, staged work or edits to the local PDF", t => {
  const { cwd, remote, git } = fixture(t);
  const original = git("rev-parse", "HEAD");
  writeFileSync(join(cwd, "local.txt"), "unpublished");
  git("add", "local.txt");
  git("commit", "-m", "Local only");
  writeFileSync(join(cwd, "local.txt"), "staged");
  git("add", "local.txt");
  writeFileSync(join(cwd, target), "local draft");
  const head = git("rev-parse", "HEAD");
  const status = git("status", "--porcelain");
  const { revision } = publish(after, cwd, remote);
  assert.equal(git("rev-parse", revision + "^"), original);
  assert.equal(git("diff", "--name-only", original, revision), target);
  assert.equal(git("rev-parse", "HEAD"), head);
  assert.equal(git("status", "--porcelain"), status);
  assert.equal(git("show", ":local.txt"), "staged");
  assert.equal(readFileSync(join(cwd, target), "utf8"), "local draft");
});

test("only reports success when the deployed PDF matches the selected bytes", async () => {
  assert.equal(await isLive(after, () => new Response(before)), false);
  assert.equal(await isLive(after, () => new Response(after, { status: 404 })), false);
  assert.equal(await isLive(after, () => new Response(after)), true);
});
