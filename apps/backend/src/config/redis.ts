import { Redis } from "ioredis";
import { logger } from "../utils/logger.js";
import { env } from "./env.js";

export const redis = new Redis(env.REDIS_URL, {
  connectTimeout: 5_000,
  commandTimeout: 3_000,
  maxRetriesPerRequest: 2,
});

redis.on("error", (err) => logger.error({ err }, "redis error"));
