import { afterEach, expect, it } from "vitest";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { generatedContextConfiguration } from "../../../scripts/generated-page/build";
import {
  validateInputs,
  validateManifest,
} from "../../../scripts/generated-page/validate";
import { fixtureInput, root } from "./support";

const envKeys = [
  "PUBLIC_CONTEXTROCKET_HANDLE",
  "PUBLIC_CONTEXTROCKET_SUBJECT_KIND",
  "PUBLIC_CR_AGENT_URL",
  "PUBLIC_CONTEXTROCKET_API_KEY",
  "PUBLIC_CR_CHAT_MODE",
  "PUBLIC_CHAT_FAB_ENABLED",
  "PUBLIC_COOKIE_CONSENT",
] as const;
const originalEnv = new Map<string, string | undefined>();
const dirs: string[] = [];

afterEach(async () => {
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  originalEnv.clear();
  for (const dir of dirs.splice(0)) await rm(dir, { recursive: true, force: true });
});

it("GENERATED-002: the live chat FAB targets the supplied Organization's A2A", async () => {
  await mkdir(join(root, "scratchpad"), { recursive: true });
  const dir = await mkdtemp(join(root, "scratchpad/generated-chat-binding-"));
  dirs.push(dir);
  const { manifest, input } = await fixtureInput(dir);
  input.organizationHandle = "north-star";
  manifest.organization_ref = "north-star";
  input.contact = {
    ...input.contact!,
    organizationHandle: "north-star",
  };
  input.chat = {
    ...input.contact!,
    organizationHandle: "north-star",
    apiOrigin: "https://a2a.north-star.test",
    publicApiKey: "north-star-fixture-key",
  };
  const schema = JSON.parse(
    await readFile(join(root, "schemas/landing-page-manifest.schema.json"), "utf8"),
  );
  const validatedInput = validateInputs(input);
  const validatedManifest = validateManifest(manifest, schema, validatedInput);
  const generated = generatedContextConfiguration(validatedInput);
  const chatEnv = generated.chatEnvironment;
  if (!generated.features.chatFab || !chatEnv?.PUBLIC_CONTEXTROCKET_API_KEY)
    throw new Error("Chat fixture must produce a live Organization binding");
  expect(generated.contextrocket.handle).toBe(validatedManifest.organization_ref);

  const runtimeEnv: Record<(typeof envKeys)[number], string> = {
    PUBLIC_CONTEXTROCKET_HANDLE: generated.contextrocket.handle,
    PUBLIC_CONTEXTROCKET_SUBJECT_KIND: generated.contextrocket.subjectKind,
    PUBLIC_CR_AGENT_URL: chatEnv.PUBLIC_CR_AGENT_URL,
    PUBLIC_CONTEXTROCKET_API_KEY: chatEnv.PUBLIC_CONTEXTROCKET_API_KEY,
    PUBLIC_CR_CHAT_MODE: chatEnv.PUBLIC_CR_CHAT_MODE,
    PUBLIC_CHAT_FAB_ENABLED: String(generated.features.chatFab),
    PUBLIC_COOKIE_CONSENT: generated.features.cookieConsent,
  };
  for (const key of envKeys) originalEnv.set(key, process.env[key]);
  Object.assign(process.env, runtimeEnv);

  // Load after applying the same generated settings the production builder
  // writes, so BaseLayout resolves them through its normal typed config seam.
  const { default: GeneratedPage } = await import(
    "../../../src/components/generated/GeneratedPage.astro"
  );
  const container = await AstroContainer.create();
  const html = await container.renderToString(GeneratedPage, {
    props: { manifest: validatedManifest, input: validatedInput } as never,
  });

  expect(html).toContain('data-contextrocket-handle="north-star"');
  expect(html).toContain('data-contextrocket-subject-kind="company"');
  expect(html).toContain('data-contextrocket-api-base="https://a2a.north-star.test"');
  expect(html).toContain('data-contextrocket-mode="live"');
  expect(html).toContain('data-contextrocket-api-key="north-star-fixture-key"');
}, 30_000);

it("GENERATED-002: managed guest chat accepts only an exact credential-free binding", async () => {
  await mkdir(join(root, "scratchpad"), { recursive: true });
  const dir = await mkdtemp(join(root, "scratchpad/generated-guest-chat-"));
  dirs.push(dir);
  const { input } = await fixtureInput(dir);
  const { contact: _contact, ...page } = input;
  const managedHostSuffix = "cdn.example.test";
  const publicOrigin = `https://${page.organizationHandle}.${managedHostSuffix}`;
  const chat = {
    authMode: "public_guest",
    organizationHandle: page.organizationHandle,
    publicOrigin,
    apiOrigin: "https://api.example.test",
    receiptId: "guest-binding-receipt",
  };
  const managedPage = { ...page, publicOrigin, chat };

  const generated = generatedContextConfiguration(
    validateInputs(managedPage, managedHostSuffix),
  );
  expect(generated.features.chatFab).toBe(true);
  expect(generated.contextrocket.handle).toBe(page.organizationHandle);
  expect(generated.chatEnvironment).toEqual({
    PUBLIC_CR_CHAT_MODE: "live",
    PUBLIC_CR_AGENT_URL: chat.apiOrigin,
  });

  expect(() => validateInputs(managedPage)).toThrow("CAPABILITY_BINDING");
  for (const extra of [
    { publicApiKey: "" },
    { appRef: input.contact!.appRef },
    { managedHostSuffix },
    { authMode: "unknown" },
    { organizationHandle: "another-org" },
    { publicOrigin: "https://another-org.cdn.example.test" },
    { receiptId: " " },
  ]) {
    expect(() =>
      validateInputs({ ...managedPage, chat: { ...chat, ...extra } }, managedHostSuffix),
    ).toThrow("CAPABILITY_BINDING");
  }
  const foreignOrigin = `https://${page.organizationHandle}.foreign.example.test`;
  expect(() =>
    validateInputs(
      { ...managedPage, publicOrigin: foreignOrigin, chat: { ...chat, publicOrigin: foreignOrigin } },
      managedHostSuffix,
    ),
  ).toThrow("CAPABILITY_BINDING");
});
