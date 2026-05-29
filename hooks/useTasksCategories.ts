// Auto-generated React Query hooks for TasksCategory table
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { TasksCategory } from '../types/database';

export const useTasksCategories = () => {
  return useQuery({
    queryKey: ['tasks_categories'],
    queryFn: async () => {
      const res = await fetch('/api/tasks_categories');
      return res.json() as Promise<TasksCategory[]>;
    }
  });
};

export const useCreateTasksCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<TasksCategory>) => {
      const res = await fetch('/api/tasks_categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks_categories'] });
    }
  });
};