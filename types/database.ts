// Auto-generated types from database schema

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface LynqIntentSession {
  id: string;
  customerId: string;
  rawInput: string;
  parsedIntent: unknown;
  answers: unknown;
  status: string;
  expiresAt: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TasksCategory {
  taskId: string;
  categoryId: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
  updatedAt: string;
}