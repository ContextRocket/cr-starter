import { describe, expect, it } from "vitest";
import { getActiveLocales } from "@/i18n/locales";
import { shouldPrefixLocalePath } from "@/config/site.config";
import {
  canonicalLocaleTag,
  isSupportedLocale,
} from "@/i18n/messages/registry";
import {
  createArrayTranslator,
  createTranslator,
  type Messages,
} from "@/i18n/translator";

describe("BCP 47 route locales", () => {
  it("keeps canonical region tags and only activates registered bundles", () => {
    expect(canonicalLocaleTag("pt-pt")).toBe("pt-PT");
    expect(getActiveLocales(["pt-pt", "fr-FR"], ["en", "pt"])).toEqual([
      "pt-PT",
    ]);
    expect(isSupportedLocale("pt-PT", ["pt"])).toBe(true);
    expect(isSupportedLocale("pt-PT", ["en"])).toBe(false);
    expect(isSupportedLocale("pt-PT", ["pt-PT"])).toBe(true);
    expect(getActiveLocales(["pt_PT", "bad_tag"], ["en", "pt"])).toEqual([
      "en",
    ]);
    expect(shouldPrefixLocalePath(["pt-PT"])).toBe(true);
    expect(shouldPrefixLocalePath(["en"])).toBe(false);
    expect(shouldPrefixLocalePath(["en", "es"])).toBe(true);
  });

  it("resolves regional keys before base and English messages", () => {
    const english: Messages = {
      greeting: "Hello",
      englishOnly: "English fallback",
      nav: { home: "Home" },
    };
    const portuguese: Messages = {
      greeting: "Olá",
      nav: { home: "Início" },
    };
    const europeanPortuguese: Messages = {
      greeting: "Olá, Portugal",
    };
    const t = createTranslator(
      "pt-PT",
      europeanPortuguese,
      portuguese,
      english,
    );

    expect(t("greeting")).toBe("Olá, Portugal");
    expect(t("nav.home")).toBe("Início");
    expect(t("englishOnly")).toBe("English fallback");
  });

  it("applies the same regional fallback order to array messages", () => {
    const t = createArrayTranslator(
      { choices: { regional: ["Portugal"] } },
      { choices: { base: ["Português"] } },
      { choices: { english: ["English"] } },
    );

    expect(t("choices.regional")).toEqual(["Portugal"]);
    expect(t("choices.base")).toEqual(["Português"]);
    expect(t("choices.english")).toEqual(["English"]);
  });
});
