import type { Cripto, CriptoId } from '../types/cripto';
import { CriptoCard } from './CriptoCard';

interface CriptoListProps {
  criptos: Cripto[];
  marcadas: string[];
  onToggleMarca: (id: CriptoId) => void;
}

export function CriptoList({ criptos, marcadas, onToggleMarca }: CriptoListProps) {
  return (
    <div id="resultados">
      {criptos.map((cripto) => (
        <CriptoCard
          key={cripto.id}
          cripto={cripto}
          marcada={marcadas.includes(cripto.id)}
          onToggleMarca={onToggleMarca}
        />
      ))}
    </div>
  );
}