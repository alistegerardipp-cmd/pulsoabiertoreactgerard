import type { Cripto } from '../types/cripto';
import type { Consulta } from '../schemas/consultaSchema';

export function filtrarYOrdenar(criptos: Cripto[], criterios: Consulta | null): Cripto[] {
  if (!criterios) return criptos;

  const texto = criterios.busqueda.toLowerCase();
  const filtradas = criptos.filter(
    (c) => c.nombre.toLowerCase().includes(texto) || c.id.includes(texto),
  );

  // [...filtradas] crea una copia: sort() no modifica el arreglo original
  switch (criterios.orden) {
    case 'precio-asc':
      return [...filtradas].sort((a, b) => a.precioUsd - b.precioUsd);
    case 'precio-desc':
      return [...filtradas].sort((a, b) => b.precioUsd - a.precioUsd);
    default:
      return [...filtradas].sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
}