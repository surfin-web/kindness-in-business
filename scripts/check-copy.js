import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const COPY_ROOTS = ["src/components/site", "src/routes"];
const EXTENSIONS = new Set([".ts", ".tsx"]);
const SKIP_PARTS = new Set(["api", "__tests__"]);
const FORBIDDEN_COPY = [
  ["AI", /\bAI\b/i],
  ["Artificial Intelligence", /\bArtificial\s+Intelligence\b/i],
  ["chatbot", /\bchatbot\b/i],
  ["bot", /\bbot\b/i],
  ["automated guidance", /\bautomated\s+guidance\b/i],
];

function extensionOf(filePath) {
  const match = filePath.match(/\.[^.]+$/);
  return match?.[0] ?? "";
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const rel = relative(ROOT, fullPath);
    if (rel.split(/[\\/]/).some((part) => SKIP_PARTS.has(part))) continue;

    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      walk(fullPath, files);
    } else if (EXTENSIONS.has(extensionOf(fullPath))) {
      files.push(fullPath);
    }
  }
  return files;
}

const failures = [];

for (const root of COPY_ROOTS) {
  for (const file of walk(join(ROOT, root))) {
    const text = readFileSync(file, "utf8");
    const lines = text.split(/\r?\n/);
    lines.forEach((line, index) => {
      FORBIDDEN_COPY.forEach(([label, pattern]) => {
        if (pattern.test(line)) {
          failures.push(`${relative(ROOT, file)}:${index + 1} contains forbidden copy term "${label}"`);
        }
      });
    });
  }
}

if (failures.length > 0) {
  console.error("Website copy scan failed:\n" + failures.join("\n"));
  process.exit(1);
}

console.log("Website copy scan passed.");