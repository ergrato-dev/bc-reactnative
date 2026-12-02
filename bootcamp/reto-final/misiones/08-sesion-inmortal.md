# Misión 8 — Sesión inmortal 🔐

> En plena demo, el token caduca. Una buena app pide uno nuevo sin que nadie lo note. La tuya...
> no tanto.

**Repasa:** [Semana 08](../../week-08-autenticacion/README.md) — Autenticación (JWT, refresh token, interceptores de Axios).

## Objetivo

Que `src/services/api.ts` envíe `Authorization: Bearer <token>` y que, ante un 401, refresque
el token, lo guarde y repita la petición original **una sola vez**, sin sacarte al login.

Para provocar la caducidad: `node reto.mjs expirar` y luego navega en la app. Tu síntoma
exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- El interceptor de request envía `Bearer`.
- Tras refrescar se llama a `saveTokens`.
- El reintento se hace con la instancia `api`.
- **En vivo:** tus últimas peticiones llegan con `Bearer` y la API vio un refresh seguido de
  una petición OK con el token nuevo.
- La sección "Misión 8" de la bitácora (describe el flujo 401 → refresh → reintento).

## Pistas

### Pista 1

Ejecuta `node reto.mjs expirar`, navega y lee la terminal de la API: cada línea dice el código
de respuesta y si hubo `refresh_ok` o `refresh_fail`. Una advertencia "sin Bearer" también es
una pista.

### Pista 2

Recorre el interceptor de respuesta paso a paso: ¿qué token sale en el reintento? Recuerda que
el interceptor de **request** lee el token guardado en cada petición, y que solo la instancia
`api` tiene interceptores (`axios` a secas no).

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
