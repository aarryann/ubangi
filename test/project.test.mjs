import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { deployPlugin, validatePluginArtifact } from "../scripts/deploy.mjs";
import { lintProject } from "../scripts/lint.mjs";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const hookInstaller = path.join(projectRoot, "scripts", "setup-git-hooks.sh");
const pluginId = "trading-cockpit";

function runGit(root, ...args) {
  return execFileSync("git", ["-C", root, ...args], { encoding: "utf8" }).trim();
}

async function createArtifact(root, overrides = {}) {
  await fs.mkdir(root, { recursive: true });
  await fs.writeFile(path.join(root, "index.html"), "<main>cockpit</main>");
  await fs.writeFile(path.join(root, "manifest.json"), JSON.stringify({
    schemaVersion: 1,
    id: pluginId,
    name: "Trading Cockpit",
    version: "1.0.0",
    entry: "index.html",
    ...overrides,
  }));
}

test("build emits the plugin entry, manifest, icon, and UnoCSS output", async () => {
  execFileSync(path.join(projectRoot, "node_modules/.bin/microrx"), ["--clean"], { cwd: projectRoot, stdio: "pipe" });
  execFileSync(path.join(projectRoot, "node_modules/.bin/unocss"), [
    "src/**/*.{html,rx,js,ts}", "-c", "./uno.config.js", "-o", "dist/uno.css",
  ], { cwd: projectRoot, stdio: "pipe" });
  const dist = path.join(projectRoot, "dist");
  for (const relative of ["index.html", "manifest.json", "assets/icon.svg", "uno.css"]) {
    assert.equal((await fs.stat(path.join(dist, relative))).isFile(), true, `${relative} is generated`);
  }
  const manifest = JSON.parse(await fs.readFile(path.join(dist, "manifest.json"), "utf8"));
  assert.equal(manifest.id, pluginId);
  assert.equal((await fs.stat(path.join(dist, manifest.entry))).isFile(), true);
});

test("deployment validates an artifact and replaces only the matching plugin", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-deploy-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const source = path.join(root, "dist");
  const pluginRoot = path.join(root, "plugins");
  const destination = path.join(pluginRoot, pluginId);
  await createArtifact(source);
  await fs.mkdir(path.join(destination, "user-data"), { recursive: true });
  await fs.writeFile(path.join(destination, "old.txt"), "old version");
  await fs.writeFile(path.join(destination, "user-data", "notes.txt"), "persistent");
  await fs.mkdir(path.join(pluginRoot, "another-plugin"));

  const manifest = await validatePluginArtifact(source, pluginId);
  assert.equal(manifest.id, pluginId);
  await deployPlugin({ pluginId, sourceDir: source, pluginRoot, log: () => {} });

  assert.equal(await fs.readFile(path.join(destination, "index.html"), "utf8"), "<main>cockpit</main>");
  await assert.rejects(fs.access(path.join(destination, "old.txt")));
  assert.equal(await fs.readFile(path.join(destination, "user-data", "notes.txt"), "utf8"), "persistent");
  assert.equal(await fs.stat(path.join(pluginRoot, "another-plugin")).then((stat) => stat.isDirectory()), true);
  assert.deepEqual((await fs.readdir(pluginRoot)).sort(), ["another-plugin", pluginId]);
});

test("invalid plugin entry is rejected before the installed plugin changes", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-invalid-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const source = path.join(root, "dist");
  const pluginRoot = path.join(root, "plugins");
  const destination = path.join(pluginRoot, pluginId);
  await createArtifact(source, { entry: "../outside.html" });
  await fs.mkdir(destination, { recursive: true });
  await fs.writeFile(path.join(destination, "current.txt"), "keep");

  await assert.rejects(deployPlugin({ pluginId, sourceDir: source, pluginRoot, log: () => {} }), /Plugin entry escapes its directory/);
  assert.equal(await fs.readFile(path.join(destination, "current.txt"), "utf8"), "keep");
  assert.deepEqual((await fs.readdir(pluginRoot)).sort(), [pluginId]);
});

