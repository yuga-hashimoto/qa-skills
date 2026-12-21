import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.resolve(__dirname, "..", "bin", "install.mjs");

test("lists all 16 bundled skills", () => {
  const out = execFileSync(process.execPath, [BIN, "--list"], { encoding: "utf8" });
  assert.match(out, /Bundled QA Skills \(16\)/);
  assert.match(out, /qa-test-design/);
  assert.match(out, /qa-mutation-check/);
  assert.match(out, /qa-assertion-diff-guard/);
  assert.match(out, /qa-false-green-review/);
  assert.match(out, /qa-llm-eval-design/);
});

test("installs all skills to a custom destination directory", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "qa-skills-test-"));
  try {
    const out = execFileSync(process.execPath, [BIN, "--dest", tmp], { encoding: "utf8" });
    assert.match(out, /Installed 16 QA skills/);
    const installed = fs.readdirSync(tmp);
    assert.equal(installed.length, 16);
    assert.ok(fs.existsSync(path.join(tmp, "qa-pr-test-audit", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(tmp, "qa-mutation-check", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(tmp, "qa-false-green-review", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(tmp, "qa-llm-eval-design", "SKILL.md")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("supports selective --skill installation", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "qa-skills-select-"));
  try {
    const out = execFileSync(
      process.execPath,
      [BIN, "--dest", tmp, "--skill", "qa-mutation-check,qa-assertion-diff-guard"],
      { encoding: "utf8" }
    );
    assert.match(out, /Installed 2 QA skills/);
    const installed = fs.readdirSync(tmp).sort();
    assert.deepEqual(installed, ["qa-assertion-diff-guard", "qa-mutation-check"]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
