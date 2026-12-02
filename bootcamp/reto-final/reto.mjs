#!/usr/bin/env node
// reto.mjs — CLI del reto final "Rescate de app" (bc-reactnative).
// Solo usa la biblioteca estándar de Node: no instala nada.
//
//   node reto.mjs iniciar "<tu dominio>"   crea partida/ con tu app rota
//   node reto.mjs api                      levanta la API de tu dominio (déjala corriendo)
//   node reto.mjs verificar                revisa tus misiones y da XP
//   node reto.mjs pista <N>                siguiente pista de la misión N (cuesta XP)
//   node reto.mjs expirar                  caduca los tokens emitidos (para probar la misión 8)
//   node reto.mjs jefe                     despierta al jefe final
//   node reto.mjs estado                   muestra el marcador
//   node reto.mjs informe                  genera informe-<slug>.md para entregar
//   node reto.mjs sello <archivo>          comprueba el sello de un informe
//   node reto.mjs borrar                   elimina partida/ (pide confirmación)

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const P = path.join(RAIZ, 'partida');
const E = path.join(P, '.reto');
const F = {
  estado: path.join(E, 'estado.json'),
  log: path.join(E, 'api.log'),
  datos: path.join(E, 'datos.json'),
  refresh: path.join(E, 'refresh.json'),
};
const BT = '\x60';

// ─── Misiones ──────────────────────────────────────────────────────────────
const MISIONES = [
  { n: 1, semana: 1, titulo: 'Tarjeta en forma', archivo: '01-tarjeta-en-forma.md', emoji: '🧱', insignia: 'Maestro Flexbox' },
  { n: 2, semana: 2, titulo: 'Lista y buscador', archivo: '02-lista-y-buscador.md', emoji: '📜', insignia: 'Domador de listas' },
  { n: 3, semana: 3, titulo: 'Rutas perdidas', archivo: '03-rutas-perdidas.md', emoji: '🧭', insignia: 'Navegante' },
  { n: 4, semana: 4, titulo: 'Estrella rebelde', archivo: '04-estrella-rebelde.md', emoji: '🐻', insignia: 'Oso de Zustand' },
  { n: 5, semana: 5, titulo: 'Datos frescos', archivo: '05-datos-frescos.md', emoji: '📡', insignia: 'Señal clara' },
  { n: 6, semana: 6, titulo: 'Formulario blindado', archivo: '06-formulario-blindado.md', emoji: '📝', insignia: 'Validador' },
  { n: 7, semana: 7, titulo: 'Memoria de favoritos', archivo: '07-memoria-de-favoritos.md', emoji: '💾', insignia: 'Memoria de elefante' },
  { n: 8, semana: 8, titulo: 'Sesión inmortal', archivo: '08-sesion-inmortal.md', emoji: '🔐', insignia: 'Guardián de tokens' },
  { n: 9, semana: '1-8', titulo: 'Jefe final: la API hostil', archivo: '09-jefe-final.md', emoji: '👾', insignia: 'Cazajefes' },
];

