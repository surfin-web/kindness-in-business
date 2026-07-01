import { existsSync, lstatSync } from "node:fs";
import { join } from "node:path";

const stray = join(process.cwd(), "#");

if (existsSync(stray)) {
  const kind = lstatSync(stray).isDirectory() ? "directory" : "file";
  console.error(
    `[check-root] Stray "${kind}" named "#" in project root breaks Vite (resolves "#/index.html" incorrectly).`,
  );
  console.error(`[check-root] Remove it, then rebuild:\n  rm -rf '${stray}'`);
  process.exit(1);
}

console.log("[check-root] ✓ Project root has no stray # file or folder.");
