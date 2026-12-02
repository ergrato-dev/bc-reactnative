import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as authService from '../services/authService';
import { clearTokens, saveTokens } from '../services/tokenService';
import type { Usuario } from '../types';

interface AuthState {
  usuario: Usuario | null;
  autenticado: boolean;
  entrar: (username: string, password: string) => Promise<void>;
  salir: () => Promise<void>;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      usuario: null,
      autenticado: false,
      entrar: async (username, password) => {
        const r = await authService.login(username, password);
        await saveTokens({ accessToken: r.accessToken, refreshToken: r.refreshToken });
        set({ usuario: r.usuario, autenticado: true });
      },
      salir: async () => {
        await clearTokens();
        set({ usuario: null, autenticado: false });
      },
    }),
    {
      name: '__SLUG__-auth',
      storage: createJSONStorage(() => AsyncStorage),
      // Los tokens NO van aquí: están en tokenService
      partialize: (state) => ({ usuario: state.usuario, autenticado: state.autenticado }),
    },
  ),
);
