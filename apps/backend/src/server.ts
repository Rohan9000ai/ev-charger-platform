import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";
import { redis } from "./config/redis.js";
import { logger } from "./utils/logger.js";

async function main() {
  // Stop at once if PostgreSQL or Redis cannot be reached.
  await prisma.$queryRaw`SELECT 1`;
  await redis.ping();

  const server = createApp().listen(env.PORT, (error?: Error) => {
    if (error) {
      logger.fatal({ err: error }, "could not listen");
      process.exit(1);
    }
    logger.info(`API listening on port ${env.PORT}`);
  });

  const shutdown = (signal: string) => {
    logger.info(`${signal} received, shutting down`);
    setTimeout(() => process.exit(1), 10_000).unref();
    server.close(async () => {
      await Promise.allSettled([prisma.$disconnect(), redis.quit()]);
      process.exit(0);
    });
  };
  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((err) => {
  logger.fatal({ err }, "startup failed");
  process.exit(1);
});
