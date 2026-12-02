# Misión 2 — Lista y buscador 📜

> El cliente quiere buscar en su catálogo durante la demo. Hoy la lista protesta en consola o
> el buscador no responde.

**Repasa:** [Semana 02](../../week-02-listas_inputs_y_estilos/README.md) — Listas, inputs y estilos.

## Objetivo

Que la `FlatList` de `src/screens/ListaScreen.tsx` identifique cada registro sin repetir keys
y que el buscador filtre mientras escribes (prueba con parte de un nombre).

Tu síntoma exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `keyExtractor` usa el `id` del registro.
- El `TextInput` del buscador actualiza `busqueda` con `onChangeText`.
- La sección "Misión 2" de la bitácora (15 palabras, con tu dominio).

## Pistas

### Pista 1

Abre la consola del navegador (F12) y mira los avisos en rojo o amarillo mientras usas la lista.
Prueba también a escribir en el buscador.

### Pista 2

Un `TextInput` controlado necesita dos cosas: `value` y una función que actualice ese valor.
Una key de `FlatList` debe ser única y estable: piensa qué campo de tus datos nunca se repite.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
