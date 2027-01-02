import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

function readJson(relPath: string): Record<string, unknown> {
  return JSON.parse(readFileSync(path.join(ROOT, relPath), "utf8")) as Record<string, unknown>;
}

function readText(relPath: string): string {
  return readFileSync(path.join(ROOT, relPath), "utf8");
}

test("package.json publishes as omnifresh without colliding with upstream omniroute bin", () => {
  const pkg = readJson("package.json");
  assert.equal(pkg.name, "omnifresh");
  assert.equal(pkg.version, "3.8.57");
  assert.equal(pkg.license, "MIT");
  assert.deepEqual(pkg.bin, {
    omnifresh: "bin/omniroute.mjs",
    "omnifresh-reset-password": "bin/reset-password.mjs",
  });
  const repo = pkg.repository as { type?: string; url?: string };
  assert.equal(repo.url, "https://github.com/lupixele/OmniFresh");
  assert.match(String(pkg.homepage), /^https:\/\/github\.com\/lupixele\/OmniFresh/);
  assert.match(String(pkg.description), /OmniRoute/i);
});

test("LICENSE preserves original MIT copyright attribution", () => {
  const license = readText("LICENSE");
  assert.match(license, /MIT License/);
  assert.match(license, /Cheaper Inference/);
  assert.match(license, /Diego Souza/);
});

test("CLI entry point, program name, updater, and uninstaller target omnifresh", () => {
  const entry = readText("bin/omniroute.mjs");
  assert.match(entry, /npm install -g omnifresh/);
  assert.match(entry, /omnifresh update --apply/);
  assert.doesNotMatch(entry, /npm install -g omniroute/);

  const program = readText("bin/cli/program.mjs");
  assert.match(program, /\.name\("omnifresh"\)/);

  const update = readText("bin/cli/commands/update.mjs");
  assert.match(update, /\["view", "omnifresh", "version", "--prefer-online"\]/);
  assert.match(update, /\["view", "omnifresh", "changelog"\]/);
  assert.match(update, /npm install -g omnifresh@latest/);
  assert.match(update, /https:\/\/github\.com\/lupixele\/OmniFresh\/releases\/tag\/v\$\{latest\}/);
  assert.doesNotMatch(update, /npm install -g omniroute@latest/);

  const uninstall = readText("scripts/build/uninstall.mjs");
  assert.match(uninstall, /npm uninstall -g omnifresh/);
});
