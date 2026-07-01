import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const COPY_ROOTS = ["src/components/site", "src/routes"];
const EXTENSIONS = new Set([".ts", ".tsx"]);
const SKIP_PARTS = new Set(["api", "__tests__"]);
// Word boundaries: use Unicode-aware lookarounds so accented letters such as
// "ã" in "botão" (PT-BR for "button") count as word characters and don't
// trigger the standalone "bot" rule.
const NON_WORD = String.raw`(?:^|[^\p{L}\p{N}_])`;
const NON_WORD_END = String.raw`(?:[^\p{L}\p{N}_]|$)`;
const wb = (term) => new RegExp(`${NON_WORD}${term}${NON_WORD_END}`, "iu");

const FORBIDDEN_COPY = [
  ["AI", wb("AI")],
  ["Artificial Intelligence", wb(String.raw`Artificial\s+Intelligence`)],
  ["chatbot", wb("chatbot")],
  ["bot", wb("bot")],
  ["automated guidance", wb(String.raw`automated\s+guidance`)],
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
          failures.push(
            `${relative(ROOT, file)}:${index + 1} contains forbidden copy term "${label}"`,
          );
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
