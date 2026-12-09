import { useState } from 'react';
import type { FormEvent } from 'react';
import { consultaSchema, OPCIONES_ORDEN } from '../schemas/consultaSchema';
import type { Consulta, Orden } from '../schemas/consultaSchema';

interface ConsultaFormProps {
  disabled: boolean;
  onConsultar: (consulta: Consulta) => void;
}

interface Errores {
  busqueda?: string;
  orden?: string;
}

const ETIQUETAS_ORDEN: Record<Orden, string> = {
  nombre: 'Nombre (A-Z)',
  'precio-asc': 'Precio: menor a mayor',
  'precio-desc': 'Precio: mayor a menor',
};

export function ConsultaForm({ disabled, onConsultar }: ConsultaFormProps) {
  // Cada control vinculado a su estado (formulario controlado)
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState<string>('nombre');
  const [errores, setErrores] = useState<Errores>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const resultado = consultaSchema.safeParse({ busqueda, orden });

    if (!resultado.success) {
      const nuevos: Errores = {};
      for (const issue of resultado.error.issues) {
        const campo = issue.path[0];
        if ((campo === 'busqueda' || campo === 'orden') && !nuevos[campo]) {
          nuevos[campo] = issue.message;
        }
      }
      setErrores(nuevos);
      return; // no se ejecuta la consulta con datos inválidos
    }

    setErrores({});
    onConsultar(resultado.data);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="campo">
        <label htmlFor="busqueda">Buscar criptomoneda</label>
        <input
          id="busqueda"
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          aria-invalid={errores.busqueda ? true : undefined}
          aria-describedby={errores.busqueda ? 'error-busqueda' : undefined}
        />
        {errores.busqueda && (
          <p id="error-busqueda" className="error">
            ⚠️ {errores.busqueda}
          </p>
        )}
      </div>

      <div className="campo">
        <label htmlFor="orden">Ordenar por</label>
        <select
          id="orden"
          value={orden}
          onChange={(e) => setOrden(e.target.value)}
          aria-invalid={errores.orden ? true : undefined}
          aria-describedby={errores.orden ? 'error-orden' : undefined}
        >
          {OPCIONES_ORDEN.map((opcion) => (
            <option key={opcion} value={opcion}>
              {ETIQUETAS_ORDEN[opcion]}
            </option>
          ))}
        </select>
        {errores.orden && (
          <p id="error-orden" className="error">
            ⚠️ {errores.orden}
          </p>
        )}
      </div>

      <button type="submit" disabled={disabled}>
        Consultar precios
      </button>
    </form>
  );
}