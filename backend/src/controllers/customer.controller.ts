import { Request, Response, NextFunction } from 'express';
import * as customerService from '../services/customer.service';
import { sendSuccess } from '../utils/response';

export const createCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.userId;
    const customer = await customerService.createCustomer(req.body, userId);
    return sendSuccess(res, 'Customer created successfully', customer, 201);
  } catch (error) {
    next(error);
  }
};

export const getCustomers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await customerService.getCustomers(req.query as any);
    return sendSuccess(res, 'Customers retrieved successfully', result.customers, 200, result.meta);
  } catch (error) {
    next(error);
  }
};

export const getCustomerById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const customer = await customerService.getCustomerById(id);
    return sendSuccess(res, 'Customer details retrieved', customer);
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updated = await customerService.updateCustomer(id, req.body);
    return sendSuccess(res, 'Customer updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

export const deleteCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await customerService.deleteCustomer(id);
    return sendSuccess(res, result.message);
  } catch (error) {
    next(error);
  }
};

export const addFollowUp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { note, followUpDate } = req.body;
    const userId = req.user!.userId;
    const followUp = await customerService.addFollowUp(
      id,
      note,
      followUpDate,
      userId
    );
    return sendSuccess(res, 'Follow-up log added successfully', followUp, 201);
  } catch (error) {
    next(error);
  }
};

export const getFollowUps = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const followUps = await customerService.getCustomerFollowUps(id);
    return sendSuccess(res, 'Customer follow-up history retrieved', followUps);
  } catch (error) {
    next(error);
  }
};
