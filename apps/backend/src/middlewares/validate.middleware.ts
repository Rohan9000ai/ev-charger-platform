import type { RequestHandler } from "express";
import type { z } from "zod";

type Part = "body" | "query" | "params";

/** Puts the checked data in res.locals.body, .query or .params. */
export function validate(schema: z.ZodType, part: Part = "body"): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      res.status(400).json({
        error: "VALIDATION_ERROR",
        details: result.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      });
      return;
    }
    res.locals[part] = result.data;
    next();
  };
}
