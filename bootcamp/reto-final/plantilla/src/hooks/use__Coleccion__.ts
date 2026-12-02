import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import type { Nuevo__Tipo__, __Tipo__ } from '../types';

export const claves = {
  todos: ['__coleccion__'] as const,
  detalle: (id: number) => ['__coleccion__', id] as const,
};

export function useLista() {
  return useQuery({
    queryKey: claves.todos,
    queryFn: async () => (await api.get<__Tipo__[]>('/__coleccion__')).data,
  });
}

export function useDetalle(id: number) {
  return useQuery({
//@@m5:v0
    queryKey: ['__coleccion__', 'detalle'],
//@@m5:otras
    queryKey: claves.detalle(id),
//@@m5:fin
    queryFn: async () => (await api.get<__Tipo__>(`/__coleccion__/${id}`)).data,
  });
}

export function useCrear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (nuevo: Nuevo__Tipo__) => (await api.post<__Tipo__>('/__coleccion__', nuevo)).data,
//@@m5:v1
    onSuccess: () => {},
//@@m5:otras
    onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos }),
//@@m5:fin
  });
}
