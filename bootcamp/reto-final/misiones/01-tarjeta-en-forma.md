# Misión 1 — Tarjeta en forma 🧱

> Lo primero que verán los inversionistas es la lista. Si las tarjetas se ven rotas, la demo
> termina antes de empezar.

**Repasa:** [Semana 01](../../week-01-core_components_y_flexbox/README.md) — Core Components y Flexbox.

## Objetivo

Que cada tarjeta de tu entidad (`src/components/Tarjeta<Tipo>.tsx`) sea **una fila**: avatar
circular con la inicial centrada a la izquierda, datos en medio ocupando el espacio libre y la
estrella ☆ pegada al borde derecho.

Tu síntoma exacto está en el **Reporte de QA** de `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `styles.fila` es una fila horizontal.
- `styles.contenido` ocupa el espacio libre.
- `styles.avatar` centra la inicial en los dos ejes.
- La sección "Misión 1" de `bitacora.md` tiene 15 palabras o más y menciona tu dominio.

## Pistas

### Pista 1

Abre la app en el navegador y compara lo que ves con el objetivo. Luego busca el `StyleSheet`
al final de `Tarjeta<Tipo>.tsx`: el problema está en uno de sus estilos, no en el JSX.

### Pista 2

Repasa los tres ejes de Flexbox de la semana 1: `flexDirection` decide el eje principal,
`flex: 1` reparte el espacio libre y `alignItems` / `justifyContent` alinean en cada eje.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
