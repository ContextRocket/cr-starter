#!/usr/bin/env node
import { buildGeneratedPage } from "./generated-page/build.ts";
const [inputDirectory, workDirectory, outputDirectory, ...extra] =
  process.argv.slice(2);
const [flag, managedHostSuffix] = extra;
if (
  !inputDirectory ||
  !workDirectory ||
  !outputDirectory ||
  (extra.length !== 0 &&
    (extra.length !== 2 || flag !== "--managed-host-suffix" || !managedHostSuffix))
) {
  console.error(
    "Usage: pnpm build:generated-page INPUT_DIRECTORY WORK_DIRECTORY OUTPUT_DIRECTORY [--managed-host-suffix HOST_SUFFIX]",
  );
  process.exitCode = 2;
} else {
  try {
    const artifact = await buildGeneratedPage({
      inputDirectory,
      workDirectory,
      outputDirectory,
      managedHostSuffix,
    });
    console.log(
      JSON.stringify({
        archivePath: artifact.archivePath,
        build_hash: artifact.build_hash,
        routes: artifact.receipt.routes,
      }),
    );
  } catch (error) {
    console.error(
      error instanceof Error ? error.message : "Generated page build failed",
    );
    process.exitCode = 1;
  }
}
