# 🤖 Uso de IA e integridad académica

> **Requisito sine qua non:** toda entrega declara si usó inteligencia artificial y cómo la usó. Una
> entrega sin esa declaración no se evalúa.

La IA está permitida en este bootcamp como apoyo a tu aprendizaje, con las herramientas que autorice tu
institución. Presentar como propio lo que generó una IA es plagio. La
diferencia entre las dos cosas es la declaración.

## 📌 Qué entregas

Un archivo `USO-IA.md` en la raíz de cada entrega. Copia la [plantilla](plantillas/USO-IA.md) y
complétala. **También es obligatorio si no usaste IA**: en ese caso lo dices en una línea.

Por cada uso registras:

| Dato | Ejemplo |
|---|---|
| Herramienta y modelo o versión | El nombre y el modelo que muestra la aplicación |
| Fecha | 2026-03-14 |
| Para qué la usaste | Encontrar por qué fallaba una validación |
| Prompt o resumen, y enlace si puedes compartirlo | "¿Por qué esta función acepta un precio negativo?" |
| Dónde quedó el resultado | `src/validate`, función `validatePrice` |
| Qué cambiaste | Reescribí los mensajes de error |
| Cómo lo verificaste | Probé con -1, 0 y 10 |

## 🔎 Qué debes declarar

| Se declara | No hace falta declararlo |
|---|---|
| Código, texto, imágenes, datos o pruebas generados | Corrector ortográfico |
| Explicaciones o ideas que usaste en la entrega | Autocompletado de nombres del editor |
| Depuración, revisión, traducción o resumen con IA | Buscar en la documentación oficial |
| Bloques completados por un asistente dentro del editor | |

Si tu proyecto usa un modelo de IA como parte del producto, eso se explica en su README. En
`USO-IA.md` declaras la IA que te ayudó a construirlo.

Si dudas, decláralo.

## ✍️ Cómo se cita

### En el código

Un comentario junto al fragmento, con la sintaxis de tu lenguaje:

```text
Generado con IA y adaptado. Ver USO-IA.md, uso 1.
```

### En textos e informes (APA 7)

Como autora figura la empresa que desarrolla la herramienta, no la herramienta:

> Empresa. (año, día de mes). *Título de la conversación* [Generative AI chat]. Herramienta o modelo. URL

| Herramienta | Referencia | Cita parentética | Cita narrativa |
|---|---|---|---|
| ChatGPT | OpenAI. (2026, 3 de noviembre). *Conceptos básicos de estadística* [Generative AI chat]. ChatGPT. `https://chatgpt.com/share/...` | (OpenAI, 2026) | OpenAI (2026) |
| Claude | Anthropic. (2026, 12 de noviembre). *Resumen de teorías del aprendizaje* [Generative AI chat]. Claude. `https://claude.ai/share/...` | (Anthropic, 2026) | Anthropic (2026) |
| Gemini | Google. (2026, 20 de noviembre). *Ideas para una revisión de literatura* [Generative AI chat]. Gemini. `https://gemini.google.com/share/...` | (Google, 2026) | Google (2026) |

Son ejemplos de formato, no una lista de herramientas autorizadas. Usa los datos reales de tu conversación.

- **Cuándo se cita**: cuando copias, parafraseas o incorporas contenido de la IA. Si solo la usaste para
  ideas, esquemas o corrección, basta con declararlo en `USO-IA.md`.
- **Fecha**: la de la conversación.
- **Modelo**: escribe el específico si la herramienta lo muestra, no solo la marca. Las respuestas cambian
  entre versiones.
- **Enlace**: créalo con la opción "Compartir". Antes revisa que la conversación no tenga datos
  personales. Si no puedes compartirla, incluye el texto relevante en un apéndice.
- **Varias conversaciones de la misma empresa y año**: distínguelas con letras, como (OpenAI, 2026a) y
  (OpenAI, 2026b).

Lo que copies literalmente va entre comillas o como cita en bloque.

