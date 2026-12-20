// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (c) 2026 Fabian Schmieder. All rights reserved.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { approvedPostgresMajor, checkPostgresImage } from "./check-postgres-image.mjs";

const digest = `@sha256:${"a".repeat(64)}`;

test("accepts same-major digest, patch and Alpine variant updates", () => {
  for (const tag of [
    `${approvedPostgresMajor}-alpine`,
    `${approvedPostgresMajor}.2-alpine`,
    `${approvedPostgresMajor}.2-alpine3.23`,
  ]) {
    assert.doesNotThrow(() => checkPostgresImage(`postgres:${tag}${digest}`));
    assert.doesNotThrow(() => checkPostgresImage(`docker.io/library/postgres:${tag}${digest}`));
  }
});

test("rejects an unapproved major upgrade or downgrade even with a digest", () => {
  for (const major of [approvedPostgresMajor + 1, approvedPostgresMajor - 1]) {
    assert.throws(() => checkPostgresImage(`postgres:${major}-alpine${digest}`), /not approved/);
  }
});

test("fails closed for missing, mutable, ambiguous, or non-official images", () => {
  for (const image of [
    undefined,
    "postgres:latest",
    `postgres:alpine${digest}`,
    `postgres:${approvedPostgresMajor}-alpine`,
    `postgres:${approvedPostgresMajor}beta1-alpine${digest}`,
    `postgres:${approvedPostgresMajor}-alpine@sha256:abc`,
    `example.com/postgres:${approvedPostgresMajor}-alpine${digest}`,
    `postgres:\${POSTGRES_MAJOR}-alpine${digest}`,
  ]) {
    assert.throws(() => checkPostgresImage(image), /explicit stable Alpine version/);
  }
});

test("the actual Compose gate fails on a major bump and passes the approved image", () => {
  const directory = mkdtempSync(join(tmpdir(), "vellum-postgres-policy-"));
  try {
    mkdirSync(join(directory, "deploy"));
    writeFileSync(join(directory, "deploy/vellum.env.example"), "");
    const script = fileURLToPath(new URL("./check-postgres-image.mjs", import.meta.url));
    for (const major of [approvedPostgresMajor, approvedPostgresMajor + 1]) {
      writeFileSync(
        join(directory, "deploy/docker-compose.yml"),
        `services:\n  postgres:\n    image: postgres:${major}-alpine${digest}\n`
      );
      const result = spawnSync(process.execPath, [script], { cwd: directory, encoding: "utf8" });
      assert.equal(result.status, major === approvedPostgresMajor ? 0 : 1, result.stderr);
      if (major !== approvedPostgresMajor) assert.match(result.stderr, /not approved/);
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
