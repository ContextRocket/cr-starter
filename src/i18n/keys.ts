/**
 * i18n/keys.ts -- build-time / Astro translation entry point.
 * Pattern: const t = createT(locale); t("blog.title")
 */

import {
  createTranslator,
  createArrayTranslator,
  type Path,
  type Messages,
  type Translator,
  type ArrayTranslator,
  type TranslationValues,
} from "./translator";
import {
  baseLanguageTag,
  MESSAGE_BUNDLES,
  type SupportedLocale,
} from "./messages/registry";

export type {
  Path,
  SupportedLocale,
  Translator,
  ArrayTranslator,
  TranslationValues,
  Messages,
};

const trees = MESSAGE_BUNDLES;

export function getMessages(locale: SupportedLocale): Messages {
  const base = baseLanguageTag(locale);
  return trees[locale] ?? (base ? trees[base] : undefined) ?? trees.en;
}

export function createT(locale: SupportedLocale): Translator {
  const base = baseLanguageTag(locale);
  return createTranslator(
    locale,
    trees[locale] ?? {},
    (base && base !== locale ? trees[base] : undefined) ?? {},
    trees.en,
  );
}

export function createTArray(locale: SupportedLocale): ArrayTranslator {
  const base = baseLanguageTag(locale);
  return createArrayTranslator(
    trees[locale] ?? {},
    (base && base !== locale ? trees[base] : undefined) ?? {},
    trees.en,
  );
}
