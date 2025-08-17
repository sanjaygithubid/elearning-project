
import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { logger } from "../utils/logger.js";

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const isApp = err instanceof AppError;
  const status = isApp ? err.statusCode : 500;
  const message = isApp ? err.message : "Internal Server Error";

  logger.error(err);
  res.status(status).json({ error: message, details: isApp ? err.details : undefined });
};
