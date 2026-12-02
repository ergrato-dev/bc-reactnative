# 🚑 Reto final — Rescate de app

[⬅️ Volver al bootcamp](../../README.md)

> La startup de **tu dominio** presenta su app a inversionistas en **3.5 horas**. El dev anterior
> renunció y dejó trampas por todo el código. QA ya reportó los síntomas. Tu trabajo: llegar a la
> demo con la app funcionando... y resistir al jefe final.

🎬 **Presentación para el arranque:** abre [`presentacion.html`](presentacion.html) en el navegador
(flechas para avanzar, `F` pantalla completa).

Reto **individual** y **formativo** de cierre de trimestre. Repasa las semanas 1 a 8 sobre una app
Expo que se genera a partir de tu dominio: el que te asignó el instructor.

## 🎮 Cómo se juega

- `node reto.mjs iniciar "<tu dominio>"` te pregunta la **entidad** principal de tu dominio y tres
  campos (texto, número y categoría). Con eso crea `partida/`: tu app, tu API y tus datos.
- Tu dominio decide los nombres, el puerto y **qué trampas te tocan**: tu app no es igual a la de nadie.
- `partida/FICHA.md` trae tus credenciales y el **reporte de QA**: el síntoma de cada misión.
- `node reto.mjs verificar` revisa tu código **y lo que tu app le pidió a la API**. Si la misión
  está resuelta, ganas XP e insignia; si no, te dice qué falta.
- ¿Atascado? `node reto.mjs pista <N>` muestra la siguiente pista (cuestan 10, 20 y 40 XP). Úsalas
  sin miedo: el objetivo es avanzar.
- Cada misión exige unas líneas tuyas en `partida/bitacora.md` con datos de tu dominio.
- Tu marcador vive **dentro de la app**: pestaña 🎮 *Panel del jugador*... si la encuentras.

## ✅ Requisitos

- Node.js y pnpm, los mismos de todo el bootcamp.
- Haber instalado el proyecto de la semana 8: la app del reto usa **exactamente** sus versiones, así
  que `pnpm` las toma de su caché y la instalación tarda segundos.
- Un navegador. La app corre con Expo para web: no necesitas celular ni emulador.

## 🚀 Empezar

Abre **tres terminales** en `bootcamp/reto-final/`:

```bash
# Terminal 1 — crea tu partida y deja la API corriendo
node reto.mjs iniciar "Mi dominio"
node reto.mjs api

# Terminal 2 — tu app en el navegador (http://localhost:8081)
cd partida && pnpm web

# Terminal 3 — el juego
cat partida/FICHA.md          # credenciales y síntomas
node reto.mjs verificar       # punto de partida: 0 XP
```

Entra a la app con el usuario y la contraseña de tu ficha. La terminal de la API muestra cada
petición que hace tu app: es tu mejor herramienta de diagnóstico.

## 🗺️ Misiones

| # | Misión | Semana | XP |
|:---:|---|:---:|:---:|
| 1 | [🧱 Tarjeta en forma](misiones/01-tarjeta-en-forma.md) | 1 | 100 |
| 2 | [📜 Lista y buscador](misiones/02-lista-y-buscador.md) | 2 | 100 |
| 3 | [🧭 Rutas perdidas](misiones/03-rutas-perdidas.md) | 3 | 100 |
| 4 | [🐻 Estrella rebelde](misiones/04-estrella-rebelde.md) | 4 | 100 |
| 5 | [📡 Datos frescos](misiones/05-datos-frescos.md) | 5 | 100 |
| 6 | [📝 Formulario blindado](misiones/06-formulario-blindado.md) | 6 | 100 |
| 7 | [💾 Memoria de favoritos](misiones/07-memoria-de-favoritos.md) | 7 | 100 |
| 8 | [🔐 Sesión inmortal](misiones/08-sesion-inmortal.md) | 8 | 100 |
| 👾 | [La API hostil](misiones/09-jefe-final.md) | 1-8 | 200 |

Puedes resolverlas en cualquier orden, pero conviene seguir el número: la 3 te devuelve el detalle
que necesita la 5, y el jefe exige la 5 y la 8.

## 🏅 Niveles e insignias

| XP | Nivel |
|---:|---|
| 0 | 🐣 Becario de rescate |
| 250 | 🔧 Dev en apuros |
| 500 | 🚀 Dev de confianza |
| 800 | 🦸 Héroe del sprint |
| 1000 | 🏆 Leyenda de la demo |

Cada misión da su insignia. Extras: 🎯 Francotirador (3 misiones sin pistas), ⚡ Relámpago (jefe en
menos de 10 min, +50 XP) y 📓 Cronista (bitácora completa).

## ⏱️ Agenda sugerida (3.5 h)

| Tiempo | Bloque |
|---|---|
| 0:00 - 0:15 | Arranque: `iniciar`, API, app y ficha |
| 0:15 - 0:50 | Misiones 1 y 2 |
| 0:50 - 1:30 | Misiones 3 y 4 |
| 1:30 - 1:40 | ☕ Pausa |
| 1:40 - 2:25 | Misiones 5 y 6 |
| 2:25 - 3:05 | Misiones 7 y 8 |
| 3:05 - 3:20 | 👾 Jefe final |
| 3:20 - 3:30 | `node reto.mjs informe` y entrega |

## 📄 Entrega

```bash
node reto.mjs informe      # genera informe-<slug>.md
```

Entrega ese archivo al instructor tal como sale. Lleva tus tiempos, tu XP, la huella de tu código,
las variantes de tu partida y tu bitácora, y termina con un **sello**: si el informe se edita a
mano, el sello deja de coincidir (`node reto.mjs sello informe-<slug>.md`). La evaluación es
formativa: [rúbrica](rubrica-evaluacion.md).

## 🧹 Al terminar

```bash
node reto.mjs borrar       # borra partida/ (pide confirmación)
```

## Reglas

- Es individual: puedes conversar ideas, pero cada quien trabaja en su app y con su dominio.
- Las trampas, los nombres y los datos dependen de tu dominio: copiar código de otra persona no pasa
  las verificaciones.
- Sin datos reales: datos sintéticos de tu dominio, nunca personales.
- No edites `partida/.reto/` (es el estado del juego) ni `src/config.ts`.

---

## 🔗 Navegación

| ← Anterior | → Siguiente |
|-----------|-------------|
| [← Semana 08 — Autenticación](../week-08-autenticacion/README.md) | [Semana 09 — Animaciones básicas →](../week-09-animaciones_basicas/README.md) |
