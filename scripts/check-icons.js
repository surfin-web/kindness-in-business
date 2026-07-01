#!/usr/bin/env node
// Pre-build validation: ensures favicon/Apple touch/manifest icons exist and look valid.
// On failure prints a detailed report listing every missing/invalid item and the URL
// the browser would request, so the issue can be fixed in one pass.
import { statSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/** @type {{path:string,url:string,minSize:number,expect?:{w:number,h:number},note?:string}[]} */
const required = [
  {
    path: "public/favicon.ico",
    url: "/favicon.ico",
    minSize: 1000,
    note: "multi-size ICO (16/32/48/64)",
  },
  {
    path: "public/favicon-16x16.png",
    url: "/favicon-16x16.png",
    minSize: 100,
    expect: { w: 16, h: 16 },
  },
  {
    path: "public/favicon-32x32.png",
    url: "/favicon-32x32.png",
    minSize: 100,
    expect: { w: 32, h: 32 },
  },
  {
    path: "public/apple-touch-icon.png",
    url: "/apple-touch-icon.png",
    minSize: 100,
    expect: { w: 180, h: 180 },
    note: "iOS Add to Home Screen",
  },
  {
    path: "public/icons/icon-48x48.png",
    url: "/icons/icon-48x48.png",
    minSize: 100,
    expect: { w: 48, h: 48 },
  },
  {
    path: "public/icons/icon-64x64.png",
    url: "/icons/icon-64x64.png",
    minSize: 100,
    expect: { w: 64, h: 64 },
  },
  {
    path: "public/icons/icon-128x128.png",
    url: "/icons/icon-128x128.png",
    minSize: 100,
    expect: { w: 128, h: 128 },
  },
  {
    path: "public/icons/icon-192x192.png",
    url: "/icons/icon-192x192.png",
    minSize: 100,
    expect: { w: 192, h: 192 },
  },
  {
    path: "public/icons/icon-256x256.png",
    url: "/icons/icon-256x256.png",
    minSize: 100,
    expect: { w: 256, h: 256 },
  },
  {
    path: "public/icons/icon-512x512.png",
    url: "/icons/icon-512x512.png",
    minSize: 100,
    expect: { w: 512, h: 512 },
  },
  { path: "public/site.webmanifest", url: "/site.webmanifest", minSize: 100, note: "PWA manifest" },
];

// Tiny PNG dimension reader (IHDR chunk).
function readPngDims(absPath) {
  try {
    const buf = readFileSync(absPath);
    if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  } catch (err) {
    return null;
  }
}

const issues = [];
const ok = [];

for (const item of required) {
  const abs = resolve(root, item.path);
  if (!existsSync(abs)) {
    issues.push({ ...item, reason: "MISSING" });
    continue;
  }
  let stats;
  try {
    stats = statSync(abs);
  } catch (err) {
    issues.push({ ...item, reason: `failed to read file: ${err.message}` });
    continue;
  }
  const size = stats.size;
  if (size < item.minSize) {
    issues.push({ ...item, reason: `too small (${size}b < ${item.minSize}b)` });
    continue;
  }
  if (item.expect && item.path.endsWith(".png")) {
    const dims = readPngDims(abs);
    if (!dims) {
      issues.push({ ...item, reason: "not a valid PNG" });
      continue;
    }
    if (dims.w !== item.expect.w || dims.h !== item.expect.h) {
      issues.push({
        ...item,
        reason: `wrong dimensions ${dims.w}x${dims.h}, expected ${item.expect.w}x${item.expect.h}`,
      });
      continue;
    }
  }
  ok.push({ ...item, size });
}

// Manifest cross-check: every icon listed in site.webmanifest must exist on disk.
const manifestAbs = resolve(root, "public/site.webmanifest");
if (existsSync(manifestAbs)) {
  try {
    const manifest = JSON.parse(readFileSync(manifestAbs, "utf8"));
    if (!manifest.icons || !Array.isArray(manifest.icons)) {
      issues.push({
        path: "public/site.webmanifest",
        url: "/site.webmanifest",
        minSize: 0,
        reason: "missing 'icons' array",
      });
    } else {
      for (const icon of manifest.icons) {
        if (!icon.src) {
          issues.push({
            path: "public/site.webmanifest",
            url: "/site.webmanifest",
            minSize: 0,
            reason: "icon missing 'src' property",
          });
          continue;
        }
        const rel = icon.src.replace(/^\//, "");
        const abs = resolve(root, "public", rel);
        if (!existsSync(abs)) {
          issues.push({
            path: `public/${rel}`,
            url: icon.src,
            minSize: 0,
            reason: `referenced by site.webmanifest but MISSING`,
          });
        }
      }
    }
  } catch (err) {
    issues.push({
      path: "public/site.webmanifest",
      url: "/site.webmanifest",
      minSize: 0,
      reason: `invalid JSON: ${err.message}`,
    });
  }
}

for (const o of ok) console.log(`  ✓ ${o.path} (${o.size}b)${o.note ? ` — ${o.note}` : ""}`);

if (issues.length) {
  console.error("\n[check-icons] ✗ Validation FAILED — " + issues.length + " issue(s):\n");
  console.error("  file".padEnd(48) + "url".padEnd(36) + "problem");
  console.error("  " + "-".repeat(96));
  for (const i of issues) {
    console.error(
      "  " +
        (i.path || "").padEnd(46) +
        " " +
        (i.url || "").padEnd(34) +
        " " +
        (i.reason || "unknown error"),
    );
  }
  console.error(
    "\n  Fix: regenerate missing assets with ImageMagick, e.g.\n" +
      '    magick -size 192x192 xc:"#1a2238" -fill white -gravity center \\\n' +
      "      -pointsize 120 -draw \"text 0,0 'K'\" public/icons/icon-192x192.png\n",
  );
  process.exit(1);
}

console.log(
  "\n[check-icons] ✓ All favicon, Apple touch icon, and manifest assets present and correctly sized.",
);
