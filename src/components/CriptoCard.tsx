import { Link } from 'react-router-dom';
import type { Cripto, CriptoId } from '../types/cripto';
import { formatoUsd } from '../utils/formato';

interface CriptoCardProps {
  cripto: Cripto;
  marcada: boolean;
  onToggleMarca: (id: CriptoId) => void;
}

export function CriptoCard({ cripto, marcada, onToggleMarca }: CriptoCardProps) {
  return (
    <article className="tarjeta" data-marcada={marcada}>
      <h3>
        {cripto.nombre}
        {marcada && ' ★'}
      </h3>
      <p className="precio">{formatoUsd.format(cripto.precioUsd)} USD</p>
      <div className="acciones">
        {/* Enlace: navega. Botón: cambia el estado de la interfaz */}
        <Link to={`/criptomonedas/${cripto.id}`}>Ver detalle de {cripto.nombre}</Link>
        <button type="button" aria-pressed={marcada} onClick={() => onToggleMarca(cripto.id)}>
          {marcada ? '★ Quitar marca' : '☆ Marcar'}
        </button>
      </div>
    </article>
  );
}