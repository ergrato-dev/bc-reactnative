# Rúbrica — Reto final "Rescate de app"

[⬅️ Volver al reto](README.md)

Evaluación **formativa**: el reto no suma a la nota. Sirve para que el aprendiz y el instructor vean
qué temas de las semanas 1 a 8 están firmes antes de la fase avanzada y cuáles reforzar.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## Competencias y evidencias

| Competencia | Misión | Evidencia en el informe |
|---|:---:|---|
| Maqueta pantallas con Core Components y Flexbox | 1 | Tarjeta en fila con avatar centrado y contenido flexible |
| Construye listas eficientes y entradas controladas | 2 | `keyExtractor` con id y buscador controlado |
| Estructura la navegación con tipos seguros | 3 | `tsc` sin errores, rutas y pestañas registradas |
| Gestiona estado global inmutable con Zustand | 4 | Favoritos sin mutación y componentes suscritos con selector |
| Consume una API con caché e invalidación (TanStack Query) | 5 | Detalle por id en vivo, invalidación al crear, estado de error |
| Valida formularios con React Hook Form y Zod | 6 | Registro del dominio creado en vivo con validación del esquema |
| Persiste estado local entre sesiones | 7 | Favoritos que sobreviven a la recarga |
| Implementa autenticación con renovación de tokens | 8 | Flujo 401 → refresh → reintento visto en la API |
| Integra lo anterior en una app resiliente | 👾 | Jefe vencido: reintentos, tokens de 15 s y errores 500 recuperados |

## Niveles de desempeño

| Nivel | Qué muestra el informe | Lectura formativa |
|---|---|---|
| **Destacado** | 8 misiones + jefe, bitácora con datos del dominio en todas | Listo para la fase avanzada |
| **Adecuado** | Misiones 1-6 y al menos una de 7, 8 o jefe | Reforzar los temas de las misiones pendientes |
| **En desarrollo** | Menos de 6 misiones | Repetir los proyectos de las semanas pendientes antes de la semana 9 |

Las pistas usadas no bajan el nivel: indican dónde conviene reforzar.

## Revisión del instructor (anticopia)

1. `node reto.mjs sello informe-<slug>.md`: el sello debe ser válido.
2. Las **variantes** del informe deben ser las del slug del aprendiz: se calculan con la herramienta
   del instructor, fuera de este repo.
3. La **huella del código** no debe repetirse entre aprendices: dos huellas iguales con dominios
   distintos son imposibles sin copia.
4. La bitácora habla de **su** entidad y **sus** campos, y explica la trampa de **su** variante (el
   síntoma de otra variante delata copia).
5. Al azar, pide una demo en vivo de 2 minutos: una misión explicada en su app.