test("deployment restores the previous plugin if activation fails and cleans temporary directories", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-rollback-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const source = path.join(root, "dist");
  const pluginRoot = path.join(root, "plugins");
  const destination = path.join(pluginRoot, pluginId);
  await createArtifact(source);
  await fs.mkdir(destination, { recursive: true });
  await fs.writeFile(path.join(destination, "current.txt"), "previous");

  let failedActivation = false;
  const fileSystem = {
    ...fs,
    async rename(from, to) {
      if (from.includes(`.${pluginId}.staging-`) && to === destination && !failedActivation) {
        failedActivation = true;
        const error = new Error("simulated activation failure");
        error.code = "EIO";
        throw error;
      }
      return fs.rename(from, to);
    },
  };
  await assert.rejects(deployPlugin({ pluginId, sourceDir: source, pluginRoot, fileSystem, log: () => {} }), /simulated activation failure/);
  assert.equal(await fs.readFile(path.join(destination, "current.txt"), "utf8"), "previous");
  assert.deepEqual((await fs.readdir(pluginRoot)).sort(), [pluginId]);
});

test("hook installer is repeatable and does not replace a custom hook path", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-hooks-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  runGit(root, "init", "--quiet");
  await fs.mkdir(path.join(root, ".githooks"));
  for (const hook of ["pre-commit", "pre-push"]) {
    const hookPath = path.join(root, ".githooks", hook);
    await fs.writeFile(hookPath, "#!/bin/sh\nexit 0\n");
    await fs.chmod(hookPath, 0o755);
  }
  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  assert.equal(runGit(root, "config", "--local", "--get", "core.hooksPath"), ".githooks");
  runGit(root, "config", "--local", "core.hooksPath", "custom-hooks");
  execFileSync("sh", [hookInstaller], { cwd: root, stdio: "pipe" });
  assert.equal(runGit(root, "config", "--local", "--get", "core.hooksPath"), "custom-hooks");
});

test("pre-commit rejects staged whitespace errors", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-precommit-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  runGit(root, "init", "--quiet");
  const hooks = path.join(root, ".githooks");
  await fs.mkdir(hooks);
  await fs.copyFile(path.join(projectRoot, ".githooks/pre-commit"), path.join(hooks, "pre-commit"));
  await fs.chmod(path.join(hooks, "pre-commit"), 0o755);
  runGit(root, "config", "core.hooksPath", ".githooks");
  await fs.writeFile(path.join(root, "bad.txt"), "trailing whitespace  \n");
  runGit(root, "add", "bad.txt");

  const result = spawnSync(path.join(hooks, "pre-commit"), [], { cwd: root, encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}${result.stderr}`, /trailing whitespace/);
});

test("lint checks JavaScript syntax, trailing whitespace, and final newlines", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-lint-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, "scripts"));
  await fs.writeFile(path.join(root, "scripts", "good.mjs"), "export const ok = true;\n");
  await assert.doesNotReject(lintProject(root));
  await fs.writeFile(path.join(root, "scripts", "bad.mjs"), "export const bad = true;  \n");
  await assert.rejects(lintProject(root), /bad\.mjs: trailing whitespace/);
  await fs.writeFile(path.join(root, "scripts", "bad.mjs"), "export const bad = true;");
  await assert.rejects(lintProject(root), /bad\.mjs: missing final newline/);
  await fs.writeFile(path.join(root, "scripts", "bad.mjs"), "export const = ;\n");
  await assert.rejects(lintProject(root), /SyntaxError: Unexpected token/);
});

test("pre-push runs pnpm lint and pnpm test", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "ubangi-prepush-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  runGit(root, "init", "--quiet");
  const bin = path.join(root, "bin");
  await fs.mkdir(bin);
  const argsFile = path.join(root, "pnpm-args.txt");
  const fakePnpm = path.join(bin, "pnpm");
  await fs.writeFile(fakePnpm, `#!/bin/sh\nprintf '%s\\n' "$*" >> '${argsFile}'\n`);
  await fs.chmod(fakePnpm, 0o755);
  const prePush = path.join(root, "pre-push");
  await fs.copyFile(path.join(projectRoot, ".githooks/pre-push"), prePush);
  await fs.chmod(prePush, 0o755);

  execFileSync(prePush, [], { cwd: root, env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  assert.equal(await fs.readFile(argsFile, "utf8"), "lint\ntest\n");
});
