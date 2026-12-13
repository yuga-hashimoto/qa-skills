#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_SRC = path.resolve(__dirname, "..", "skills");

const TARGETS = {
  claude: path.join(os.homedir(), ".claude", "skills"),
  codex: path.join(os.homedir(), ".codex", "skills"),
  gemini: path.join(os.homedir(), ".gemini", "skills"),
  cursor: path.join(process.cwd(), ".cursor", "skills"),
  agents: path.join(process.cwd(), ".agents", "skills"),
};

function parseArgs(argv) {
  const args = { agent: "claude", scope: "global", list: false, help: false, dest: null, skills: [] };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--list" || a === "-l") args.list = true;
    else if (a === "--help" || a === "-h") args.help = true;
    else if (a === "--project") args.scope = "project";
    else if (a === "--agent" && argv[i + 1]) args.agent = argv[++i];
    else if (a === "--dest" && argv[i + 1]) args.dest = argv[++i];
    else if (a === "--skill" && argv[i + 1]) {
      args.skills = args.skills.concat(argv[++i].split(",").map((s) => s.trim()).filter(Boolean));
    }
  }
  return args;
}

function getSkills() {
  return fs.readdirSync(SKILLS_SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(SKILLS_SRC, d.name, "SKILL.md")))
    .map((d) => d.name)
    .sort();
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

const args = parseArgs(process.argv);
const skills = getSkills();

if (args.help) {
  console.log(`qa-skills — Install production-grade QA & Testing Agent Skills

Usage:
  npx github:yuga-hashimoto/qa-skills [options]

Options:
  --agent <claude|codex|gemini|cursor|agents|all>  Target agent (default: claude)
  --skill <name1,name2>                            Install only specific skill(s)
  --project                                        Install into current project (.claude/skills, etc.)
  --dest <path>                                    Install into a custom directory
  --list                                           List all bundled skills
  --help                                           Show help
`);
  process.exit(0);
}

if (args.list) {
  console.log(`Bundled QA Skills (${skills.length}):`);
  for (const s of skills) console.log(`  - ${s}`);
  process.exit(0);
}

let selected = skills;
if (args.skills.length > 0) {
  const unknown = args.skills.filter((s) => !skills.includes(s));
  if (unknown.length > 0) {
    console.error(`Unknown skill(s): ${unknown.join(", ")}. Run --list to see available skills.`);
    process.exit(1);
  }
  selected = args.skills;
}

const agentList = args.agent === "all" ? Object.keys(TARGETS) : [args.agent];
for (const agent of agentList) {
  let destRoot = args.dest;
  if (!destRoot) {
    if (args.scope === "project") {
      destRoot = path.join(process.cwd(), `.${agent}`, "skills");
    } else if (TARGETS[agent]) {
      destRoot = TARGETS[agent];
    } else {
      console.error(`Unknown agent: ${agent}. Supported: claude, codex, gemini, cursor, agents, all`);
      process.exit(1);
    }
  }
  for (const skill of selected) {
    copyDir(path.join(SKILLS_SRC, skill), path.join(destRoot, skill));
  }
  console.log(`Installed ${selected.length} QA skills to ${destRoot}`);
}
