import { useCallback, useEffect, useRef, useState } from 'react';
import { obtenerCriptos } from '../services/criptoService';
import type { Cripto } from '../types/cripto';
import type { TipoEstado } from '../types/estado';

export function useCriptos(autoCargar = false) {
  const [estado, setEstado] = useState<TipoEstado>('inicial');
  const [criptos, setCriptos] = useState<Cripto[]>([]);
  // Número de la última solicitud: sirve para ignorar respuestas viejas
  const ultimaSolicitud = useRef(0);

  const consultar = useCallback(async () => {
    const numero = ++ultimaSolicitud.current;
    setEstado('carga');
    try {
      const datos = await obtenerCriptos();
      if (numero !== ultimaSolicitud.current) return; // respuesta desactualizada
      setCriptos(datos);
      setEstado(datos.length === 0 ? 'vacio' : 'resultado');
    } catch {
      if (numero !== ultimaSolicitud.current) return;
      setEstado('error');
    }
  }, []);

  useEffect(() => {
    if (autoCargar) void consultar();
    return () => {
      ultimaSolicitud.current++; // al salir de la página, se descarta lo pendiente
    };
  }, [autoCargar, consultar]);

  return { estado, criptos, consultar };
}