import { useState } from 'react';
import type { CriptoId } from '../types/cripto';

export function useMarcadas() {
  const [marcadas, setMarcadas] = useState<CriptoId[]>([]);

  // Forma funcional (depende del valor previo) y sin mutar el arreglo
  function alternarMarca(id: CriptoId) {
    setMarcadas((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return { marcadas, alternarMarca };
}