import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, "..", "bin", "install.mjs");

test("lists all 12 bundled skills", () => {
  const out = execFileSync(process.execPath, [BIN, "--list"], { encoding: "utf8" });
  assert.match(out, /Bundled QA Skills \(12\)/);
  assert.match(out, /qa-test-design/);
  assert.match(out, /qa-flaky-test-fixer/);
});

test("installs all skills to a custom destination directory", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "qa-skills-test-"));
  try {
    const out = execFileSync(process.execPath, [BIN, "--dest", tmp], { encoding: "utf8" });
    assert.match(out, /Installed 12 QA skills/);
    const installed = fs.readdirSync(tmp);
    assert.equal(installed.length, 12);
    assert.ok(fs.existsSync(path.join(tmp, "qa-pr-test-audit", "SKILL.md")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
