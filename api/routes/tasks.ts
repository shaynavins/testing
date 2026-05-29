// Auto-generated API endpoints for Task table
import { Router, Request, Response } from 'express';
import { db } from '../db';

const router = Router();

export const getTasks = async (req: Request, res: Response) => {
  const tasks = await db.task.findMany();
  res.json(tasks);
};

export const getTaskById = async (req: Request, res: Response) => {
  const record = await db.task.findUnique({
    where: { id: req.params.id }
  });
  res.json(record);
};

export const createTask = async (req: Request, res: Response) => {
  const record = await db.task.create({
    data: req.body
  });
  res.status(201).json(record);
};

export const updateTask = async (req: Request, res: Response) => {
  const record = await db.task.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(record);
};

export const deleteTask = async (req: Request, res: Response) => {
  await db.task.delete({
    where: { id: req.params.id }
  });
  res.status(204).send();
};

export default router;