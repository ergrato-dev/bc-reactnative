// Instancia de Axios para la API de __DOMINIO__, con interceptores de autenticación.
import axios, { type InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../config';
import { useAuth } from '../stores/authStore';
import { refrescar } from './authService';
import { getAccessToken, getRefreshToken, saveTokens } from './tokenService';

export const api = axios.create({ baseURL: API_URL, timeout: 10000 });

// REQUEST: inyecta el access token
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
//@@m8:v0
    config.headers.Authorization = token;
//@@m8:otras
    config.headers.Authorization = `Bearer ${token}`;
//@@m8:fin
  }
  return config;
});

type ConReintento = InternalAxiosRequestConfig & { _retry?: boolean };

// RESPONSE: 401 → refresh → reintento (una sola vez)
api.interceptors.response.use(
  (respuesta) => respuesta,
  async (error) => {
    const original = error.config as ConReintento | undefined;
    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true;
      const refreshToken = await getRefreshToken();
      if (!refreshToken) {
        await useAuth.getState().salir();
        return Promise.reject(error);
      }
      try {
        const nuevos = await refrescar(refreshToken);
//@@m8:v1
//@@m8:otras
        await saveTokens(nuevos);
//@@m8:fin
//@@m8:v2
        return axios(original);
//@@m8:otras
        original.headers.Authorization = `Bearer ${nuevos.accessToken}`;
        return api(original);
//@@m8:fin
      } catch {
        await useAuth.getState().salir();
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);
