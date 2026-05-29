// Auto-generated API endpoints for Category table
import { Router, Request, Response } from 'express';
import { db } from '../db';

const router = Router();

export const getCategories = async (req: Request, res: Response) => {
  const categories = await db.category.findMany();
  res.json(categories);
};

export const getCategoryById = async (req: Request, res: Response) => {
  const record = await db.category.findUnique({
    where: { id: req.params.id }
  });
  res.json(record);
};

export const createCategory = async (req: Request, res: Response) => {
  const record = await db.category.create({
    data: req.body
  });
  res.status(201).json(record);
};

export const updateCategory = async (req: Request, res: Response) => {
  const record = await db.category.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(record);
};

export const deleteCategory = async (req: Request, res: Response) => {
  await db.category.delete({
    where: { id: req.params.id }
  });
  res.status(204).send();
};

export default router;