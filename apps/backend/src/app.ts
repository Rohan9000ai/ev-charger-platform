import { randomUUID } from "node:crypto";
import express from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.middleware.js";
import { createRateLimit } from "./middlewares/rateLimit.middleware.js";
import { logger } from "./utils/logger.js";

export function createApp() {
  const app = express();
  app.set("trust proxy", env.TRUST_PROXY);

  app.use(
    pinoHttp({
      logger,
      genReqId: (_req, res) => {
        const id = randomUUID();
        res.setHeader("X-Request-Id", id);
        return id;
      },
      // Keeps headers, IPs and query strings out of the logs.
      serializers: {
        req: (req) => ({ id: req.id, method: req.method, path: req.url.split("?")[0] }),
        res: (res) => ({ statusCode: res.statusCode }),
      },
    }),
  );
  app.use(helmet());

  // Before the rate limit, so health checks are never blocked.
  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use(createRateLimit({ name: "global", limit: 100, windowSeconds: 60 }));
  app.use(express.json({ limit: "100kb" }));

  // Feature routes are added here.

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
