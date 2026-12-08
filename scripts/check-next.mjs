import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Scope: November 2026 Next.js bulletin, stable 16.x only. Not a general audit.
const targets = ["next", "eslint-config-next"];

export function checkResolved(packages, installed) {
  const locked = new Map();
  for (const [location, pkg] of Object.entries(packages)) {
    const name = pkg.name ?? location.split("node_modules/").at(-1);
    if (!targets.includes(name)) continue;
    const version = /^16\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(pkg.version);
    if (!version || +version[1] < 4 || (+version[1] === 4 && +version[2] < 5)) {
      throw new Error(`${location}: ${pkg.version}; expected stable Next 16 >= 16.4.5`);
    }
    locked.set(location, { name, version: pkg.version });
  }
  for (const name of targets) {
    const location = `node_modules/${name}`;
    if (locked.get(location)?.name !== name ||
        !installed.some((p) => p.location === location && p.name === name)) {
      throw new Error(`${location}: required in lock and installation`);
    }
  }
  for (const { location, name, version } of installed) {
    const entry = locked.get(location);
    if (!entry || entry.name !== name || entry.version !== version) {
      throw new Error(`${location}: installed ${name}@${version} differs from lock`);
    }
  }
  if (locked.get("node_modules/next").version !== locked.get("node_modules/eslint-config-next").version) {
    throw new Error("eslint-config-next must match the installed Next.js release");
  }
  return locked;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const readJSON = (path) => JSON.parse(readFileSync(path, "utf8"));
  const lock = readJSON("package-lock.json");
  const installed = JSON.parse(execFileSync("npm", ["query", '[name="next"], [name="eslint-config-next"]'], {
    encoding: "utf8",
  })).map(({ location }) => {
    // Read the real installed manifest, not just npm's virtual tree metadata.
    const { name, version } = readJSON(`${location}/package.json`);
    return { location, name, version };
  });
  for (const [location, { version }] of checkResolved(lock.packages, installed)) {
    console.log(`${location}: ${version} (November floor OK)`);
  }
}
