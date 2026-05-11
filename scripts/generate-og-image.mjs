/**
 * Builds public/og.png (1200×630) from an inline SVG.
 * Requires `sharp` (already pulled in via Next.js).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const svgPath = join(projectRoot, "scripts", "og-template.svg");

const svg = readFileSync(svgPath, "utf8");

const outPath = join(projectRoot, "public", "og.png");

await sharp(Buffer.from(svg)).png().toFile(outPath);

// eslint-disable-next-line no-console
console.log(`Wrote ${outPath}`);
