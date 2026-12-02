# Misión 4 — Estrella rebelde 🐻

> Los favoritos son la función estrella (literal) de la demo, y no responden como deberían.

**Repasa:** [Semana 04](../../week-04-estado_global_zustand/README.md) — Estado global con Zustand.

## Objetivo

Que la estrella ☆/★ de cada tarjeta cambie al instante al tocarla, que la pestaña Favoritos
muestre los marcados y que quitar uno no afecte a los demás.

Tu síntoma exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `favoritosStore.ts` no muta el arreglo (`push`, `splice`...).
- Quitar un favorito conserva los demás.
- Los componentes se suscriben con `useFavoritos(selector)`, no con `getState()`.
- La sección "Misión 4" de la bitácora.

## Pistas

### Pista 1

Marca y desmarca varias estrellas y mira también la pestaña Favoritos. ¿Falla el **store**
(los datos) o el **componente** (cómo los lee)?

### Pista 2

Zustand solo vuelve a pintar un componente si el valor que selecciona cambia de referencia.
Dos reglas de la semana 4: el estado se actualiza con objetos y arreglos **nuevos**, y los
componentes leen el store con el hook y un selector.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
