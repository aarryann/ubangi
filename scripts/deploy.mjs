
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
  path.join(projectRoot, "plugins", pluginId)
);

function getPluginDirectory() {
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

function validateEntryPath(entry) {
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

async function deploy() {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(pluginId)) {
    throw new Error(`Invalid plugin ID: ${pluginId}`);
  }

  const manifestPath = path.join(sourceDir, "manifest.json");

  const manifest = JSON.parse(
    await fs.readFile(manifestPath, "utf8")
  );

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

  const entryPath = validateEntryPath(manifest.entry);
  const entryStat = await fs.stat(entryPath);

  if (!entryStat.isFile()) {
    throw new Error(`Plugin entry is not a file: ${manifest.entry}`);
  }

  const pluginRoot = getPluginDirectory();
  const destination = path.join(pluginRoot, pluginId);

  await fs.mkdir(pluginRoot, { recursive: true });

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
    await fs.rm(staging, { recursive: true, force: true });
    await fs.rm(backup, { recursive: true, force: true });

    await fs.cp(sourceDir, staging, {
      recursive: true,
      errorOnExist: true,
      force: false
    });

    try {
      await fs.rename(destination, backup);
      backedUp = true;
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    await fs.rename(staging, destination);

    if (backedUp) {
      await fs.rm(backup, { recursive: true, force: true });
    }

    console.log("\nMicroRX plugin deployed successfully");
    console.log("--------------------------------------");
    console.log(`Plugin:      ${manifest.name}`);
    console.log(`ID:          ${pluginId}`);
    console.log(`Version:     ${manifest.version}`);
    console.log(`Source:      ${sourceDir}`);
    console.log(`Destination: ${destination}`);
    console.log("--------------------------------------\n");

  } catch (error) {
    await fs.rm(staging, { recursive: true, force: true });

    if (backedUp) {
      try {
        await fs.rename(backup, destination);
      } catch {
        console.error(`Backup preserved at: ${backup}`);
      }
    }

    throw error;
  }
}

deploy().catch(error => {
  console.error("\nPlugin deployment failed:");
  console.error(error.message);
  process.exitCode = 1;
});
