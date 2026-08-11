import { Request, Response, NextFunction } from 'express';
import * as dashboardService from '../services/dashboard.service';
import { sendSuccess } from '../utils/response';

export const getDashboard = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const summary = await dashboardService.getDashboardSummary();
    return sendSuccess(res, 'Dashboard summary retrieved successfully', summary);
  } catch (error) {
    next(error);
  }
};
