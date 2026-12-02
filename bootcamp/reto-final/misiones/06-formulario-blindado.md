# Misión 6 — Formulario blindado 📝

> El cliente quiere crear un registro en vivo frente a los inversionistas. Hoy el formulario
> o deja pasar basura o no deja pasar nada.

**Repasa:** [Semana 06](../../week-06-formularios_validacion/README.md) — Formularios y validación (React Hook Form + Zod).

## Objetivo

Que la pestaña ➕ **Nuevo** valide con tu esquema Zod antes de enviar, muestre los errores bajo
cada campo y cree un registro válido de tu dominio en la API.

Tu síntoma exacto está en `partida/FICHA.md`.

## Lo que comprueba `node reto.mjs verificar`

- `useForm` usa `zodResolver(esquema<Tipo>)`.
- El botón Guardar pasa por `handleSubmit`.
- **En vivo:** la API recibió un registro válido (respuesta 201).
- La sección "Misión 6" de la bitácora (incluye el registro que creaste).

## Pistas

### Pista 1

Prueba a guardar el formulario vacío y luego uno bien lleno. Mira qué responde la API en su
terminal: si rechaza el registro, el mensaje dice qué campo falló.

### Pista 2

Revisa los tres eslabones de la semana 6: el esquema en `src/schemas/esquema<Tipo>.ts`, el
`resolver` de `useForm` y el `onPress` del botón. Recuerda que un `TextInput` siempre
entrega texto, aunque escribas un número.

### Pista 3

Depende de tu variante: la muestra `node reto.mjs pista N` con los nombres de tu app.

---

[⬅️ Volver al reto](../README.md) · [Tu ficha](../partida/FICHA.md)
