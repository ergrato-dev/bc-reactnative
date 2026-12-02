import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritosState {
  ids: number[];
  toggle: (id: number) => void;
  limpiar: () => void;
}

export const useFavoritos = create<FavoritosState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((state) => {
          if (state.ids.includes(id)) {
//@@m4:v2
            return { ids: state.ids.filter((x) => x === id) };
//@@m4:otras
            return { ids: state.ids.filter((x) => x !== id) };
//@@m4:fin
          }
//@@m4:v0
          state.ids.push(id);
          return { ids: state.ids };
//@@m4:otras
          return { ids: [...state.ids, id] };
//@@m4:fin
        }),
      limpiar: () => set({ ids: [] }),
    }),
    {
//@@m7:v1
      name: `__SLUG__-favoritos-${Date.now()}`,
//@@m7:otras
      name: '__SLUG__-favoritos',
//@@m7:fin
      storage: createJSONStorage(() => AsyncStorage),
//@@m7:v0
      partialize: (state) => ({ limpiar: state.limpiar }),
//@@m7:otras
      partialize: (state) => ({ ids: state.ids }),
//@@m7:fin
    },
  ),
);
