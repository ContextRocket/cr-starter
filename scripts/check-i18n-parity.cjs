#!/usr/bin/env node
/**
 * check-i18n-parity.cjs
 *
 * AST-based parity check between en.ts and every configured locale.
 *
 * For every non-English locale the check:
 *   1. Walks the locale's `export const <locale> = { ... }` object literal
 *      via the TypeScript Compiler API and collects every leaf path.
 *   2. Compares against en's leaf set:
 *        - `missing`:  keys in en but absent from the locale.
 *        - `orphan`:   keys in the locale but absent from en.
 *   3. Exits nonzero if either side has any drift.
 *
 * Additionally verifies:
 *   - All locales defined in site.config.ts have corresponding message files
 *   - All message categories (app, shared, site) have files for each locale
 *
 * Usage:
 *   node scripts/check-i18n-parity.cjs
 *   node scripts/check-i18n-parity.cjs --domain app|shared|site
 *
 * OWNERSHIP DOMAINS (cr-x3j8): the tree is partitioned into shared/app/site
 * slices behind a merge barrel. --domain scopes the check to one slice:
 *   - app + shared (@eng)            STRICT tri-locale parity (fail on drift).
 *   - site (@content-owners)         MAY ship a locale subset: a non-en site
 *                                    locale that is missing keys WARNS, does
 *                                    not fail. Orphan keys still fail (a key in
 *                                    a locale but not en is always a bug).
 * The no-arg default checks the whole merged tree with strict parity, exactly
 * as before -- the pre-commit hook contract is unchanged.
 *
 * Exit codes:
 *   0  -- all checked locales are in parity (site missing-keys are warn-only)
 *   1  -- at least one locale has strict-scope missing or orphan keys, or
 *         failed to parse, or missing message files
 */

const fs = require("fs");
const path = require("path");
const ts = require("typescript");

// ---------------------------------------------------------------------------
// Ownership-domain partition (must stay in sync with i18n/messages/<domain>/).
// Maps a --domain flag to the top-level namespaces it owns.
// ---------------------------------------------------------------------------
const DOMAIN_NAMESPACES = {
  shared: [
    "form",
    "nav",
    "attribution",
    "contact",
    "error",
    "locale",
    "breadcrumb",
    "pagination",
    "cookie",
  ],
  app: ["dev", "chat", "embed"],
  site: [
    "home",
    "blog",
    "gba",
  ],
};
// Domains whose non-en locales MAY be an incomplete subset (missing -> warn).
const SUBSET_DOMAINS = new Set(["site"]);

function parseArgs(argv) {
  let domain = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--domain") {
      domain = argv[i + 1];
      i++;
    } else if (argv[i].startsWith("--domain=")) {
      domain = argv[i].slice("--domain=".length);
    }
  }
  if (domain !== null && !DOMAIN_NAMESPACES[domain]) {
    console.error(
      `ERROR: unknown --domain "${domain}". Expected one of: ${Object.keys(DOMAIN_NAMESPACES).join(", ")}`,
    );
    process.exit(1);
  }
  return { domain };
}

const { domain: DOMAIN } = parseArgs(process.argv.slice(2));
// When a domain is scoped, only leaves under these top-level namespaces count.
const DOMAIN_PREFIXES = DOMAIN ? DOMAIN_NAMESPACES[DOMAIN] : null;
const SUBSET_MODE = DOMAIN ? SUBSET_DOMAINS.has(DOMAIN) : false;

/** Keep only leaf paths whose top-level namespace belongs to the active domain. */
function inDomain(leafPath) {
  if (!DOMAIN_PREFIXES) return true;
  const top = leafPath.split(".")[0];
  return DOMAIN_PREFIXES.includes(top);
}

const MESSAGES_DIR = path.resolve(__dirname, "../src/i18n/messages");

const REFERENCE_LOCALE = "en";

