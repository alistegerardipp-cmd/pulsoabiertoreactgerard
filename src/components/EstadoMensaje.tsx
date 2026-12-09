import type { TipoEstado } from '../types/estado';

interface EstadoMensajeProps {
  tipo: TipoEstado;
  onReintentar: () => void;
}

const MENSAJES: Record<TipoEstado, string> = {
  inicial: 'Aún no se ha realizado ninguna consulta.',
  carga: '⏳ Cargando precios…',
  resultado: '✅ Precios actualizados correctamente.',
  vacio: 'ℹ️ La consulta fue correcta, pero no hay resultados.',
  error: '⚠️ No se pudo obtener la información. Revisa tu conexión.',
};

export function EstadoMensaje({ tipo, onReintentar }: EstadoMensajeProps) {
  return (
    <div id="estado" data-tipo={tipo} role="status" aria-live="polite">
      {MENSAJES[tipo]}
      {tipo === 'error' && (
        <>
          {' '}
          <button type="button" onClick={onReintentar}>
            Volver a intentar
          </button>
        </>
      )}
    </div>
  );
}