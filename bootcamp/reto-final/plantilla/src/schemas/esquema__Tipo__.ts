import { z } from 'zod';
import { CATEGORIAS } from '../config';

export const esquema__Tipo__ = z.object({
  nombre: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  __texto__: z.string().trim().min(2, 'Obligatorio'),
//@@m6:v1
  __numero__: z.number({ error: 'Debe ser un número' }).min(0, 'No puede ser negativo'),
//@@m6:otras
  __numero__: z.coerce.number({ error: 'Debe ser un número' }).min(0, 'No puede ser negativo'),
//@@m6:fin
  __categoria__: z.enum(CATEGORIAS, { error: 'Elige una opción' }),
});

/** Lo que escribe el formulario */
export type Entrada__Tipo__ = z.input<typeof esquema__Tipo__>;
/** Lo que sale validado */
export type Salida__Tipo__ = z.output<typeof esquema__Tipo__>;
