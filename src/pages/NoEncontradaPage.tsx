import { Link } from 'react-router-dom';

export function NoEncontradaPage() {
  return (
    <section aria-labelledby="titulo-404">
      <h2 id="titulo-404">Página no encontrada</h2>
      <p>La dirección que buscas no existe.</p>
      <Link to="/">Ir a la consulta</Link>
    </section>
  );
}