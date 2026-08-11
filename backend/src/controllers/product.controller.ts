import { Request, Response, NextFunction } from 'express';
import * as productService from '../services/product.service';
import { sendSuccess } from '../utils/response';

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const product = await productService.createProduct(req.body);
    return sendSuccess(res, 'Product created successfully', product, 201);
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await productService.getProducts(req.query as any);
    return sendSuccess(res, 'Products retrieved successfully', result.products, 200, result.meta);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    return sendSuccess(res, 'Product details retrieved', product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updated = await productService.updateProduct(id, req.body);
    return sendSuccess(res, 'Product updated successfully', updated);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await productService.deleteProduct(id);
    return sendSuccess(res, result.message);
  } catch (error) {
    next(error);
  }
};
