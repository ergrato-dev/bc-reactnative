// Llamadas de autenticación: van con axios directo, sin los interceptores de `api`.
import axios from 'axios';
import { API_URL } from '../config';
import type { AuthTokens, RespuestaLogin } from '../types';

export async function login(username: string, password: string): Promise<RespuestaLogin> {
  const { data } = await axios.post<RespuestaLogin>(`${API_URL}/auth/login`, { username, password });
  return data;
}

export async function refrescar(refreshToken: string): Promise<AuthTokens> {
  const { data } = await axios.post<AuthTokens>(`${API_URL}/auth/refresh`, { refreshToken });
  return data;
}
