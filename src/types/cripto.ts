// Forma del JSON que devuelve CoinGecko: { bitcoin: { usd: 12345 } }
export type RespuestaApi = Record<string, { usd: number }>;

// Identificadores admitidos por la aplicación
export const IDS_ADMITIDOS = ['bitcoin', 'ethereum', 'solana'] as const;
export type CriptoId = (typeof IDS_ADMITIDOS)[number];

// Dato que usará la interfaz
export interface Cripto {
  id: CriptoId;
  nombre: string;
  precioUsd: number;
}

export const NOMBRES: Record<CriptoId, string> = {
  bitcoin: 'Bitcoin',
  ethereum: 'Ethereum',
  solana: 'Solana',
};
// Comprueba que un texto (por ejemplo, el de la URL) sea un id admitido
export function esCriptoId(valor: string | undefined): valor is CriptoId {
  return IDS_ADMITIDOS.some((id) => id === valor);
}