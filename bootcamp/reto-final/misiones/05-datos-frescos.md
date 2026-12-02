# Misión 5 — Datos frescos 📡

> La app ya habla con la API de tu dominio, pero la caché le está jugando en contra.

**Repasa:** [Semana 05](../../week-05-networking_tanstack_query/README.md) — Networking con TanStack Query.

## Objetivo

Que cada registro muestre **su** detalle, que lo que creas aparezca en la lista sin recargar y
que, si la API falla, la lista lo diga con un botón para reintentar.

Necesitas la API corriendo (`node reto.mjs api`). Tu síntoma exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `useDetalle` usa una `queryKey` distinta por `id`.
- `useCrear` invalida la lista al terminar.
- `ListaScreen` usa `isError`.
- **En vivo:** la API sirvió el detalle de al menos 2 registros distintos.
- La sección "Misión 5" de la bitácora.

## Pistas

### Pista 1

Mira la terminal de la API mientras usas la app: cada petición aparece ahí. ¿La app pide lo
que esperas cuando abres un detalle o creas un registro? Para probar errores, detén la API un
momento.

### Pista 2

Los hooks están en `src/hooks/use<Coleccion>.ts`. En TanStack Query la `queryKey` es la
dirección de la caché: dos consultas con la misma key comparten resultado. Después de una
mutación, `queryClient.invalidateQueries` marca como viejo lo que cambió.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
