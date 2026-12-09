import type { TipoEstado } from '../types/estado';

// Si la consulta salió bien pero no hay nada que mostrar, el estado es "vacío"
export function calcularEstadoVisible(
  estado: TipoEstado,
  hayResultados: boolean,
): TipoEstado {
  return estado === 'resultado' && !hayResultados ? 'vacio' : estado;
}