Consulta las reglas completas en el [blog de APA Style](https://apastyle.apa.org/blog/cite-generative-ai-references).

### En los commits

Puedes añadir una línea `Co-Authored-By` o `Assisted-by`. Es un complemento: no reemplaza a
`USO-IA.md`.

## ✅ Buenas prácticas

- **Valida toda salida.** Ejecuta el código, prueba los casos límite y contrasta los datos. La IA se
  equivoca con seguridad.
- **Entrega solo lo que entiendes.** Debes poder explicarlo y modificarlo en una sustentación.
- **Comprueba las fuentes.** Una IA puede inventar referencias. Abre cada una antes de citarla, y cita
  la fuente original, no a la IA que te la mencionó.
- **Respeta las licencias.** Que una IA te entregue un fragmento no lo libera de su licencia.
- **Protege la información.** No escribas en una IA contraseñas, claves, datos personales ni
  información reservada de tu institución o de una empresa. Revisa también los prompts que publicas.
- **No difundas información falsa o sin verificar**, ni uses la IA para vigilar, perfilar o suplantar a
  otras personas.
- **Intenta primero.** Úsala para entender y revisar, no para saltarte la práctica.

**La responsabilidad es tuya.** Una IA no es autora ni responde por los errores de la entrega.

## ⚖️ Cómo afecta la evaluación

| Situación | Consecuencia |
|---|---|
| IA declarada | No baja la nota. Se evalúa lo que entregas y lo que puedes explicar |
| Falta `USO-IA.md` o está incompleto | La entrega se devuelve sin nota. Puedes corregirla una vez |
| Uso ocultado, declaración falsa o reincidencia | Se trata como plagio, según el reglamento de tu institución |
| El enunciado restringe la IA | Manda el enunciado |

Un detector de IA no es prueba suficiente. Ante una duda, el instructor te pide sustentar tu trabajo. La
evaluación siempre la decide una persona: puedes pedir que se revise.

Si por error compartiste con una IA un dato personal, una clave o información reservada, avisa a tu
instructor de inmediato y cambia la clave.

## 🏛️ Si eres aprendiz del SENA

El Reglamento del Aprendiz (Acuerdo 009 de 2024) ya cubre estos casos:

- **Artículo 8, numeral 12**: respetar los derechos de autor en los trabajos que entregas.
- **Artículo 8, numeral 13**: no presentar como propios escritos, ideas o resultados que no son de tu
  autoría.
- **Artículo 9, numeral 4**: prohíbe el plagio en las actividades evaluativas.

Las faltas siguen el procedimiento de ese reglamento.

También te obliga la **Política de Gestión de Inteligencia Artificial** del SENA (GTI-POL-001 V01, vigente
desde junio de 2026). Sus lineamientos para aprendices, en resumen:

- Usar la IA como apoyo, sin depender por completo de sus resultados.
- Validar la información generada antes de usarla en una actividad.
- No presentar como propio un contenido generado por IA sin la debida referencia.
- No ingresar datos personales ni información sensible o institucional en herramientas no autorizadas.
- **Usar únicamente herramientas de IA permitidas o recomendadas por el SENA.** Si no sabes cuáles son,
  pregunta a tu instructor antes de empezar.
- Evitar el plagio, el fraude académico y la desinformación.
- Respetar los derechos de autor y la propiedad industrial.
- Cumplir las reglas de tu instructor y de tu programa de formación.

Marco nacional: Ley 1581 de 2012 (datos personales), Circular Externa 002 de 2024 de la Superintendencia
de Industria y Comercio (datos personales en sistemas de IA), Ley 23 de 1982 (derechos de autor) y CONPES
4144 de 2025 (política nacional de IA).

Si estudias en otra institución, rigen su reglamento y sus lineamientos sobre IA. Si son más estrictos
que esta política, prevalecen.

## 📚 Declaración de autoría de este material

La norma también vale para quien escribe el bootcamp. Este material se elaboró con asistencia de IA generativa. El historial de commits registra la participación de Claude (Anthropic). El autor del bootcamp responde por su contenido.

---

| ← Anterior | Siguiente → |
|:---|---:|
| [Inicio](../README.md) | [Plantilla USO-IA.md](plantillas/USO-IA.md) |
