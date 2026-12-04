/**
 * Locale message bundles registered with the Starter.
 * A regional route can use an exact bundle or its registered base-language
 * bundle. Adding a bundle is explicit; site.json alone never activates it.
 */

import { de } from "./de";
import { en } from "./en";
import { es } from "./es";

export type Messages = Record<string, unknown>;
const messageBundles = {
  en: en as unknown as Messages,
  es: es as unknown as Messages,
  de: de as unknown as Messages,
} satisfies Readonly<Record<string, Messages>>;
export const MESSAGE_BUNDLES: Readonly<Record<string, Messages>> = messageBundles;
export const SUPPORTED_LOCALES = Object.keys(messageBundles);
export type MessageBundleLocale = keyof typeof messageBundles;
/** Route tags are validated at runtime so region variants need no type alias. */
export type SupportedLocale = string;

export function canonicalLocaleTag(value: string): string | undefined {
  if (!value || value !== value.trim() || value.includes("_")) return undefined;
  try {
    return Intl.getCanonicalLocales(value)[0];
  } catch {
    return undefined;
  }
}

export function baseLanguageTag(value: string): string | undefined {
  return canonicalLocaleTag(value)?.split("-")[0];
}

export function isSupportedLocale(
  value: string,
  registered: readonly string[] = SUPPORTED_LOCALES,
): value is SupportedLocale {
  const canonical = canonicalLocaleTag(value);
  if (!canonical) return false;
  const base = canonical.split("-")[0];
  return registered.includes(canonical) || registered.includes(base);
}
