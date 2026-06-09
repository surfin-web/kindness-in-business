#!/usr/bin/env node
// Pre-build validation: ensures favicon/Apple touch/manifest icons exist and are non-empty.
import { statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const required = [
  { path: "public/favicon.ico", minSize: 1000, note: "multi-size ICO (16/32/48/64)" },
  { path: "public/favicon-16x16.png", minSize: 100 },
  { path: "public/favicon-32x32.png", minSize: 200 },
  { path: "public/apple-touch-icon.png", minSize: 500, note: "180x180 for iOS" },
  { path: "public/icons/icon-48x48.png", minSize: 200 },
  { path: "public/icons/icon-64x64.png", minSize: 300 },
  { path: "public/icons/icon-128x128.png", minSize: 500 },
  { path: "public/icons/icon-192x192.png", minSize: 500 },
  { path: "public/icons/icon-256x256.png", minSize: 600 },
  { path: "public/icons/icon-512x512.png", minSize: 1000 },
  { path: "public/site.webmanifest", minSize: 100 },
];

const errors = [];
for (const { path, minSize, note } of required) {
  const abs = resolve(root, path);
  try {
    const { size } = statSync(abs);
    if (size < minSize) {
      errors.push(`  ✗ ${path} is suspiciously small (${size} bytes < ${minSize})`);
    } else {
      console.log(`  ✓ ${path} (${size}b)${note ? ` — ${note}` : ""}`);
    }
  } catch {
    errors.push(`  ✗ ${path} is MISSING${note ? ` (${note})` : ""}`);
  }
}

if (errors.length) {
  console.error("\n[check-icons] Icon validation failed:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("\n[check-icons] All favicon, Apple touch icon, and manifest assets present.");
