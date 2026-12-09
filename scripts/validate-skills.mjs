#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = path.resolve(__dirname, "..", "skills");

const dirs = fs.readdirSync(SKILLS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
let errors = 0;

if (dirs.length === 0) {
  console.error("No skill directories found.");
  process.exit(1);
}

for (const d of dirs) {
  const skillPath = path.join(SKILLS_DIR, d.name, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    console.error(`Missing SKILL.md in ${d.name}`);
    errors++;
    continue;
  }
  const text = fs.readFileSync(skillPath, "utf8");
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    console.error(`Missing YAML frontmatter in ${d.name}/SKILL.md`);
    errors++;
    continue;
  }
  const fm = match[1];
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  const descMatch = fm.match(/^description:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== d.name) {
    console.error(`Frontmatter name mismatch in ${d.name}/SKILL.md`);
    errors++;
  }
  if (!descMatch || descMatch[1].trim().length < 20) {
    console.error(`Description missing or too short in ${d.name}/SKILL.md`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`Validated ${dirs.length} skills successfully.`);
