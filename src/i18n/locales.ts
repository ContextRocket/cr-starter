import { siteConfig } from "@/config/site.config";
import {
  SUPPORTED_LOCALES,
  type SupportedLocale,
  isSupportedLocale,
  canonicalLocaleTag,
} from "./messages/registry";

/** Locales the site actually serves (from site.json). */
export function getActiveLocales(
  locales: readonly string[] = siteConfig.locales,
  registered: readonly string[] = SUPPORTED_LOCALES,
): SupportedLocale[] {
  const configured = [...new Set(locales.flatMap((locale) => {
    const canonical = canonicalLocaleTag(locale);
    return canonical && isSupportedLocale(canonical, registered) ? [canonical] : [];
  }))];
  return configured.length > 0 ? configured : ["en"];
}

export function getDefaultLocale(
  active: readonly SupportedLocale[] = getActiveLocales(),
  preferred: string = siteConfig.defaultLocale,
): SupportedLocale {
  const canonical = canonicalLocaleTag(preferred);
  if (canonical && active.includes(canonical)) {
    return canonical;
  }
  return active[0] ?? "en";
}

export function resolveLocale(raw: string | undefined): SupportedLocale {
  const canonical = raw ? canonicalLocaleTag(raw) : undefined;
  if (canonical && getActiveLocales().includes(canonical)) {
    return canonical;
  }
  return getDefaultLocale();
}

export { SUPPORTED_LOCALES, isSupportedLocale };
export type { SupportedLocale };
