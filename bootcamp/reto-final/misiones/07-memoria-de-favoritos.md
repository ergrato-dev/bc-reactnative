# Misión 7 — Memoria de favoritos 💾

> Los inversionistas marcan sus favoritos, alguien recarga la página... y todo desaparece.

**Repasa:** [Semana 07](../../week-07-persistencia_local/README.md) — Persistencia local (y `persist` de la [semana 4](../../week-04-estado_global_zustand/README.md)).

## Objetivo

Que los favoritos sobrevivan a una recarga (F5) gracias al middleware `persist` de Zustand
con `AsyncStorage`.

Tu síntoma exacto está en `partida/FICHA.md`. Todas las variantes se ven igual: la causa
cambia.

## Lo que comprueba `node reto.mjs verificar`

- `partialize` guarda los `ids` (o no existe).
- El `name` del persist es un texto fijo.
- El persist usa `createJSONStorage(() => AsyncStorage)`.
- `App.tsx` no borra los favoritos al arrancar.
- La sección "Misión 7" de la bitácora.

## Pistas

### Pista 1

En el navegador, abre las herramientas de desarrollo (F12) → Application → Local Storage.
`AsyncStorage` en web guarda ahí: mira qué se guarda, con qué nombre y qué pasa al recargar.

### Pista 2

Repasa las piezas de `persist`: `name` (la clave en el almacenamiento), `storage` (dónde) y
`partialize` (qué parte del estado). Revisa también si algo borra el estado justo después de
cargarlo.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
