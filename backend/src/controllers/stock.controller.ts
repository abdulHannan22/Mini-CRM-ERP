import { Request, Response, NextFunction } from 'express';
import * as stockService from '../services/stock.service';
import { sendSuccess } from '../utils/response';

export const createStockMovement = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId, quantity, movementType, reason } = req.body;
    const userId = req.user!.userId;
    const result = await stockService.createStockMovement(
      productId,
      quantity,
      movementType,
      reason,
      userId
    );
    return sendSuccess(res, 'Stock movement recorded successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

export const getStockMovements = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await stockService.getStockMovements(req.query as any);
    return sendSuccess(res, 'Stock movements log retrieved', result.movements, 200, result.meta);
  } catch (error) {
    next(error);
  }
};
