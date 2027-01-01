import type { ErrorRequestHandler, RequestHandler } from "express";
import { logger } from "../utils/logger.js";

export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
  ) {
    super(code);
  }
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "NOT_FOUND" });
};

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err instanceof AppError) {
    res.status(err.status).json({ error: err.code });
    return;
  }
  // Errors from the body parser, such as bad JSON or a body that is too large.
  if (typeof err?.status === "number" && err.status >= 400 && err.status < 500) {
    res.status(err.status).json({ error: "BAD_REQUEST" });
    return;
  }
  logger.error({ err, requestId: req.id }, "unhandled error");
  res.status(500).json({ error: "INTERNAL_ERROR", requestId: req.id });
};
