
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);

const pluginId = process.argv[2] || "trading-cockpit";

// Optional second argument overrides the default source directory.
const sourceDir = path.resolve(
  process.argv[3] ||
  path.join(projectRoot, "dist")
);

export function getPluginDirectory() {
  if (process.env.UBANGI_PLUGIN_ROOT) return path.resolve(process.env.UBANGI_PLUGIN_ROOT);
  const platform = process.platform;

  if (platform === "win32") {
    const appData =
      process.env.APPDATA ||
      path.join(os.homedir(), "AppData", "Roaming");

    return path.join(appData, "com.microrx.desktop", "plugins");
  }

  if (platform === "darwin") {
    return path.join(
      os.homedir(),
      "Library",
      "Application Support",
      "com.microrx.desktop",
      "plugins"
    );
  }

  if (platform === "linux") {
    const dataHome =
      process.env.XDG_DATA_HOME ||
      path.join(os.homedir(), ".local", "share");

    return path.join(
      dataHome,
      "com.microrx.desktop",
      "plugins"
    );
  }

  throw new Error(`Unsupported platform: ${platform}`);
}

function validateEntryPath(entry, sourceDir) {
  if (
    typeof entry !== "string" ||
    !entry.trim() ||
    path.isAbsolute(entry) ||
    entry.includes("\\")
  ) {
    throw new Error("Invalid plugin entry path");
  }

  const resolved = path.resolve(sourceDir, entry);
  const relative = path.relative(sourceDir, resolved);

  if (
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error("Plugin entry escapes its directory");
  }

  return resolved;
}

export async function validatePluginArtifact(sourceDir, pluginId) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(pluginId)) {
    throw new Error(`Invalid plugin ID: ${pluginId}`);
  }

  const manifestPath = path.join(sourceDir, "manifest.json");

  let manifest;
  try {
    manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  } catch (error) {
    throw new Error(`Unable to read plugin manifest: ${error.message}`);
  }

  if (manifest.schemaVersion !== 1 || manifest.id !== pluginId) {
    throw new Error(
      `Manifest mismatch. Expected schemaVersion 1 and id "${pluginId}".`
    );
  }

  for (const field of ["name", "version", "entry"]) {
    if (typeof manifest[field] !== "string" || !manifest[field].trim()) {
      throw new Error(`Manifest missing required field: ${field}`);
    }
  }

  const entryPath = validateEntryPath(manifest.entry, sourceDir);
  const entryStat = await fs.stat(entryPath);

  if (!entryStat.isFile()) {
    throw new Error(`Plugin entry is not a file: ${manifest.entry}`);
  }

  return manifest;
}

export async function deployPlugin({
  pluginId,
  sourceDir = path.join(projectRoot, "dist"),
  pluginRoot = getPluginDirectory(),
  fileSystem = fs,
  log = console.log,
}) {
  const manifest = await validatePluginArtifact(sourceDir, pluginId);
  const destination = path.join(pluginRoot, pluginId);

  await fileSystem.mkdir(pluginRoot, { recursive: true });

  const staging = path.join(
    pluginRoot,
    `.${pluginId}.staging-${process.pid}`
  );

  const backup = path.join(
    pluginRoot,
    `.${pluginId}.backup-${process.pid}`
  );

  let backedUp = false;

  try {
    await fileSystem.rm(staging, { recursive: true, force: true });
    await fileSystem.rm(backup, { recursive: true, force: true });

    await fileSystem.cp(sourceDir, staging, {
      recursive: true,
      errorOnExist: true,
      force: false
    });

    try {
      await fileSystem.cp(path.join(destination, "user-data"), path.join(staging, "user-data"), {
        recursive: true,
        errorOnExist: true,
        force: false
      });
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    try {
      await fileSystem.rename(destination, backup);
      backedUp = true;
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    await fileSystem.rename(staging, destination);

    if (backedUp) {
      await fileSystem.rm(backup, { recursive: true, force: true });
    }

    log("\nMicroRX plugin deployed successfully");
    log("--------------------------------------");
    log(`Plugin:      ${manifest.name}`);
    log(`ID:          ${pluginId}`);
    log(`Version:     ${manifest.version}`);
    log(`Source:      ${sourceDir}`);
    log(`Destination: ${destination}`);
    log("--------------------------------------\n");

  } catch (error) {
    await fileSystem.rm(staging, { recursive: true, force: true });

    if (backedUp) {
      try {
        await fileSystem.rename(backup, destination);
      } catch {
        console.error(`Backup preserved at: ${backup}`);
      }
    }

    throw error;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  deployPlugin({ pluginId, sourceDir }).catch(error => {
    console.error("\nPlugin deployment failed:");
    console.error(error.message);
    process.exitCode = 1;
  });
}
