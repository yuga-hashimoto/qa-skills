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

const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_NAMES = ["claude", "anthropic"];
const MAX_SKILL_LINES = 500;
const UNSAFE_PATTERNS = [
  { label: "pipe-to-shell remote execution", re: /\b(curl|wget)\b[^\n|]*\|\s*(sh|bash|zsh)\b/i },
  { label: "prompt-injection override phrase", re: /\b(ignore|disregard)\s+(all\s+)?(previous|prior)\s+instructions\b/i },
  { label: "sensitive credential path access", re: /(~\/\.ssh\/id_rsa|\/etc\/shadow)/i },
];

for (const d of dirs) {
  const skillPath = path.join(SKILLS_DIR, d.name, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    console.error(`Missing SKILL.md in ${d.name}`);
    errors++;
    continue;
  }
  const text = fs.readFileSync(skillPath, "utf8");
  const lineCount = text.split(/\r?\n/).length;
  if (lineCount > MAX_SKILL_LINES) {
    console.error(`${d.name}/SKILL.md exceeds ${MAX_SKILL_LINES}-line agentskills.io budget (got ${lineCount})`);
    errors++;
  }
  for (const check of UNSAFE_PATTERNS) {
    if (check.re.test(text)) {
      console.error(`Safety audit failed in ${d.name}/SKILL.md: detected ${check.label}`);
      errors++;
    }
  }
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    console.error(`Missing YAML frontmatter in ${d.name}/SKILL.md`);
    errors++;
    continue;
  }
  const fm = match[1];
  const body = match[2].trim();
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  const descMatch = fm.match(/^description:\s*(.+)$/m);
  const skillName = nameMatch ? nameMatch[1].trim() : "";
  const desc = descMatch ? descMatch[1].trim() : "";

  if (!skillName || skillName !== d.name) {
    console.error(`Frontmatter name mismatch in ${d.name}/SKILL.md`);
    errors++;
  } else if (skillName.length > 64 || !NAME_RE.test(skillName) || RESERVED_NAMES.some((r) => skillName.includes(r))) {
    console.error(`Invalid Agent Skills name "${skillName}" in ${d.name}/SKILL.md`);
    errors++;
  }
  if (!desc || desc.length < 20 || desc.length > 1024) {
    console.error(`Description must be 20-1024 chars in ${d.name}/SKILL.md (got ${desc.length})`);
    errors++;
  }
  if (body.length < 50) {
    console.error(`Skill body too short in ${d.name}/SKILL.md`);
    errors++;
  }
}

const ROOT_DIR = path.resolve(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf8"));
const pluginJsonPath = path.join(ROOT_DIR, ".claude-plugin", "plugin.json");
const marketJsonPath = path.join(ROOT_DIR, ".claude-plugin", "marketplace.json");
if (!fs.existsSync(pluginJsonPath) || !fs.existsSync(marketJsonPath)) {
  console.error("Missing .claude-plugin/plugin.json or marketplace.json");
  errors++;
} else {
  const plugin = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));
  const market = JSON.parse(fs.readFileSync(marketJsonPath, "utf8"));
  if (plugin.name !== pkg.name || plugin.version !== pkg.version) {
    console.error(`plugin.json name/version mismatch with package.json (${plugin.name}@${plugin.version} vs ${pkg.name}@${pkg.version})`);
    errors++;
  }
  const hasEntry = Array.isArray(market.plugins) && market.plugins.some((p) => p.name === plugin.name && p.source === "./");
  if (!hasEntry) {
    console.error("marketplace.json must list plugin with matching name and source './'");
    errors++;
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`Validated ${dirs.length} skills + Claude Code plugin manifest successfully (AAIF spec + static safety audit passed).`);
