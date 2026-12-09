import { useState } from 'react';
import { useCriptos } from '../hooks/useCriptos';
import { useFavoritesStore } from '../store/favoritesStore';
import type { Consulta } from '../schemas/consultaSchema';
import { calcularEstadoVisible } from '../utils/estado';
import { filtrarYOrdenar } from '../utils/filtrar';
import { ConsultaForm } from '../components/ConsultaForm';
import { CriptoList } from '../components/CriptoList';
import { EstadoMensaje } from '../components/EstadoMensaje';

export function ConsultaPage() {
  const { estado, criptos, consultar } = useCriptos();
  const marcadas = useFavoritesStore((s) => s.favoriteIds);
  const alternarMarca = useFavoritesStore((s) => s.toggleFavorite);
  const [criterios, setCriterios] = useState<Consulta | null>(null);

  // Datos derivados: se calculan en cada render, no se guardan en estado
  const visibles = filtrarYOrdenar(criptos, criterios);
  const cantidad = visibles.length;
  const estadoVisible = calcularEstadoVisible(estado, cantidad > 0);

  // Solo se llama cuando el formulario ya pasó la validación
  function handleConsultar(consulta: Consulta) {
    setCriterios(consulta);
    void consultar();
  }

  return (
    <>
      <ConsultaForm disabled={estado === 'carga'} onConsultar={handleConsultar} />

      <EstadoMensaje tipo={estadoVisible} onReintentar={consultar} />

      <section aria-labelledby="titulo-resultados">
        <h2 id="titulo-resultados">Resultados</h2>
        {cantidad > 0 && (
          <p>
            Mostrando {cantidad} de {criptos.length} criptomonedas · Marcadas:{' '}
            {marcadas.length}
          </p>
        )}
        <CriptoList criptos={visibles} marcadas={marcadas} onToggleMarca={alternarMarca} />
      </section>
    </>
  );
}