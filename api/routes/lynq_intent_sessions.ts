// Auto-generated API endpoints for LynqIntentSession table
import { Router, Request, Response } from 'express';
import { db } from '../db';

const router = Router();

export const getLynqIntentSessions = async (req: Request, res: Response) => {
  const lynqIntentSessions = await db.lynqIntentSession.findMany();
  res.json(lynqIntentSessions);
};

export const getLynqIntentSessionById = async (req: Request, res: Response) => {
  const record = await db.lynqIntentSession.findUnique({
    where: { id: req.params.id }
  });
  res.json(record);
};

export const createLynqIntentSession = async (req: Request, res: Response) => {
  const record = await db.lynqIntentSession.create({
    data: req.body
  });
  res.status(201).json(record);
};

export const updateLynqIntentSession = async (req: Request, res: Response) => {
  const record = await db.lynqIntentSession.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(record);
};

export const deleteLynqIntentSession = async (req: Request, res: Response) => {
  await db.lynqIntentSession.delete({
    where: { id: req.params.id }
  });
  res.status(204).send();
};

export default router;