import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import plugin from "../index.js";

test("manifest.json declares Plugin Protocol 1.1 and required capabilities", () => {
  const manifestPath = path.resolve(import.meta.dirname, "../manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  assert.equal(manifest.manifestVersion, "1.1");
  assert.equal(manifest.id, "katsura-provider-llama-cpp");
  assert.equal(manifest.entry, "index.js");
  assert.ok(manifest.capabilities.includes("app/provider.provide"));
  assert.ok(manifest.capabilities.includes("app/network.fetch"));
});

test("onload registers local-runtime llama-cpp provider even when server is offline, and onunload unregisters it", async () => {
  const calls = [];
  const ctx = {
    config: { get: () => ({ baseUrl: "http://127.0.0.1:8080/v1", maxConcurrentRequests: 2 }) },
    log: { info: () => {} },
    network: {
      async fetch() {
        throw new Error("ECONNREFUSED");
      },
    },
    bus: {
      async request(channel, payload) {
        calls.push({ channel, payload });
        return { ok: true };
      },
    },
  };

  await plugin.onload(ctx);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].channel, "provider:register");
  assert.equal(calls[0].payload.provider.id, "llama-cpp");
  assert.equal(calls[0].payload.provider.providerClass, "local-runtime");
  assert.equal(calls[0].payload.provider.authType, "none");
  assert.equal(calls[0].payload.provider.runtimePolicy.maxConcurrentRequests, 2);

  await plugin.onunload(ctx);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].channel, "provider:unregister");
  assert.deepEqual(calls[1].payload, { providerId: "llama-cpp" });
});
