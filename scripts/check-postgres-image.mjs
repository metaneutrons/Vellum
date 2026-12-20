// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (c) 2026 Fabian Schmieder. All rights reserved.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// Deliberate release approval, not a value derived from the Compose file.
// Change only in a reviewed database migration PR with a tested migration path.
export const approvedPostgresMajor = 19;

export function checkPostgresImage(image) {
  const match =
    typeof image === "string" &&
    /^(?:(?:docker\.io\/)?library\/)?postgres:([1-9]\d*)(?:\.\d+)?-alpine(?:\d+\.\d+)?@sha256:[a-f0-9]{64}$/.exec(
      image
    );
  if (!match) {
    throw new Error("PostgreSQL must use an explicit stable Alpine version and SHA-256 digest.");
  }
  if (Number(match[1]) !== approvedPostgresMajor) {
    throw new Error(
      `PostgreSQL major ${match[1]} is not approved (expected ${approvedPostgresMajor}). ` +
        "A major upgrade requires a separately reviewed and tested database migration; " +
        "see docs/DOCKER_DEPLOYMENT.md#postgresql-major-upgrades."
    );
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Use Compose itself to resolve the service structure, not a regex over YAML.
  // Do not interpolate variables or load an installation's private .env file.
  const config = JSON.parse(
    execFileSync(
      "docker",
      [
        "compose",
        "--env-file",
        "deploy/vellum.env.example",
        "-f",
        "deploy/docker-compose.yml",
        "config",
        "--no-interpolate",
        "--no-env-resolution",
        "--no-path-resolution",
        "--format",
        "json",
      ],
      { encoding: "utf8" }
    )
  );
  checkPostgresImage(config.services?.postgres?.image);
  console.log(`PostgreSQL image matches approved major ${approvedPostgresMajor}.`);
}
