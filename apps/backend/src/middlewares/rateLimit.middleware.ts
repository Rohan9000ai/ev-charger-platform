import { rateLimit } from "express-rate-limit";
import { RedisStore, type RedisReply } from "rate-limit-redis";
import { redis } from "../config/redis.js";

interface Options {
  name: string;
  limit: number;
  windowSeconds: number;
}

/** Counts per IP address, stored in Redis. Answers 429 with Retry-After. */
export function createRateLimit({ name, limit, windowSeconds }: Options) {
  return rateLimit({
    windowMs: windowSeconds * 1000,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    // If Redis is down, let requests through rather than fail them all.
    passOnStoreError: true,
    store: new RedisStore({
      prefix: `rl:${name}:`,
      sendCommand: (command: string, ...args: string[]) =>
        redis.call(command, ...args) as Promise<RedisReply>,
    }),
    message: { error: "TOO_MANY_REQUESTS" },
  });
}
