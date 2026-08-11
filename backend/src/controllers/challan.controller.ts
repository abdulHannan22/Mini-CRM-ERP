import { Request, Response, NextFunction } from 'express';
import * as challanService from '../services/challan.service';
import { sendSuccess } from '../utils/response';

export const createChallan = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { customerId, items } = req.body;
    const userId = req.user!.userId;
    const challan = await challanService.createChallan(customerId, items, userId);
    return sendSuccess(res, 'Sales Challan created as DRAFT', challan, 201);
  } catch (error) {
    next(error);
  }
};

export const getChallans = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await challanService.getChallans(req.query as any);
    return sendSuccess(res, 'Sales Challans retrieved successfully', result.challans, 200, result.meta);
  } catch (error) {
    next(error);
  }
};

export const getChallanById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const challan = await challanService.getChallanById(id);
    return sendSuccess(res, 'Sales Challan details retrieved', challan);
  } catch (error) {
    next(error);
  }
};

export const updateChallan = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { customerId, items } = req.body;
    const updated = await challanService.updateChallan(id, customerId, items);
    return sendSuccess(res, 'Sales Challan updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

export const confirmChallan = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;
    const confirmed = await challanService.confirmChallan(id, userId);
    return sendSuccess(res, 'Sales Challan confirmed and inventory deducted', confirmed);
  } catch (error) {
    next(error);
  }
};

export const cancelChallan = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;
    const cancelled = await challanService.cancelChallan(id, userId);
    return sendSuccess(res, 'Sales Challan cancelled', cancelled);
  } catch (error) {
    next(error);
  }
};
