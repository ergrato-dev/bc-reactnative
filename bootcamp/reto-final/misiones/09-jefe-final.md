# 👾 Jefe final — La API hostil

> Faltan minutos para la demo y alguien soltó al jefe en el servidor: tokens que duran 15
> segundos, respuestas lentas y errores 500 al azar. Tu app debe aguantar sin que el público
> lo note.

**Repasa:** semanas 5 y 8 (reintentos de TanStack Query y refresh de tokens).

## Cómo se juega

1. Necesitas las misiones 5 y 8 superadas.
2. `node reto.mjs jefe` despierta al jefe. **El cronómetro arranca.**
3. Usa tu app: lista, detalles, favoritos, crear. Mira la terminal de la API.
4. `node reto.mjs verificar` hasta que diga que lo venciste. ⚡ En menos de 10 minutos: +50 XP.

## Lo que comprueba `node reto.mjs verificar`

- El `QueryClient` de `App.tsx` reintenta las consultas fallidas.
- **En vivo, desde que despertó el jefe:** 15 peticiones OK, 2 tokens renovados y al menos un
  error 500 recuperado por un reintento automático en menos de 8 segundos.
- La sección "Misión 9" de la bitácora.

## Pistas

### Pista 1

Lee la terminal de la API mientras usas la app: los 💥 son los golpes del jefe. ¿Tu app vuelve a
intentar sola o se queda en el mensaje de error hasta que tocas "Reintentar"?

### Pista 2

Hay una trampa que estuvo escondida todo el reto: busca en `App.tsx` cómo está configurado el
`QueryClient`. TanStack Query reintenta por defecto con espera creciente... salvo que alguien
lo apague.

### Pista 3

En `App.tsx`, cambia `retry: false` por un número de reintentos (por ejemplo `retry: 3`).
El refresh de tokens ya lo resolviste en la misión 8: si la sesión se cae, revisa esa misión.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