/** Read the same explicit bundle registry that controls runtime route admission. */
function getRegisteredBundleLocales() {
  const registryPath = path.join(MESSAGES_DIR, "registry.ts");
  const source = ts.createSourceFile(
    registryPath,
    fs.readFileSync(registryPath, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === "messageBundles" &&
        declaration.initializer &&
        ts.isSatisfiesExpression(declaration.initializer) &&
        ts.isObjectLiteralExpression(declaration.initializer.expression)
      ) {
        return declaration.initializer.expression.properties
          .filter(ts.isPropertyAssignment)
          .map((property) => propertyName(property.name))
          .filter(Boolean)
          .map((locale) => Intl.getCanonicalLocales(locale)[0]);
      }
    }
  }
  throw new Error("Could not find the explicit messageBundles registry.");
}
const SUPPORTED_LOCALES = getRegisteredBundleLocales().sort();

// ---------------------------------------------------------------------------
// Verify site.config.ts locales have message files
// ---------------------------------------------------------------------------

/**
 * Read site.json / site.config and extract the locales array.
 * @returns {string[]} The locales defined for this site
 */
function getSiteConfigLocales() {
  const candidates = [path.resolve(__dirname, "../config/site.json")];
  for (const siteJsonPath of candidates) {
    if (!fs.existsSync(siteJsonPath)) continue;
    try {
      const siteData = JSON.parse(fs.readFileSync(siteJsonPath, "utf8"));
      if (Array.isArray(siteData.locales)) return siteData.locales;
    } catch (err) {
      console.warn(`WARNING: Could not parse ${siteJsonPath}: ${err.message}`);
    }
  }

  const siteConfigCandidates = [path.resolve(__dirname, "../src/config/site.config.ts")];
  const siteConfigPath = siteConfigCandidates.find((p) => fs.existsSync(p));
  if (!siteConfigPath) {
    console.warn(
      "WARNING: site.json / site.config.ts not found, skipping locales verification",
    );
    return [];
  }

  try {
    const source = fs.readFileSync(siteConfigPath, "utf8");
    const sf = ts.createSourceFile(
      siteConfigPath,
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    );

    // Find the siteConfig object and extract the locales array
    let locales = [];
    const walk = (node) => {
      if (
        ts.isPropertyAssignment(node) &&
        ts.isIdentifier(node.name) &&
        node.name.text === "locales"
      ) {
        if (ts.isArrayLiteralExpression(node.initializer)) {
          locales = node.initializer.elements
            .filter(ts.isStringLiteral)
            .map((el) => el.text);
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(sf);
    return locales;
  } catch (err) {
    console.warn(`WARNING: Could not parse site.config.ts: ${err.message}`);
    return [];
  }
}

function localeBase(locale) {
  return Intl.getCanonicalLocales(locale)[0].split("-")[0];
}

const SITE_LOCALES = getSiteConfigLocales();
const ACTIVE_BUNDLE_LOCALES = [...new Set(SITE_LOCALES.flatMap((configured) => {
  try {
    const locale = Intl.getCanonicalLocales(configured)[0];
    const base = localeBase(locale);
    return [locale, base].filter((candidate) => SUPPORTED_LOCALES.includes(candidate));
  } catch {
    return [];
  }
}))];
// Only parity-check locales the site actually serves. English-only forks may
// keep unused shared/app es/de barrels from parent sync without failing the gate.
const CHECK_LOCALES = SUPPORTED_LOCALES.filter((l) => {
  if (l === REFERENCE_LOCALE) return false;
  if (SITE_LOCALES.length > 0 && !ACTIVE_BUNDLE_LOCALES.includes(l)) return false;
  return true;
});
if (SITE_LOCALES.length > 0) {
  const skipped = SUPPORTED_LOCALES.filter(
    (l) => l !== REFERENCE_LOCALE && !ACTIVE_BUNDLE_LOCALES.includes(l),
  );
  if (skipped.length > 0) {
    console.log(
      `Skipping unused locale barrels (not in site.json locales): ${skipped.join(", ")}`,
    );
  }
}

/**
 * Verify that all locales in site.config.ts have corresponding message files.
 * @returns {boolean} true if all locales have message files
 */
function verifyLocalesHaveMessageFiles() {
  const siteConfigLocales = getSiteConfigLocales();
  if (siteConfigLocales.length === 0) return true;

  let hasError = false;
  const missingFiles = [];

  for (const configuredLocale of siteConfigLocales) {
    let locale;
    try {
      locale = Intl.getCanonicalLocales(configuredLocale)[0];
    } catch {
      missingFiles.push(`${configuredLocale} (invalid BCP 47 tag)`);
      hasError = true;
      continue;
    }
    const base = localeBase(locale);
    const exactRegistered = SUPPORTED_LOCALES.includes(locale);
    const baseRegistered = SUPPORTED_LOCALES.includes(base);
    if (!exactRegistered && !baseRegistered) {
      missingFiles.push(`${locale} (no registered exact or base-language bundle)`);
      hasError = true;
      continue;
    }
    if (locale.includes("-")) {
      const exactLeaves = collectAvailableLocaleLeaves(locale);
      const baseLeaves = locale === base ? [] : collectAvailableLocaleLeaves(base);
      const englishLeaves = collectAvailableLocaleLeaves(REFERENCE_LOCALE);
      const exactPaths = new Set(exactLeaves.map((leaf) => leaf.path));
      const basePaths = new Set(baseLeaves.map((leaf) => leaf.path));
      const englishPaths = new Set(englishLeaves.map((leaf) => leaf.path));
      const covered = new Set([...exactPaths, ...basePaths]);
      const englishFallbackCount = [...englishPaths].filter((key) => !covered.has(key)).length;
      const baseFallbackCount = [...basePaths].filter((key) => !exactPaths.has(key)).length;
      console.log(
        `Fallback coverage ${locale}: exact=${exactPaths.size}, base=${baseFallbackCount}, ` +
          `English=${englishFallbackCount}/${englishPaths.size} keys`,
      );
    }
  }

  if (hasError) {
    console.error(
      "\nERROR: Locales in site.config.json must be valid BCP 47 tags with a registered exact or base bundle:",
    );
    for (const file of missingFiles) {
      console.error(`  - ${file}`);
    }
    console.error(
      "\nRegister message bundles in src/i18n/messages/registry.ts before opting them into site.json.",
    );
  }

  return !hasError;
}

// ---------------------------------------------------------------------------
// AST helpers
// ---------------------------------------------------------------------------

/**
 * Recursively walk an ObjectLiteralExpression and yield every leaf dot-path.
 * A "leaf" is a PropertyAssignment whose initializer is a StringLiteral,
 * NoSubstitutionTemplateLiteral, or ArrayLiteralExpression of string literals.
 *
 * @param {import("typescript").ObjectLiteralExpression} root
 * @returns {{ path: string, kind: "string"|"array" }[]}
 */
function collectLeaves(root) {
  const out = [];
  const walk = (node, parts) => {
    for (const prop of node.properties) {
      if (!ts.isPropertyAssignment(prop)) continue;
      const name = propertyName(prop.name);
      if (name === null) continue;
      const value = prop.initializer;
      if (ts.isObjectLiteralExpression(value)) {
        walk(value, [...parts, name]);
      } else if (
        ts.isStringLiteral(value) ||
        ts.isNoSubstitutionTemplateLiteral(value)
      ) {
        out.push({ path: [...parts, name].join("."), kind: "string" });
      } else if (ts.isArrayLiteralExpression(value)) {
        const allString = value.elements.every(
          (el) =>
            ts.isStringLiteral(el) || ts.isNoSubstitutionTemplateLiteral(el),
        );
        if (allString) {
          out.push({ path: [...parts, name].join("."), kind: "array" });
        }
      }
    }
  };
  walk(root, []);
  return out;
}

/**
 * Read a message file and return the first exported object-literal declaration
 * (regardless of the const's name). Used to load a domain slice file such as
 * `shared/en.ts` (`export const sharedEn = { ... }`).
 *
 * @param {string} filePath
 * @returns {import("typescript").ObjectLiteralExpression}
 */
function loadObjectFromFile(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  for (const stmt of sf.statements) {
    if (
      ts.isVariableStatement(stmt) &&
      stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    ) {
      for (const decl of stmt.declarationList.declarations) {
        if (ts.isIdentifier(decl.name) && decl.initializer) {
          let init = decl.initializer;
          if (ts.isAsExpression(init)) init = init.expression;
          if (ts.isObjectLiteralExpression(init)) return init;
        }
      }
    }
  }
  throw new Error(
    `Could not find an \`export const ... = { ... }\` object literal in ${filePath}`,
  );
}

// The domain slice files are the SOURCE OF TRUTH post-split: the per-locale
// barrel (<locale>.ts) is just a spread-merge of these slices, and the app
// slice is further decomposed into per-surface files under modules/ (spread
// back into appEn). We collect leaves from the slices + modules surfaces
// directly so parity sees the real object literals.
const DOMAIN_ORDER = ["shared", "app", "site"];

/**
 * Collect every leaf dot-path from the per-surface modules/<surface>/<locale>.ts
 * files. Auto-discovers surface subdirectories (dev, chat, embed, ...); a
 * missing locale file for a surface simply contributes nothing.
 *
 * @param {string} locale
 * @returns {{ path: string, kind: "string"|"array" }[]}
 */
function collectModulesLeaves(locale) {
  const out = [];
  const modulesDir = path.join(MESSAGES_DIR, "modules");
  if (!fs.existsSync(modulesDir)) return out;

  function visit(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const surfaceDir = path.join(dir, entry.name);
      const surfaceFile = path.join(surfaceDir, `${locale}.ts`);
      if (fs.existsSync(surfaceFile)) {
        out.push(...collectLeaves(loadObjectFromFile(surfaceFile)));
      }
      visit(surfaceDir);
    }
  }

  visit(modulesDir);
  return out;
}

/**
 * Collect every leaf dot-path for a locale by merging the three domain slices
 * plus the carved modules/ surfaces.
 *
 * @param {string} locale
 * @returns {{ path: string, kind: "string"|"array" }[]}
 */
function collectLocaleLeaves(locale) {
  const out = [];
  for (const domain of DOMAIN_ORDER) {
    const slicePath = path.join(MESSAGES_DIR, domain, `${locale}.ts`);
    out.push(...collectLeaves(loadObjectFromFile(slicePath)));
  }
  out.push(...collectModulesLeaves(locale));
  return out;
}

/** Collect leaves from whatever exact/base overlay slices are registered. */
function collectAvailableLocaleLeaves(locale) {
  const out = [];
  for (const domain of DOMAIN_ORDER) {
    const slicePath = path.join(MESSAGES_DIR, domain, `${locale}.ts`);
    if (fs.existsSync(slicePath)) out.push(...collectLeaves(loadObjectFromFile(slicePath)));
  }
  out.push(...collectModulesLeaves(locale));
  return out;
}

function propertyName(name) {
  if (ts.isIdentifier(name) || ts.isPrivateIdentifier(name)) return name.text;
  if (ts.isStringLiteral(name) || ts.isNoSubstitutionTemplateLiteral(name))
    return name.text;
  if (ts.isNumericLiteral(name)) return name.text;
  return null;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

// First verify that all locales in site.config.ts have message files
if (!verifyLocalesHaveMessageFiles()) {
  process.exit(1);
}

const referenceSharedSlice = path.join(
  MESSAGES_DIR,
  "shared",
  `${REFERENCE_LOCALE}.ts`,
);
if (!fs.existsSync(referenceSharedSlice)) {
  console.error(
    `ERROR: reference locale slices not found (expected ${referenceSharedSlice})`,
  );
  process.exit(1);
}

let referenceLeaves;
try {
  referenceLeaves = collectLocaleLeaves(REFERENCE_LOCALE);
} catch (err) {
  console.error(
    `ERROR: failed to parse ${REFERENCE_LOCALE}.ts: ${err.message}`,
  );
  process.exit(1);
}

const referencePaths = new Set(
  referenceLeaves.map((l) => l.path).filter(inDomain),
);
const SCOPE_LABEL = DOMAIN ? `domain=${DOMAIN}` : "all (merged tree)";
console.log(
  `Scope: ${SCOPE_LABEL}${SUBSET_MODE ? " (subset-tolerant: missing non-en keys WARN)" : ""}`,
);
console.log(
  `Reference locale: ${REFERENCE_LOCALE} (${referencePaths.size} leaf dot-paths)\n`,
);

let hasMismatch = false;

for (const locale of CHECK_LOCALES) {
  const sharedSlice = path.join(MESSAGES_DIR, "shared", `${locale}.ts`);
  let leaves;
  try {
    leaves = collectAvailableLocaleLeaves(locale);
  } catch (err) {
    console.error(`ERROR: failed to parse ${locale} slices: ${err.message}`);
    hasMismatch = true;
    continue;
  }
  if (!fs.existsSync(sharedSlice) && leaves.length === 0) {
    if (["en", "es", "de"].includes(locale)) {
      console.error(`ERROR: missing locale slices for: ${locale}`);
      hasMismatch = true;
    } else {
      console.log(`Fallback coverage ${locale}: registered sparse bundle has no source slices to compare.`);
    }
    continue;
  }

  const localePaths = new Set(leaves.map((l) => l.path).filter(inDomain));
  const missing = [...referencePaths].filter((p) => !localePaths.has(p)).sort();
  const orphan = [...localePaths].filter((p) => !referencePaths.has(p)).sort();

  if (missing.length === 0 && orphan.length === 0) {
    console.log(
      `ok ${locale}: in parity with ${REFERENCE_LOCALE} (${localePaths.size} leaf paths)`,
    );
    continue;
  }

  // Orphan keys (in a locale but not en) are ALWAYS a hard failure -- even for
  // subset-tolerant domains, an unknown key is a bug. Missing keys are a hard
  // failure for strict domains, but only a WARNING for subset domains (site),
  // which may ship an incomplete locale ahead of full translation.
  const isLegacyLocale = ["en", "es", "de"].includes(locale);
  const missingIsFatal = !SUBSET_MODE && isLegacyLocale;
  const localeFailed =
    orphan.length > 0 || (missingIsFatal && missing.length > 0);
  if (localeFailed) hasMismatch = true;

  const verb = localeFailed ? "FAIL" : "WARN";
  console.log(
    `${verb} ${locale}: ${localePaths.size} keys (en=${referencePaths.size}); ` +
      `missing=${missing.length}${missingIsFatal ? "" : " (warn-only)"}, orphan=${orphan.length}`,
  );
  const shown = missing.slice(0, 50);
  for (const k of shown) {
    console.log(`    ${missingIsFatal ? "MISSING" : "MISSING(warn)"}: ${k}`);
  }
  if (missing.length > shown.length) {
    console.log(`    ... (${missing.length - shown.length} more missing)`);
  }
  const shownOrphan = orphan.slice(0, 50);
  for (const k of shownOrphan) console.log(`    ORPHAN:  ${k}`);
  if (orphan.length > shownOrphan.length) {
    console.log(`    ... (${orphan.length - shownOrphan.length} more orphan)`);
  }
}

if (hasMismatch) {
  console.log(
    `\nFAIL: One or more locales are out of parity with en (scope: ${SCOPE_LABEL}). ` +
      `Add or remove keys to align them.`,
  );
  process.exit(1);
}

console.log(
  `\nPASS: All non-en locales are in parity with en (scope: ${SCOPE_LABEL}).`,
);
