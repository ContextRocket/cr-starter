#!/usr/bin/env node
/** Validate the starter's single curated semantic palette and key contrast pairs. */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { contrastRatio } from "./theme-contrast.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const configFlag = args.indexOf("--config");
const configPath = configFlag >= 0
  ? args[configFlag + 1]
  : undefined;
if (configFlag >= 0 && !configPath) {
  console.error("Usage: node scripts/validate-theme.mjs [--config <site.json>]");
  process.exit(2);
}
const sitePath = configPath
  ? resolve(process.cwd(), configPath)
  : resolve(root, "../config/site.json");
const site = JSON.parse(readFileSync(sitePath, "utf8"));
const tokens = site.theme?.tokens;
const required = ["--background", "--foreground", "--card", "--primary", "--muted", "--muted-foreground", "--border", "--ring"];
const missing = required.filter((key) => typeof tokens?.[key] !== "string" || !tokens[key].trim());
if (missing.length) {
  console.error(`validate-theme: missing theme.tokens: ${missing.join(", ")}`);
  process.exit(1);
}

const fontFaces = site.theme?.fontFaces ?? [];
if (!Array.isArray(fontFaces)) {
  console.error("validate-theme: theme.fontFaces must be a list");
  process.exit(1);
}
const fontCssUrl = /^https:\/\/contextrocket\.cdn\.contextrocket\.com\/fonts\/[a-z0-9]+(?:-[a-z0-9]+)*\/[0-9]+(?:\.[0-9]+){1,2}\/fonts\.css$/;
for (const [index, face] of fontFaces.entries()) {
  const expectedSlug = typeof face?.family === "string"
    ? face.family.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    : "";
  const actualSlug = typeof face?.stylesheet === "string"
    ? face.stylesheet.match(/\/fonts\/([a-z0-9]+(?:-[a-z0-9]+)*)\//)?.[1]
    : undefined;
  if (
    !face ||
    typeof face.family !== "string" ||
    !face.family.trim() ||
    /[<>;{}]/.test(face.family) ||
    typeof face.stylesheet !== "string" ||
    !fontCssUrl.test(face.stylesheet) ||
    actualSlug !== expectedSlug
  ) {
    console.error(`validate-theme: theme.fontFaces[${index}] is not a versioned ContextRocket font`);
    process.exit(1);
  }
}

const contrastPairs = [
  ["--foreground", "--background", 4.5],
  ["--foreground", "--card", 4.5],
  ["--card-foreground", "--card", 4.5],
  ["--popover-foreground", "--popover", 4.5],
  ["--muted-foreground", "--background", 4.5],
  ["--muted-foreground", "--muted", 4.5],
  ["--text-secondary", "--background", 4.5],
  ["--text-tertiary", "--background", 4.5],
  ["--primary-foreground", "--primary", 4.5],
  ["--primary-foreground", "--primary-hover", 4.5],
  ["--brand-accent-foreground", "--brand-accent", 4.5],
  ["--brand-accent-foreground", "--brand-accent-hover", 4.5],
  ["--secondary-foreground", "--secondary", 4.5],
  ["--tertiary-foreground", "--tertiary", 4.5],
  ["--warning-foreground", "--warning", 4.5],
  ["--success-foreground", "--success", 4.5],
  ["--info-foreground", "--info", 4.5],
  ["--destructive-foreground", "--destructive", 4.5],
  ["--error-foreground", "--error", 4.5],
  ["--ring", "--background", 3],
  ["--ring", "--card", 3],
];
const contrastFailures = [];
const uncheckedColors = [];
for (const [foregroundToken, backgroundToken, minimum] of contrastPairs) {
  const foreground = tokens[foregroundToken];
  const background = tokens[backgroundToken];
  if (typeof foreground !== "string" || typeof background !== "string") continue;
  const ratio = contrastRatio(foreground, background, tokens["--background"]);
  if (ratio === null) {
    uncheckedColors.push(`${foregroundToken} / ${backgroundToken}`);
  } else if (ratio < minimum) {
    contrastFailures.push(
      `${foregroundToken} on ${backgroundToken}: ${ratio.toFixed(2)}:1 (requires ${minimum}:1)`,
    );
  }
}

if (uncheckedColors.length || contrastFailures.length) {
  for (const pair of uncheckedColors) {
    console.error(`validate-theme: cannot measure contrast for ${pair}; use a supported CSS color value`);
  }
  for (const failure of contrastFailures) console.error(`validate-theme: ${failure}`);
  process.exit(1);
}

console.log(
  `validate-theme: OK -- ${sitePath}; ${Object.keys(tokens).length} semantic tokens; ` +
  `all configured text and focus-ring pairs meet contrast thresholds.`,
);
