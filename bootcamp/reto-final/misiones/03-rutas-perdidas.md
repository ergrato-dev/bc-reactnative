# Misión 3 — Rutas perdidas 🧭

> El dev anterior renombró rutas a última hora. Algo en la navegación ya no cuadra... y tu
> marcador podría estar escondido.

**Repasa:** [Semana 03](../../week-03-react_navigation/README.md) — React Navigation.

## Objetivo

Que tocar una tarjeta abra su **Detalle**, que los tipos de navegación estén bien declarados y
que la pestaña 🎮 **Panel del jugador** aparezca en la barra inferior.

Tu síntoma exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `pnpm type-check` (dentro de `partida/`) termina **sin errores**.
- `ListaScreen` navega a la ruta `"Detalle"`.
- `AppTabs` registra la pestaña `"Panel"`.
- La sección "Misión 3" de la bitácora.

## Pistas

### Pista 1

Ejecuta `pnpm type-check` dentro de `partida/`. TypeScript conoce tus rutas por
`src/navigation/types.ts`: si algo no coincide, te dice el archivo y la línea.

### Pista 2

Revisa juntos los tres sitios donde vive una ruta: su tipo en `types.ts`, su registro
(`<Stack.Screen>` o `<Tab.Screen>` en `AppTabs.tsx`) y la llamada a `navigation.navigate`.
Los tres deben usar el mismo nombre y los mismos parámetros.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
