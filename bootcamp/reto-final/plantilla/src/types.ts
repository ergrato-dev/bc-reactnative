import type { CATEGORIAS } from './config';

export type Categoria = (typeof CATEGORIAS)[number];

/** Entidad principal de __DOMINIO__ */
export interface __Tipo__ {
  id: number;
  nombre: string;
  __texto__: string;
  __numero__: number;
  __categoria__: Categoria;
}

export type Nuevo__Tipo__ = Omit<__Tipo__, 'id'>;

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface Usuario {
  id: number;
  username: string;
  nombre: string;
}

export interface RespuestaLogin extends AuthTokens {
  usuario: Usuario;
}

/** Lo que devuelve GET /reto/estado: el marcador del juego */
export interface EstadoReto {
  dominio: string;
  xp: number;
  maxXp: number;
  nivel: string;
  siguiente: { nivel: string; xp: number } | null;
  misiones: { n: number; titulo: string; emoji: string; ok: boolean; pistas: number }[];
  insignias: { emoji: string; nombre: string }[];
  jefe: { activo: boolean; superado: boolean; minutos: number | null };
}
