// Needs Redis running (pnpm db:up).
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import express from "express";

process.env.LOG_LEVEL = "silent";

const { createApp } = await import("./app.js");
const { parseEnv } = await import("./config/env.js");
const { redis } = await import("./config/redis.js");
const { createRateLimit } = await import("./middlewares/rateLimit.middleware.js");

const servers: Server[] = [];

function listen(app: express.Express): string {
  const server = app.listen(0);
  servers.push(server);
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

after(async () => {
  servers.forEach((s) => s.close());
  await redis.quit();
});

test("GET /health returns 200", async () => {
  const res = await fetch(`${listen(createApp())}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});

test("too many requests get 429 with Retry-After", async () => {
  const app = express();
  app.use(createRateLimit({ name: `test-${randomUUID()}`, limit: 2, windowSeconds: 60 }));
  app.get("/", (_req, res) => {
    res.sendStatus(200);
  });
  const url = listen(app);
  await fetch(url);
  await fetch(url);
  const res = await fetch(url);
  assert.equal(res.status, 429);
  assert.ok(res.headers.get("retry-after"));
});

test("missing keys are reported by name", () => {
  assert.throws(() => parseEnv({}), /DATABASE_URL[\s\S]*REDIS_URL/);
});
