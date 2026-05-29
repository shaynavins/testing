// Auto-generated React Query hooks for LynqIntentSession table
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { LynqIntentSession } from '../types/database';

export const useLynqIntentSessions = () => {
  return useQuery({
    queryKey: ['lynq_intent_sessions'],
    queryFn: async () => {
      const res = await fetch('/api/lynq_intent_sessions');
      return res.json() as Promise<LynqIntentSession[]>;
    }
  });
};

export const useCreateLynqIntentSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<LynqIntentSession>) => {
      const res = await fetch('/api/lynq_intent_sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lynq_intent_sessions'] });
    }
  });
};