// Una variante de trampa por misión, elegida con la semilla de tu dominio.
// En los textos, «x» se muestra como código; <Tipo>, <Coleccion> y <numero> son los nombres de tu entidad.
const VARIANTES = {
  1: [
    { sintoma: 'Las tarjetas se ven apiladas: avatar arriba, datos en medio y estrella abajo. Deberían ir en una sola fila.',
      pista: 'En «src/components/Tarjeta<Tipo>.tsx», el estilo «fila» usa «flexDirection: \'column\'». Una fila horizontal es «\'row\'».' },
    { sintoma: 'Las tarjetas salen aplastadas: el nombre desaparece, la categoría cae letra por letra y la estrella se monta sobre el avatar.',
      pista: 'En «styles.contenido» de «Tarjeta<Tipo>.tsx» hay «flex: 0». Para que el contenido ocupe el espacio libre y empuje la estrella al borde, usa «flex: 1».' },
    { sintoma: 'La inicial del avatar sale en una esquina del círculo en vez de centrada.',
      pista: 'En «styles.avatar» de «Tarjeta<Tipo>.tsx», «alignItems» y «justifyContent» no están en «\'center\'». Centrar en los dos ejes pide los dos en «\'center\'».' },
  ],
  2: [
    { sintoma: 'La consola del navegador avisa «Encountered two children with the same key»: hay dos registros con el mismo nombre.',
      pista: 'En «ListaScreen.tsx», «keyExtractor» usa «item.nombre», que se repite. Usa el identificador único: «(item) => String(item.id)».' },
    { sintoma: 'El buscador no deja escribir: tecleas y el texto no aparece.',
      pista: 'El «TextInput» del buscador tiene «value={busqueda}», pero nadie actualiza «busqueda». Falta «onChangeText={setBusqueda}».' },
  ],
  3: [
    { sintoma: '«pnpm type-check» marca error en «DetalleScreen.tsx»: «route.params» no tiene «id».',
      pista: 'En «src/navigation/types.ts», la ruta «Detalle» está declarada como «undefined». Declárala con su parámetro: «Detalle: { id: number }».' },
    { sintoma: 'Al tocar una tarjeta no pasa nada y la consola dice que ningún navegador maneja la acción NAVIGATE.',
      pista: 'En «ListaScreen.tsx», «abrir» navega a «\'Detalles\'», pero la ruta registrada se llama «\'Detalle\'». «pnpm type-check» también lo marca.' },
    { sintoma: 'No aparece la pestaña 🎮 Panel del jugador: ¡tu marcador está escondido!',
      pista: 'En «src/navigation/AppTabs.tsx», «PanelScreen» está importado pero no hay «<Tab.Screen name="Panel" ... />». Regístralo igual que las otras pestañas.' },
  ],
  4: [
    { sintoma: 'La estrella no cambia al tocarla, pero si recargas la página sí aparece marcada.',
      pista: 'En «favoritosStore.ts», «toggle» hace «state.ids.push(id)»: muta el arreglo y Zustand no ve el cambio. Devuelve un arreglo nuevo: «{ ids: [...state.ids, id] }».' },
    { sintoma: 'La estrella de la tarjeta no cambia al tocarla, aunque la pestaña Favoritos sí se actualiza.',
      pista: 'En «Tarjeta<Tipo>.tsx», «useFavoritos.getState()» lee el estado una vez y no se suscribe. Usa el hook con selector: «const ids = useFavoritos((s) => s.ids);».' },
    { sintoma: 'Al quitar un favorito desaparecen todos los demás y queda solo ese.',
      pista: 'En «favoritosStore.ts», para quitar se usa «filter((x) => x === id)», que se queda solo con ese. La condición correcta es «x !== id».' },
  ],
  5: [
    { sintoma: 'Abres un registro, vuelves y abres otro: el detalle sigue mostrando el primero.',
      pista: 'En «use<Coleccion>.ts», «useDetalle» usa la misma «queryKey» para todos los ids y la caché devuelve el primero. Usa «queryKey: claves.detalle(id)».' },
    { sintoma: 'Creas un registro y no aparece en la lista hasta que recargas la página.',
      pista: 'En «use<Coleccion>.ts», «useCrear» tiene un «onSuccess» vacío. Invalida la lista: «onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos })».' },
    { sintoma: 'Si la API falla, la lista se queda vacía sin explicar nada (pruébalo deteniendo la API).',
      pista: '«ListaScreen.tsx» ignora «isError». Antes del «return» principal, si «isError» es verdadero muestra un mensaje y un botón que llame a «refetch()».' },
  ],
  6: [
    { sintoma: 'El formulario deja enviar campos vacíos y luego la API rechaza el registro.',
      pista: 'En «CrearScreen.tsx», «useForm» no tiene «resolver». Conecta el esquema: «resolver: zodResolver(esquema<Tipo>)».' },
    { sintoma: 'El campo <numero> siempre dice «Debe ser un número», aunque escribas 7.',
      pista: 'Un «TextInput» siempre entrega texto y «z.number()» rechaza «"7"». En «esquema<Tipo>.ts» usa «z.coerce.number(...)» para convertirlo.' },
    { sintoma: 'El botón Guardar envía sin validar y la API rechaza los datos.',
      pista: 'El botón llama a «onSubmit(getValues())» directamente y se salta la validación. Usa «onPress={handleSubmit(onSubmit)}».' },
  ],
  7: [
    { sintoma: 'Marcas favoritos, recargas la página (F5) y desaparecen todos.',
      pista: 'En «favoritosStore.ts», «partialize» guarda «limpiar» (una función, que no se serializa) en vez de los datos. Guarda los ids: «partialize: (state) => ({ ids: state.ids })».' },
    { sintoma: 'Marcas favoritos, recargas la página (F5) y desaparecen todos.',
      pista: 'En «favoritosStore.ts», el «name» del persist cambia en cada carga por el «Date.now()», así que nunca encuentra lo guardado. Usa un nombre fijo.' },
    { sintoma: 'Marcas favoritos, recargas la página (F5) y desaparecen todos.',
      pista: 'En «App.tsx» hay un «useEffect» que llama a «limpiar()» al arrancar y borra lo que se acaba de rehidratar. Quítalo.' },
  ],
  8: [
    { sintoma: 'La API recibe «Authorization» sin «Bearer»: todo da 401 y la app tiene que refrescar el token en cada petición.',
      pista: 'En «api.ts», el interceptor de request pone el token solo. El formato es «Authorization: Bearer <token>».' },
    { sintoma: 'Tras «node reto.mjs expirar», las peticiones fallan y al rato la app te devuelve al login.',
      pista: 'En «api.ts», después de «refrescar()» no se guardan los tokens nuevos y el reintento sale con el viejo. Falta «await saveTokens(nuevos);».' },
    { sintoma: 'Tras «node reto.mjs expirar», la primera pantalla que cargas falla aunque el refresh responde 200.',
      pista: 'En «api.ts», el reintento usa «axios(original)» con el header viejo y sin interceptores. Pon el token nuevo en el header y reintenta con la instancia: «return api(original)».' },
  ],
};
// «x» → código markdown (en la ficha) o tal cual (en la terminal)
const md = (s) => s.replace(/«([^»]*)»/g, BT + '$1' + BT);

const COSTO_PISTA = [10, 20, 40];
const NIVELES = [
  [0, '🐣 Becario de rescate'],
  [250, '🔧 Dev en apuros'],
  [500, '🚀 Dev de confianza'],
  [800, '🦸 Héroe del sprint'],
  [1000, '🏆 Leyenda de la demo'],
];
const ADJETIVOS = ['Veloz', 'Estelar', 'Brillante', 'Audaz', 'Feliz', 'Valiente', 'Elegante', 'Gigante', 'Fugaz', 'Tenaz',
  'Sutil', 'Leal', 'Ágil', 'Noble', 'Alegre', 'Feroz', 'Firme', 'Libre', 'Genial', 'Turbo'];
const TTL_NORMAL = 10 * 60 * 1000;
const TTL_JEFE = 15 * 1000;
const GRACIA_REFRESH = 10 * 1000;

// ─── Utilidades ────────────────────────────────────────────────────────────
function die(msg) {
  console.error('✋ ' + msg);
  process.exit(1);
}
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const existe = (f) => fs.existsSync(f);
const leer = (f) => (existe(f) ? fs.readFileSync(f, 'utf8') : '');

function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
const ident = (s) => slugify(s).replace(/-/g, '');
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function plural(s) {
  if (/[aeiou]$/.test(s)) return s + 's';
  if (s.endsWith('z')) return s.slice(0, -1) + 'ces';
  return s + 'es';
}

function cargar() {
  if (!existe(F.estado)) die('No hay partida. Empieza con: node reto.mjs iniciar "<tu dominio>"');
  return JSON.parse(fs.readFileSync(F.estado, 'utf8'));
}
function guardar(est) {
  fs.writeFileSync(F.estado, JSON.stringify(est, null, 2));
}
function personalizar(texto, est) {
  const e = est.entidad;
  return texto.split('<Tipo>').join(e.Tipo).split('<Coleccion>').join(e.Coleccion).split('<numero>').join(e.numero);
}
const variante = (est, n) => VARIANTES[n][est.variantes[n]];

// ─── Plantilla ─────────────────────────────────────────────────────────────
// Bloques "//@@mN:vX" / "//@@mN:otras" / "//@@mN:fin": solo queda el de tu variante.
function aplicarVariantes(texto, variantes) {
  const out = [];
  let grupo = null;
  for (const linea of texto.split('\n')) {
    const m = linea.match(/^\/\/@@m(\d):(.+)$/);
    if (!m) {
      if (!grupo || grupo.mostrar) out.push(linea);
      continue;
    }
    const marca = m[2].trim();
    if (marca === 'fin') {
      grupo = null;
      continue;
    }
    grupo ??= { usado: false, mostrar: false };
    const toca = marca === 'otras' ? !grupo.usado : marca.split(/\s+/).includes('v' + variantes[m[1]]);
    grupo.mostrar = toca;
    if (toca) grupo.usado = true;
  }
  return out.join('\n');
}
function reemplazar(texto, tokens) {
  let t = texto;
  for (const [k, v] of Object.entries(tokens)) t = t.split(k).join(v);
  return t;
}
function copiarPlantilla(origen, destino, tokens, variantes) {
  for (const entrada of fs.readdirSync(origen, { withFileTypes: true })) {
    const de = path.join(origen, entrada.name);
    const a = path.join(destino, reemplazar(entrada.name, tokens));
    if (entrada.isDirectory()) {
      fs.mkdirSync(a, { recursive: true });
      copiarPlantilla(de, a, tokens, variantes);
    } else {
      fs.writeFileSync(a, aplicarVariantes(reemplazar(fs.readFileSync(de, 'utf8'), tokens), variantes));
    }
  }
}

