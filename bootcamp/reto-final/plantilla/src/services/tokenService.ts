// Tokens en SecureStore, nunca en AsyncStorage.
// SecureStore no existe en el navegador: en web (solo para este reto) se usa localStorage.
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { AuthTokens } from '../types';

const KEYS = { ACCESS: '__SLUG___access_token', REFRESH: '__SLUG___refresh_token' } as const;
const web = Platform.OS === 'web';

const leer = (k: string): Promise<string | null> =>
  web ? Promise.resolve(localStorage.getItem(k)) : SecureStore.getItemAsync(k);
const escribir = (k: string, v: string): Promise<void> =>
  web ? Promise.resolve(localStorage.setItem(k, v)) : SecureStore.setItemAsync(k, v);
const borrar = (k: string): Promise<void> =>
  web ? Promise.resolve(localStorage.removeItem(k)) : SecureStore.deleteItemAsync(k);

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Promise.all([escribir(KEYS.ACCESS, tokens.accessToken), escribir(KEYS.REFRESH, tokens.refreshToken)]);
}

export const getAccessToken = (): Promise<string | null> => leer(KEYS.ACCESS);
export const getRefreshToken = (): Promise<string | null> => leer(KEYS.REFRESH);

export async function clearTokens(): Promise<void> {
  await Promise.all([borrar(KEYS.ACCESS), borrar(KEYS.REFRESH)]);
}
