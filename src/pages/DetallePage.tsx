import { Link, useParams } from 'react-router-dom';
import { EstadoMensaje } from '../components/EstadoMensaje';
import { useCriptos } from '../hooks/useCriptos';
import { esCriptoId, NOMBRES } from '../types/cripto';
import { calcularEstadoVisible } from '../utils/estado';
import { formatoUsd } from '../utils/formato';
import { useFavoritesStore } from '../store/favoritesStore'

export function DetallePage() {
  const { id } = useParams<{ id: string }>();
  const idValido = esCriptoId(id);
  const { estado, criptos, consultar } = useCriptos(idValido);
  const isFavorite = useFavoritesStore((s) => s.favoriteIds.includes(id ?? ''))
  const toggle = useFavoritesStore((s) => s.toggleFavorite)

  if (!esCriptoId(id)) {
    return (
      <section aria-labelledby="titulo-detalle">
        <h2 id="titulo-detalle">Criptomoneda no encontrada</h2>
        <p>
          «{id}» no es una criptomoneda admitida. Las disponibles son Bitcoin, Ethereum y
          Solana.
        </p>
        <Link to="/">← Volver a la consulta</Link>
      </section>
    );
  }

  const cripto = criptos.find((c) => c.id === id);
  const estadoVisible = calcularEstadoVisible(estado, cripto !== undefined);

  return (
    <section aria-labelledby="titulo-detalle">
      <p>
        <Link to="/">← Volver a la consulta</Link>
      </p>
      <h2 id="titulo-detalle">Detalle de {NOMBRES[id]}</h2>

      {estadoVisible !== 'resultado' && (
        <EstadoMensaje tipo={estadoVisible} onReintentar={consultar} />
      )}

      {cripto && (
  <>
    <dl>
      <dt>Identificador</dt>
      <dd>{cripto.id}</dd>
      <dt>Precio actual</dt>
      <dd>{formatoUsd.format(cripto.precioUsd)} USD</dd>
      <dt>Moneda de referencia</dt>
      <dd>Dólar estadounidense (USD)</dd>
    </dl>

    <button
      type="button"
      onClick={() => toggle(cripto.id)}
      aria-pressed={isFavorite}
    >
      {isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    </button>
  </>
)}
    </section>
  );
}