// ─── iniciar ───────────────────────────────────────────────────────────────
function opcion(args, nombre) {
  const i = args.indexOf('--' + nombre);
  return i >= 0 ? args[i + 1] : undefined;
}
async function preguntar(rl, texto, validar) {
  for (;;) {
    const r = (await rl.question(texto)).trim();
    const error = validar(r);
    if (!error) return r;
    console.log('   ' + error);
  }
}
function validarCampo(r) {
  const id = ident(r ?? '');
  if (!/^[a-z][a-z0-9]{1,24}$/.test(id)) return 'Una sola palabra, solo letras (ej. "raza").';
  if (['id', 'nombre'].includes(id)) return '"id" y "nombre" ya existen: elige otro.';
  return null;
}
const validarOpciones = (x) =>
  x.split(',').map((s) => s.trim()).filter(Boolean).length === 3 ? null : 'Escribe exactamente 3, separadas por coma.';

async function iniciar(args) {
  const libres = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && args[i - 1] !== '--sin-instalar'));
  const dominio = libres.join(' ').trim();
  if (!dominio) die('Uso: node reto.mjs iniciar "<tu dominio>"');
  if (existe(P)) die('Ya hay una partida en ' + P + '. Si quieres empezar de cero: node reto.mjs borrar');
  const slug = slugify(dominio);
  if (!slug) die('El dominio debe tener letras.');

  console.log('\n🚑 Rescate de app — ' + dominio + '\n');
  console.log('Tu app gira alrededor de UNA entidad de tu dominio con 4 campos: nombre + 3 tuyos.');
  console.log('Ejemplo (Veterinaria): entidad "mascota", texto "raza", número "edad", categoría "especie" (perro, gato, ave).\n');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const r = {};
  r.entidad = opcion(args, 'entidad') ?? (await preguntar(rl, '1. Entidad principal, en singular: ', validarCampo));
  r.texto = opcion(args, 'texto') ?? (await preguntar(rl, '2. Un campo de texto (ej. "raza"): ', validarCampo));
  r.numero = opcion(args, 'numero') ?? (await preguntar(rl, '3. Un campo numérico (ej. "edad"): ', validarCampo));
  r.categoria = opcion(args, 'categoria') ?? (await preguntar(rl, '4. Un campo de categoría (ej. "especie"): ', validarCampo));
  r.opciones = opcion(args, 'opciones') ?? (await preguntar(rl, '5. Tres opciones de esa categoría, separadas por coma: ', validarOpciones));
  rl.close();

  for (const k of ['entidad', 'texto', 'numero', 'categoria']) {
    const err = validarCampo(r[k]);
    if (err) die(k + ': ' + err);
  }
  const tipo = ident(r.entidad);
  const campos = { texto: ident(r.texto), numero: ident(r.numero), categoria: ident(r.categoria) };
  if (new Set([tipo, ...Object.values(campos)]).size < 4) die('La entidad y los 3 campos deben tener nombres distintos.');
  const opciones = r.opciones.split(',').map((s) => s.trim().toLowerCase().replace(/'/g, '')).filter(Boolean);
  if (opciones.length !== 3 || new Set(opciones).size !== 3) die('Necesito 3 opciones distintas de categoría.');

  const semilla = Buffer.from(sha('bc-reactnative:' + slug), 'hex');
  const variantes = {};
  for (const n of Object.keys(VARIANTES)) variantes[n] = semilla[n] % VARIANTES[n].length;
  const puerto = 4100 + (semilla.readUInt16BE(10) % 800);
  const coleccion = plural(tipo);
  const entidad = { tipo, Tipo: capital(tipo), coleccion, Coleccion: capital(coleccion), ...campos, opciones };
  const est = {
    version: 1,
    dominio,
    slug,
    entidad,
    variantes,
    puerto,
    usuario: 'capitan',
    clave: 'rescate-' + crypto.randomBytes(2).toString('hex'),
    secreto: crypto.randomBytes(24).toString('hex'),
    inicio: Date.now(),
    misiones: {},
    pistas: {},
    jefe: null,
    expiraAntesDe: 0,
  };
  const tokens = {
    __DOMINIO__: dominio.replace(/'/g, ''),
    __SLUG__: slug,
    __Tipo__: entidad.Tipo,
    __coleccion__: coleccion,
    __Coleccion__: entidad.Coleccion,
    __texto__: campos.texto,
    __Texto__: capital(campos.texto),
    __numero__: campos.numero,
    __Numero__: capital(campos.numero),
    __categoria__: campos.categoria,
    __Categoria__: capital(campos.categoria),
    __CATEGORIAS__: '[' + opciones.map((o) => "'" + o + "'").join(', ') + ']',
    __API_URL__: 'http://localhost:' + puerto,
  };

  fs.mkdirSync(E, { recursive: true });
  copiarPlantilla(path.join(RAIZ, 'plantilla'), P, tokens, variantes);
  guardar(est);
  fs.writeFileSync(F.datos, JSON.stringify(generarDatos(est, semilla), null, 2));
  fs.writeFileSync(F.log, '');
  fs.writeFileSync(path.join(P, 'FICHA.md'), ficha(est));

  if (!args.includes('--sin-instalar')) {
    console.log('\n📦 Instalando dependencias (las mismas versiones exactas de la semana 8: casi todo sale de la caché de pnpm)...\n');
    const r2 = spawnSync('pnpm', ['install', '--prefer-offline'], { cwd: P, stdio: 'inherit', shell: process.platform === 'win32' });
    if (r2.status !== 0) console.log('\n⚠️  La instalación falló. Revisa tu conexión y repite dentro de partida/: pnpm install');
  }

  console.log('\n✅ Partida creada. Lee partida/FICHA.md y abre tres terminales:\n');
  console.log('   1) node reto.mjs api            ← API de tu dominio (déjala corriendo)');
  console.log('   2) cd partida && pnpm web       ← tu app en el navegador');
  console.log('   3) node reto.mjs verificar      ← cuando creas que resolviste algo\n');
}

function generarDatos(est, semilla) {
  const e = est.entidad;
  let k = 0;
  const azar = () => crypto.createHash('sha256').update(semilla).update(String(k++)).digest().readUInt32BE(0);
  const adjetivos = ADJETIVOS.map((a) => [azar(), a]).sort((x, y) => x[0] - y[0]).slice(0, 19).map((x) => x[1]);
  const items = adjetivos.map((adj, i) => ({
    id: i + 1,
    nombre: e.Tipo + ' ' + adj,
    [e.texto]: capital(e.texto) + ' ' + String.fromCharCode(65 + (azar() % 6)),
    [e.numero]: 1 + (azar() % 99),
    [e.categoria]: e.opciones[i % 3],
  }));
  // Dos registros con el mismo nombre: pasa en la vida real
  items.push({ ...items[4], id: 20, [e.numero]: 1 + (azar() % 99) });
  return items;
}

function ficha(est) {
  const e = est.entidad;
  const filas = MISIONES.filter((m) => m.n <= 8).map((m) =>
    '| ' + m.n + ' | [' + m.titulo + '](../misiones/' + m.archivo + ') | ' + md(personalizar(variante(est, m.n).sintoma, est)) + ' |');
  return [
    '# 🚑 Ficha de rescate — ' + est.dominio,
    '',
    '> La startup de **' + est.dominio + '** presenta su app a inversionistas en 3.5 horas. El dev',
    '> anterior renunció y dejó trampas por todo el código. QA ya reportó los síntomas. A rescatarla.',
    '',
    '| Dato | Valor |',
    '|---|---|',
    '| Dominio | ' + est.dominio + ' (' + est.slug + ') |',
    '| Entidad | ' + md('«' + e.Tipo + '» · colección «/' + e.coleccion + '»') + ' |',
    '| Campos | ' + md('«nombre», «' + e.texto + '» (texto), «' + e.numero + '» (número), «' + e.categoria + '» (' + e.opciones.join(' / ') + ')') + ' |',
    '| API | http://localhost:' + est.puerto + ' |',
    '| Usuario / contraseña | ' + md('«' + est.usuario + '» / «' + est.clave + '»') + ' |',
    '',
    '## 🐞 Reporte de QA',
    '',
    '| # | Misión | Síntoma |',
    '|:---:|---|---|',
    ...filas,
    '| 👾 | [Jefe final](../misiones/09-jefe-final.md) | ' + md('Aún dormido. Se despierta con «node reto.mjs jefe».') + ' |',
    '',
    '## 🎮 Comandos (desde bootcamp/reto-final/)',
    '',
    BT + BT + BT + 'bash',
    'node reto.mjs api          # API de tu dominio: déjala corriendo en su terminal',
    'node reto.mjs verificar    # XP, insignias y qué falta',
    'node reto.mjs pista 3      # siguiente pista de la misión 3 (-10, -20, -40 XP)',
    'node reto.mjs expirar      # caduca tus tokens (misión 8)',
    'node reto.mjs jefe         # despierta al jefe final',
    'node reto.mjs informe      # entrega',
    BT + BT + BT,
    '',
    md('La app corre con «pnpm web» dentro de «partida/». Revisa tipos con «pnpm type-check».'),
    '',
  ].join('\n');
}

// ─── API de tu dominio ─────────────────────────────────────────────────────
function firmar(est, payload) {
  const cuerpo = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return cuerpo + '.' + crypto.createHmac('sha256', est.secreto).update(cuerpo).digest('base64url');
}
function leerToken(est, token) {
  const [cuerpo, firma] = String(token).split('.');
  if (!cuerpo || !firma) return null;
  const esperada = crypto.createHmac('sha256', est.secreto).update(cuerpo).digest('base64url');
  if (firma.length !== esperada.length || !crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(esperada))) return null;
  try {
    return JSON.parse(Buffer.from(cuerpo, 'base64url').toString());
  } catch {
    return null;
  }
}
const jefeActivo = (est) => Boolean(est.jefe && !est.jefe.fin);

function validarRegistro(est, b) {
  const e = est.entidad;
  if (!b || typeof b !== 'object') return 'cuerpo vacío';
  if (typeof b.nombre !== 'string' || b.nombre.trim().length < 3) return 'nombre: texto de 3 caracteres o más';
  if (typeof b[e.texto] !== 'string' || b[e.texto].trim().length < 2) return e.texto + ': texto obligatorio';
  if (typeof b[e.numero] !== 'number' || !Number.isFinite(b[e.numero]) || b[e.numero] < 0) return e.numero + ': debe ser un número (no un texto) mayor o igual a 0';
  if (!e.opciones.includes(b[e.categoria])) return e.categoria + ': debe ser ' + e.opciones.join(', ');
  return null;
}

function api() {
  let est = cargar();
  const e = est.entidad;
  const datos = JSON.parse(fs.readFileSync(F.datos, 'utf8'));
  // refreshToken -> { jti, rotadoEn }; se guarda en disco para que reiniciar la API no cierre tu sesión
  const refresh = new Map(existe(F.refresh) ? JSON.parse(fs.readFileSync(F.refresh, 'utf8')) : []);
  const guardarRefresh = () => fs.writeFileSync(F.refresh, JSON.stringify([...refresh].slice(-200)));
  const fallo = new Set(); // rutas que fallaron en su petición anterior (modo jefe)
  const registrar = (o) => {
    fs.appendFileSync(F.log, JSON.stringify({ t: Date.now(), ...o }) + '\n');
    const color = o.s >= 500 ? '💥' : o.s >= 400 ? '⛔' : '✅';
    console.log(color + ' ' + o.m + ' ' + o.p + ' → ' + o.s + (o.ev ? ' (' + o.ev + ')' : '') + (o.auth === 'raw' ? ' ⚠️ sin Bearer' : ''));
  };
  const emitir = () => {
    const ahora = Date.now();
    const jti = crypto.randomBytes(4).toString('hex');
    const ttl = jefeActivo(est) ? TTL_JEFE : TTL_NORMAL;
    const accessToken = firmar(est, { sub: 1, jti, iat: ahora, exp: ahora + ttl });
    const refreshToken = crypto.randomBytes(24).toString('hex');
    refresh.set(refreshToken, { jti, rotadoEn: null });
    guardarRefresh();
    return { jti, accessToken, refreshToken };
  };

  const servidor = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    if (req.method === 'OPTIONS') return res.writeHead(204).end();

    const ruta = new URL(req.url, 'http://x').pathname.replace(/\/+$/, '') || '/';
    const enviar = (s, cuerpo, extra = {}) => {
      if (!extra.silencio) registrar({ m: req.method, p: ruta, s, ...extra });
      res.writeHead(s, { 'Content-Type': 'application/json; charset=utf-8' }).end(JSON.stringify(cuerpo));
    };
    try {
      est = JSON.parse(fs.readFileSync(F.estado, 'utf8'));
    } catch {
      /* sigue con el último estado leído */
    }

    if (req.method === 'GET' && ruta === '/reto/estado') return enviar(200, resumen(est), { silencio: true });

    let cuerpo = null;
    if (req.method === 'POST') {
      let raw = '';
      for await (const trozo of req) raw += trozo;
      try {
        cuerpo = raw ? JSON.parse(raw) : null;
      } catch {
        return enviar(400, { error: 'JSON inválido' });
      }
    }
    if (jefeActivo(est)) await new Promise((r) => setTimeout(r, 200 + Math.random() * 1000));

    if (req.method === 'POST' && ruta === '/auth/login') {
      if (cuerpo?.username !== est.usuario || cuerpo?.password !== est.clave) return enviar(401, { error: 'credenciales inválidas' }, { ev: 'login_fail' });
      const t = emitir();
      const usuario = { id: 1, username: est.usuario, nombre: 'Capitán de ' + est.dominio };
      return enviar(200, { accessToken: t.accessToken, refreshToken: t.refreshToken, usuario }, { ev: 'login', jti: t.jti });
    }
    if (req.method === 'POST' && ruta === '/auth/refresh') {
      const previo = refresh.get(cuerpo?.refreshToken);
      if (!previo || (previo.rotadoEn && Date.now() - previo.rotadoEn > GRACIA_REFRESH)) {
        return enviar(401, { error: 'refresh token inválido o ya usado' }, { ev: 'refresh_fail' });
      }
      previo.rotadoEn ??= Date.now();
      const t = emitir();
      return enviar(200, { accessToken: t.accessToken, refreshToken: t.refreshToken }, { ev: 'refresh_ok', jti: t.jti });
    }

    // Rutas protegidas
    const header = req.headers.authorization ?? '';
    const auth = !header ? 'none' : header.startsWith('Bearer ') ? 'bearer' : 'raw';
    const p = auth === 'bearer' ? leerToken(est, header.slice(7)) : null;
    const base = { auth, jti: p?.jti };
    if (auth !== 'bearer') return enviar(401, { error: 'falta Authorization: Bearer <token>' }, base);
    if (!p) return enviar(401, { error: 'token inválido' }, base);
    const exp = jefeActivo(est) ? Math.min(p.exp, p.iat + TTL_JEFE) : p.exp;
    if (exp < Date.now() || p.iat < est.expiraAntesDe) return enviar(401, { error: 'token expirado' }, base);

    const col = '/' + e.coleccion;
    if (req.method === 'GET' && (ruta === col || ruta.startsWith(col + '/'))) {
      if (jefeActivo(est) && !fallo.has(ruta) && Math.random() < 0.3) {
        fallo.add(ruta);
        return enviar(500, { error: '👾 el jefe tumbó el servidor' }, { ...base, falla: true });
      }
      fallo.delete(ruta);
      if (ruta === col) return enviar(200, datos, base);
      const item = datos.find((x) => String(x.id) === ruta.slice(col.length + 1));
      return item ? enviar(200, item, { ...base, id: item.id }) : enviar(404, { error: 'no existe' }, base);
    }
    if (req.method === 'POST' && ruta === col) {
      const error = validarRegistro(est, cuerpo);
      if (error) return enviar(422, { error }, base);
      const nuevo = {
        id: Math.max(0, ...datos.map((x) => x.id)) + 1,
        nombre: cuerpo.nombre.trim(),
        [e.texto]: cuerpo[e.texto].trim(),
        [e.numero]: cuerpo[e.numero],
        [e.categoria]: cuerpo[e.categoria],
      };
      datos.push(nuevo);
      fs.writeFileSync(F.datos, JSON.stringify(datos, null, 2));
      return enviar(201, nuevo, { ...base, id: nuevo.id, ev: 'creado' });
    }
    return enviar(404, { error: 'ruta desconocida' }, base);
  });

  servidor.on('error', (err) =>
    die(err.code === 'EADDRINUSE' ? 'El puerto ' + est.puerto + ' ya está ocupado: ¿ya tienes la API abierta en otra terminal?' : err.message));
  servidor.listen(est.puerto, () => {
    console.log('🛰️  API de ' + est.dominio + ' en http://localhost:' + est.puerto);
    console.log('   GET/POST /' + e.coleccion + ' · GET /' + e.coleccion + '/:id · POST /auth/login · POST /auth/refresh');
    console.log('   Usuario ' + est.usuario + ' / ' + est.clave + ' · Ctrl+C para detener\n');
  });
}

