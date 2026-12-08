import assert from "node:assert/strict";
import test from "node:test";
import { checkResolved } from "../scripts/check-next.mjs";

const installed = ["next", "eslint-config-next"].map((name) => ({
  name, version: "16.4.6", location: `node_modules/${name}`,
}));
const lock = Object.fromEntries(installed.map(({ location, version }) => [location, { version }]));

test("accepts aligned, resolved stable releases including the exact floor", () => {
  for (const version of ["16.4.5", "16.4.6", "16.10.0"]) {
    const packages = Object.fromEntries(installed.map(({ location }) => [location, { version }]));
    assert.doesNotThrow(() => checkResolved(packages, installed.map((p) => ({ ...p, version }))));
  }
});

test("rejects old or non-stable versions even in nested and aliased resolutions", () => {
  for (const version of ["16.2.7", "16.4.4", "16.4.5-canary.1", "17.0.0", "^16.4.5"]) {
    for (const key of ["node_modules/pkg/node_modules/next", "node_modules/next-alias"]) {
      assert.throws(() => checkResolved({ ...lock, [key]: { name: "next", version } }, installed), /expected stable/);
    }
  }
});

test("rejects an empty tree, install drift, untracked copies or mismatched preset", () => {
  assert.throws(() => checkResolved({}, installed), /required/);
  assert.throws(() => checkResolved(lock, []), /required/);
  assert.throws(() => checkResolved(lock, installed.map((p) => ({ ...p, version: "16.2.7" }))), /differs/);
  assert.throws(() => checkResolved(lock, [...installed, { ...installed[0], location: "node_modules/unlocked" }]), /differs/);
  assert.throws(() => checkResolved({ ...lock, "node_modules/next": { version: "16.4.5" } },
    [{ ...installed[0], version: "16.4.5" }, installed[1]]), /must match/);
});
