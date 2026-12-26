import fs from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function collectJavaScriptFiles(root, directory) {
  const absoluteDirectory = path.join(root, directory);
  let entries;
  try {
    entries = await fs.readdir(absoluteDirectory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const absolutePath = path.join(absoluteDirectory, entry.name);
    if (entry.isDirectory()) files.push(...await collectJavaScriptFiles(root, path.join(directory, entry.name)));
    else if (entry.isFile() && /\.(?:mjs|js)$/.test(entry.name)) files.push(absolutePath);
  }
  return files;
}

export async function lintProject(root = projectRoot) {
  const files = [
    ...(await collectJavaScriptFiles(root, "scripts")),
    ...(await collectJavaScriptFiles(root, "test")),
    path.join(root, "uno.config.js"),
  ];
  const failures = [];

  for (const file of files) {
    let source;
    try {
      source = await fs.readFile(file, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }

    const relativePath = path.relative(root, file);
    if (/[\t ]+$/m.test(source)) failures.push(`${relativePath}: trailing whitespace`);
    if (source.length > 0 && !source.endsWith("\n")) failures.push(`${relativePath}: missing final newline`);

    const syntax = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (syntax.status !== 0) failures.push(`${relativePath}: ${syntax.stderr.trim() || "JavaScript syntax check failed"}`);
  }

  if (failures.length > 0) throw new Error(failures.join("\n"));
  return files.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  lintProject().then((count) => {
    console.log(`Ubangi lint passed (${count} JavaScript files checked).`);
  }).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
