// Auto-generated API endpoints for User table
import { Router, Request, Response } from 'express';
import { db } from '../db';

const router = Router();

export const getUsers = async (req: Request, res: Response) => {
  const users = await db.user.findMany();
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const record = await db.user.findUnique({
    where: { id: req.params.id }
  });
  res.json(record);
};

export const createUser = async (req: Request, res: Response) => {
  const record = await db.user.create({
    data: req.body
  });
  res.status(201).json(record);
};

export const updateUser = async (req: Request, res: Response) => {
  const record = await db.user.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(record);
};

export const deleteUser = async (req: Request, res: Response) => {
  await db.user.delete({
    where: { id: req.params.id }
  });
  res.status(204).send();
};

export default router;