// ─── Verificación ──────────────────────────────────────────────────────────
const sinComentarios = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"])\/\/.*$/gm, '$1');
const codigo = (rel) => sinComentarios(leer(path.join(P, rel)));
function bloque(texto, nombre) {
  const m = texto.match(new RegExp('\\b' + nombre + ':\\s*\\{([^{}]*)\\}'));
  return m ? m[1] : '';
}
function seccion(texto, inicio, fin) {
  const i = texto.indexOf(inicio);
  if (i < 0) return '';
  const j = fin ? texto.indexOf(fin, i + inicio.length) : -1;
  return texto.slice(i, j < 0 ? undefined : j);
}
function leerLog() {
  return leer(F.log).split('\n').filter(Boolean).flatMap((l) => {
    try {
      return [JSON.parse(l)];
    } catch {
      return [];
    }
  });
}
function tsc() {
  const bin = path.join(P, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
  if (!existe(bin)) return ['No encuentro TypeScript: ejecuta pnpm install dentro de partida/'];
  const r = spawnSync(bin, ['--noEmit', '-p', P], { encoding: 'utf8', shell: process.platform === 'win32' });
  return (r.stdout + r.stderr).split('\n').filter((l) => /error TS\d+/.test(l));
}

function bitacoraOk(est, n) {
  const sec = seccion(leer(path.join(P, 'bitacora.md')), '## Misión ' + n, '\n## ');
  const limpio = sec.split('\n').slice(1).filter((l) => !l.trim().startsWith('>')).join(' ');
  const palabras = limpio.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  const e = est.entidad;
  const terminos = [e.tipo, e.coleccion, e.texto, e.numero, e.categoria, ...e.opciones, ...est.slug.split('-')].filter((x) => x.length > 2);
  const minus = limpio.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if (palabras < 15) return 'Bitácora: "## Misión ' + n + '" tiene ' + palabras + ' palabras (mínimo 15).';
  if (!terminos.some((t) => minus.includes(t))) return 'Bitácora: "## Misión ' + n + '" no menciona nada de tu dominio (' + e.coleccion + ', ' + e.texto + '...).';
  return null;
}

function comprobar(est, n, ctx) {
  const e = est.entidad;
  const falta = [];
  const exigir = (cond, msg) => {
    if (!cond) falta.push(msg);
  };
  const tarjeta = codigo('src/components/Tarjeta' + e.Tipo + '.tsx');
  const lista = codigo('src/screens/ListaScreen.tsx');
  const store = codigo('src/stores/favoritosStore.ts');
  const hooks = codigo('src/hooks/use' + e.Coleccion + '.ts');
  const crear = codigo('src/screens/CrearScreen.tsx');
  const apiTs = codigo('src/services/api.ts');
  const app = codigo('App.tsx');
  const log = ctx.log;

  switch (n) {
    case 1: {
      exigir(/flexDirection:\s*['"]row['"]/.test(bloque(tarjeta, 'fila')), 'La tarjeta (styles.fila) debe ser una fila horizontal.');
      exigir(/\bflex(Grow)?:\s*1\b/.test(bloque(tarjeta, 'contenido')), 'El contenido de la tarjeta (styles.contenido) debe ocupar el espacio libre.');
      const av = bloque(tarjeta, 'avatar');
      exigir(/alignItems:\s*['"]center['"]/.test(av) && /justifyContent:\s*['"]center['"]/.test(av), 'La inicial (styles.avatar) debe quedar centrada en los dos ejes.');
      break;
    }
    case 2:
      exigir(/keyExtractor=\{\s*\(?\s*(\w+)[^=]*=>\s*(String\(\s*\1\.id\s*\)|\1\.id\.toString\(\)|\x60\$\{\s*\1\.id\s*\}\x60)/.test(lista), 'keyExtractor debe usar el id único de cada registro.');
      exigir(/onChangeText=\{\s*(setBusqueda|\(?\s*\w+\s*\)?\s*=>\s*setBusqueda\()/.test(lista), 'El buscador debe actualizar busqueda al escribir.');
      break;
    case 3: {
      const errores = ctx.tsc();
      exigir(errores.length === 0, 'pnpm type-check debe quedar sin errores:\n          ' + errores.slice(0, 3).join('\n          '));
      exigir(/navigate\(\s*['"]Detalle['"]/.test(lista), 'La lista debe navegar a la ruta "Detalle".');
      exigir(/name=["']Panel["']/.test(codigo('src/navigation/AppTabs.tsx')), 'La pestaña "Panel" debe estar registrada en AppTabs.');
      break;
    }
    case 4:
      exigir(!/\.(push|splice|pop|shift)\(/.test(store), 'favoritosStore no debe mutar el arreglo (push/splice): devuelve uno nuevo.');
      exigir(/\.filter\(.*!==?/.test(store), 'Quitar un favorito debe conservar los demás (filter con !==).');
      exigir(!/getState\(\)/.test(tarjeta + lista + codigo('src/screens/FavoritosScreen.tsx')), 'Los componentes deben suscribirse con useFavoritos(selector), no con getState().');
      break;
    case 5: {
      exigir(/queryKey:[^\n]*\bid\b/.test(seccion(hooks, 'function useDetalle', 'export function')), 'useDetalle debe tener una queryKey distinta por id.');
      exigir(/invalidateQueries\(/.test(seccion(hooks, 'function useCrear')), 'useCrear debe invalidar la lista al crear.');
      exigir(/\bisError\b/.test(lista), 'ListaScreen debe mostrar un estado de error (isError).');
      const ids = new Set(log.filter((l) => l.m === 'GET' && l.s === 200 && l.id).map((l) => l.id));
      exigir(ids.size >= 2, 'La API debe servir el detalle de al menos 2 registros distintos (ábrelos en la app). Van ' + ids.size + '.');
      break;
    }
    case 6:
      exigir(/zodResolver\(\s*esquema/.test(crear), 'useForm debe validar con zodResolver(esquema' + e.Tipo + ').');
      exigir(/onPress=\{\s*handleSubmit\(/.test(crear), 'El botón Guardar debe pasar por handleSubmit.');
      exigir(log.some((l) => l.m === 'POST' && l.p === '/' + e.coleccion && l.s === 201), 'La API debe recibir un registro válido: crea uno desde la app.');
      break;
    case 7: {
      const part = store.match(/partialize:[^\n]*/);
      exigir(!part || /\bids\b/.test(part[0]), 'partialize debe guardar los ids de favoritos.');
      exigir(/name:\s*['"][^'"]+['"]/.test(store), 'El name del persist debe ser un texto fijo.');
      exigir(/createJSONStorage\(\s*\(\)\s*=>\s*AsyncStorage\s*\)/.test(store), 'El persist debe usar createJSONStorage(() => AsyncStorage).');
      exigir(!/limpiar\(\)/.test(app), 'App.tsx no debe borrar los favoritos al arrancar.');
      break;
    }
    case 8: {
      exigir(/Authorization\s*=\s*\x60Bearer \$\{/.test(apiTs) && !/Authorization\s*=\s*token\b/.test(apiTs), 'El interceptor de request debe enviar "Bearer <token>".');
      exigir(/saveTokens\(/.test(apiTs), 'Tras refrescar hay que guardar los tokens nuevos.');
      exigir(/return\s+api\(\s*original/.test(apiTs) && !/\baxios\(\s*original/.test(apiTs), 'El reintento debe hacerse con la instancia api, no con axios.');
      const ultimas = log.filter((l) => l.auth).slice(-3);
      exigir(ultimas.length > 0 && ultimas.every((l) => l.auth === 'bearer'), 'Tus últimas peticiones deben llegar con "Bearer" (navega un poco en la app).');
      const protegidas = log.filter((l) => l.auth === 'bearer' && l.s < 300);
      const reintento = log.filter((l) => l.ev === 'refresh_ok').some((r) => protegidas.some((l) => l.jti === r.jti && l.t >= r.t));
      exigir(reintento, 'La API debe ver un refresh y luego una petición OK con el token nuevo: node reto.mjs expirar y navega en la app.');
      break;
    }
    case 9: {
      if (!est.jefe) {
        falta.push('El jefe duerme. Despiértalo con: node reto.mjs jefe');
        break;
      }
      exigir(!/retry:\s*(false|0)\b/.test(app), 'El QueryClient de App.tsx no reintenta: el jefe tumba el servidor y nadie vuelve a intentar.');
      const ventana = log.filter((l) => l.t >= est.jefe.inicio);
      const ok = ventana.filter((l) => l.auth === 'bearer' && l.s < 300).length;
      const refs = ventana.filter((l) => l.ev === 'refresh_ok').length;
      const recuperadas = ventana.filter((l) => l.falla).filter((f) => ventana.some((l) => l.p === f.p && l.s === 200 && l.t > f.t && l.t - f.t < 8000)).length;
      exigir(ok >= 15, 'Peticiones OK durante el ataque: ' + ok + '/15. Sigue usando la app.');
      exigir(refs >= 2, 'Tokens renovados durante el ataque: ' + refs + '/2 (ahora duran 15 s).');
      exigir(recuperadas >= 1, 'Errores 500 recuperados con reintento automático: ' + recuperadas + '/1.');
      break;
    }
  }
  const b = bitacoraOk(est, n);
  if (b) falta.push(b);
  return falta;
}

// ─── Puntaje ───────────────────────────────────────────────────────────────
function puntaje(est) {
  let xp = 0;
  for (const m of MISIONES) if (est.misiones[m.n]) xp += m.n === 9 ? 200 : 100;
  for (const k of Object.values(est.pistas)) for (let i = 0; i < k; i++) xp -= COSTO_PISTA[i];
  const minJefe = est.jefe?.fin ? (est.jefe.fin - est.jefe.inicio) / 60000 : null;
  const relampago = minJefe !== null && minJefe < 10;
  if (relampago) xp += 50;
  const insignias = MISIONES.filter((m) => est.misiones[m.n]).map((m) => ({ emoji: m.emoji, nombre: m.insignia }));
  if (MISIONES.filter((m) => m.n <= 8 && est.misiones[m.n] && !est.pistas[m.n]).length >= 3) insignias.push({ emoji: '🎯', nombre: 'Francotirador' });
  if (relampago) insignias.push({ emoji: '⚡', nombre: 'Relámpago' });
  if (existe(P) && MISIONES.every((m) => !bitacoraOk(est, m.n))) insignias.push({ emoji: '📓', nombre: 'Cronista' });
  return { xp: Math.max(0, xp), insignias, minJefe };
}
function nivel(xp) {
  const actual = NIVELES.filter((nv) => xp >= nv[0]).at(-1);
  const sig = NIVELES.find((nv) => xp < nv[0]);
  return { nivel: actual[1], siguiente: sig ? { nivel: sig[1], xp: sig[0] } : null };
}
function resumen(est) {
  const { xp, insignias, minJefe } = puntaje(est);
  return {
    dominio: est.dominio,
    xp,
    maxXp: 1000,
    ...nivel(xp),
    misiones: MISIONES.map((m) => ({ n: m.n, titulo: m.titulo, emoji: m.emoji, ok: Boolean(est.misiones[m.n]), pistas: est.pistas[m.n] ?? 0 })),
    insignias,
    jefe: { activo: jefeActivo(est), superado: Boolean(est.jefe?.fin), minutos: minJefe === null ? null : Math.round(minJefe * 10) / 10 },
  };
}

function barra(valor, max, ancho = 30) {
  const lleno = Math.round(Math.min(1, valor / max) * ancho);
  return '█'.repeat(lleno) + '░'.repeat(ancho - lleno);
}
function marcador(est, faltas = {}) {
  const r = resumen(est);
  console.log('\n🚑 Rescate de ' + est.dominio + '   ' + r.nivel);
  console.log('   ' + barra(r.xp, 1000) + '  ' + r.xp + ' XP' + (r.siguiente ? '  (' + (r.siguiente.xp - r.xp) + ' para ' + r.siguiente.nivel + ')' : ''));
  console.log('');
  for (const m of r.misiones) {
    console.log('   ' + (m.ok ? '✅' : '⬜') + ' ' + (m.n === 9 ? '👾' : m.n + '.') + ' ' + m.titulo + (m.pistas ? '  💡' + m.pistas : ''));
    for (const f of faltas[m.n] ?? []) console.log('        · ' + f);
  }
  console.log('\n   Insignias: ' + (r.insignias.map((i) => i.emoji + ' ' + i.nombre).join('  ') || '—'));
  console.log('   Panel del jugador: pestaña 🎮 de tu app\n');
}

function verificar() {
  const est = cargar();
  let errores = null;
  const ctx = { log: leerLog(), tsc: () => (errores ??= tsc()) };
  const faltas = {};
  const nuevas = [];
  for (const m of MISIONES) {
    if (est.misiones[m.n]) continue;
    const falta = comprobar(est, m.n, ctx);
    if (falta.length === 0) {
      est.misiones[m.n] = Date.now();
      if (m.n === 9) est.jefe.fin = Date.now();
      nuevas.push(m);
    } else if (m.n !== 9 || est.jefe) {
      faltas[m.n] = falta;
    }
  }
  guardar(est);
  if (!ctx.log.length) console.log('\n📭 La API aún no ha recibido peticiones. ¿Está corriendo? node reto.mjs api');
  for (const m of nuevas) console.log('\n🎉 ¡' + (m.n === 9 ? 'JEFE FINAL derrotado' : 'Misión ' + m.n + ' superada') + '! Insignia ' + m.emoji + ' ' + m.insignia);
  marcador(est, faltas);
}

// ─── pista / expirar / jefe ────────────────────────────────────────────────
function pista(nTexto) {
  const est = cargar();
  const n = Number(nTexto);
  const m = MISIONES.find((x) => x.n === n);
  if (!m) die('Uso: node reto.mjs pista <1-9>');
  const texto = leer(path.join(RAIZ, 'misiones', m.archivo));
  const pistas = [1, 2, 3].map((i) => {
    const sec = seccion(texto, '### Pista ' + i, '\n#');
    if (i === 3 && n <= 8) return variante(est, n).pista.replace(/[«»]/g, '');
    return sec.split('\n').slice(1).join('\n').split('\n---')[0].trim();
  });
  const usadas = est.pistas[n] ?? 0;
  if (est.misiones[n]) {
    console.log('\n✅ Esa misión ya está superada: las pistas no cuestan.');
  } else if (usadas < 3) {
    est.pistas[n] = usadas + 1;
    guardar(est);
    console.log('\n💡 Pista ' + (usadas + 1) + ' de la misión ' + n + ' (-' + COSTO_PISTA[usadas] + ' XP)');
  } else {
    console.log('\n💡 Ya tienes las 3 pistas de la misión ' + n + '.');
  }
  const ver = est.misiones[n] ? 3 : (est.pistas[n] ?? 0);
  for (let i = 0; i < ver; i++) console.log('\n' + (i + 1) + ') ' + personalizar(pistas[i], est));
  console.log('');
}

function expirar() {
  const est = cargar();
  est.expiraAntesDe = Date.now();
  guardar(est);
  console.log('\n⏰ Todos los access tokens emitidos hasta ahora caducaron.');
  console.log('   Navega en la app: debería pedir uno nuevo con el refresh token, sin sacarte al login.\n');
}

function jefe() {
  const est = cargar();
  if (est.jefe) {
    const min = ((est.jefe.fin ?? Date.now()) - est.jefe.inicio) / 60000;
    console.log('\n👾 El jefe ' + (est.jefe.fin ? 'cayó en ' : 'lleva atacando ') + min.toFixed(1) + ' min.\n');
    return;
  }
  for (const n of [5, 8]) if (!est.misiones[n]) die('El jefe solo aparece cuando superas las misiones 5 y 8.');
  est.jefe = { inicio: Date.now() };
  guardar(est);
  console.log([
    '',
    '        ▄▀▄     ▄▀▄',
    '       ▄█░░▀▀▀▀▀░░█▄',
    '   ▄▄  █░░░░░░░░░░░█  ▄▄',
    '  █▄▄█ █░░▀░░┬░░▀░░█ █▄▄█      ¡EL JEFE DESPERTÓ!',
    '',
  ].join('\n'));
  console.log('   La API se vuelve hostil: tokens de 15 s, respuestas lentas y errores 500 al azar.');
  console.log('   Usa tu app (lista, detalles, crear) hasta que «node reto.mjs verificar» diga que resististe.');
  console.log('   ⚡ Si lo vences en menos de 10 minutos: +50 XP.\n');
}

// ─── informe / sello ───────────────────────────────────────────────────────
function huellaCodigo() {
  const archivos = [];
  const recorrer = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const f = path.join(dir, ent.name);
      if (ent.isDirectory()) recorrer(f);
      else archivos.push(f);
    }
  };
  recorrer(path.join(P, 'src'));
  archivos.push(path.join(P, 'App.tsx'));
  const h = crypto.createHash('sha256');
  for (const f of archivos) h.update(path.relative(P, f).split(path.sep).join('/') + '\n' + leer(f));
  return h.digest('hex').slice(0, 16);
}
const hora = (t) => new Date(t).toLocaleString('es-CO', { hour12: false });
const sellar = (texto) => sha(texto.replace(/\r\n/g, '\n').trimEnd()).slice(0, 32);

function informe() {
  const est = cargar();
  const r = resumen(est);
  const log = leerLog();
  const e = est.entidad;
  const filas = MISIONES.map((m) => {
    const t = est.misiones[m.n];
    const cuando = t ? '✅ ' + hora(t) + ' (min ' + Math.round((t - est.inicio) / 60000) + ')' : '—';
    return '| ' + (m.n === 9 ? '👾' : m.n) + ' | ' + m.titulo + ' | ' + cuando + ' | ' + (est.pistas[m.n] ?? 0) + ' |';
  });
  const texto = [
    '# Informe de rescate — ' + est.dominio,
    '',
    '| Dato | Valor |',
    '|---|---|',
    '| Slug | ' + est.slug + ' |',
    '| Entidad | ' + e.Tipo + ' (/' + e.coleccion + '): ' + [e.texto, e.numero, e.categoria].join(', ') + ' |',
    '| Inicio | ' + hora(est.inicio) + ' |',
    '| Generado | ' + hora(Date.now()) + ' |',
    '| XP / nivel | ' + r.xp + ' XP · ' + r.nivel + ' |',
    '| Insignias | ' + (r.insignias.map((i) => i.emoji + ' ' + i.nombre).join(', ') || '—') + ' |',
    '| Jefe final | ' + (r.jefe.minutos === null ? 'no superado' : r.jefe.minutos + ' min') + ' |',
    '| Huella del código | ' + huellaCodigo() + ' |',
    '| API | ' + log.length + ' peticiones · ' + log.filter((l) => l.ev === 'creado').length + ' registros creados · ' + log.filter((l) => l.ev === 'refresh_ok').length + ' refresh |',
    '| Variantes | ' + Object.values(est.variantes).join('') + ' |',
    '',
    '## Misiones',
    '',
    '| # | Misión | Superada | Pistas |',
    '|:---:|---|---|:---:|',
    ...filas,
    '',
    '## Bitácora',
    '',
    leer(path.join(P, 'bitacora.md')).replace(/^#\s.*\n/, '').replace(/^## /gm, '### ').trim(),
  ].join('\n');
  const destino = path.join(RAIZ, 'informe-' + est.slug + '.md');
  fs.writeFileSync(destino, texto + '\n\nSello: ' + sellar(texto) + '\n');
  console.log('\n📄 ' + path.relative(process.cwd(), destino) + ' listo. Entrégalo tal como está: si se edita, el sello deja de coincidir.\n');
}

function sello(archivo) {
  if (!archivo || !existe(archivo)) die('Uso: node reto.mjs sello informe-<slug>.md');
  const texto = fs.readFileSync(archivo, 'utf8').replace(/\r\n/g, '\n');
  const i = texto.lastIndexOf('\n\nSello: ');
  if (i >= 0 && texto.slice(i + 9).trim() === sellar(texto.slice(0, i))) console.log('✅ Sello válido.');
  else die('Sello inválido: el informe fue editado.');
}

async function borrar() {
  const est = cargar();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const r = await rl.question('Esto borra partida/ con todo tu trabajo. Escribe "' + est.slug + '" para confirmar: ');
  rl.close();
  if (r.trim() !== est.slug) die('Cancelado.');
  fs.rmSync(P, { recursive: true, force: true });
  console.log('🧹 Partida borrada.');
}

// ─── main ──────────────────────────────────────────────────────────────────
const [cmd, ...args] = process.argv.slice(2);
const comandos = {
  iniciar: () => iniciar(args),
  api,
  verificar,
  pista: () => pista(args[0]),
  expirar,
  jefe,
  estado: () => marcador(cargar()),
  informe,
  sello: () => sello(args[0]),
  borrar,
};
if (!comandos[cmd]) {
  console.log(leer(fileURLToPath(import.meta.url)).split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(cmd ? 1 : 0);
}
await comandos[cmd]();
