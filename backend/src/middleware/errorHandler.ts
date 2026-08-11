import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types';
import { sendError } from '../utils/response';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('[Unhandled Error]:', err);

  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.errors);
  }

  if (err.code === 'P2002') {
    const fields = err.meta?.target || 'field';
    return sendError(res, `Unique constraint violation on ${fields}`, 400);
  }

  if (err.code === 'P2025') {
    return sendError(res, 'Record not found', 404);
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  return sendError(res, message, statusCode);
};

export const notFoundHandler = (req: Request, res: Response) => {
  return sendError(res, `Route not found: ${req.originalUrl}`, 404);
};
