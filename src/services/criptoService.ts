import { IDS_ADMITIDOS, NOMBRES } from '../types/cripto';
import type { Cripto, RespuestaApi } from '../types/cripto';

const URL_API =
  `https://api.coingecko.com/api/v3/simple/price?ids=${IDS_ADMITIDOS.join(',')}&vs_currencies=usd`;
export async function obtenerCriptos(): Promise<Cripto[]> {
  const response = await fetch(URL_API);
  if (!response.ok) {
    throw new Error(`El servicio respondió con el código ${response.status}`);
  }

  const datos = (await response.json()) as RespuestaApi;

  // Convierte { bitcoin: { usd: 1 } } en una lista de objetos Cripto
  return IDS_ADMITIDOS.filter((id) => datos[id] !== undefined).map((id) => ({
    id,
    nombre: NOMBRES[id],
    precioUsd: datos[id].usd,
  }));
}