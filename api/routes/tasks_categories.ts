// Auto-generated API endpoints for TasksCategory table
import { Router, Request, Response } from 'express';
import { db } from '../db';

const router = Router();

export const getTasksCategories = async (req: Request, res: Response) => {
  const tasksCategories = await db.tasksCategory.findMany();
  res.json(tasksCategories);
};

export const getTasksCategoryById = async (req: Request, res: Response) => {
  const record = await db.tasksCategory.findUnique({
    where: { taskId: req.params.id }
  });
  res.json(record);
};

export const createTasksCategory = async (req: Request, res: Response) => {
  const record = await db.tasksCategory.create({
    data: req.body
  });
  res.status(201).json(record);
};

export const updateTasksCategory = async (req: Request, res: Response) => {
  const record = await db.tasksCategory.update({
    where: { taskId: req.params.id },
    data: req.body
  });
  res.json(record);
};

export const deleteTasksCategory = async (req: Request, res: Response) => {
  await db.tasksCategory.delete({
    where: { taskId: req.params.id }
  });
  res.status(204).send();
};

export default router;