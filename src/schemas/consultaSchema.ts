import { z } from 'zod';

export const OPCIONES_ORDEN = ['nombre', 'precio-asc', 'precio-desc'] as const;
export type Orden = (typeof OPCIONES_ORDEN)[number];

export const consultaSchema = z.object({
  // trim() quita espacios al inicio y al final antes de contar
  busqueda: z.string().trim().min(2, 'Escribe al menos 2 caracteres.'),
  orden: z.enum(OPCIONES_ORDEN, { message: 'Elige una opción de orden válida.' }),
});

// El tipo se deduce del esquema: { busqueda: string; orden: Orden }
export type Consulta = z.infer<typeof consultaSchema>;