import { Route, Routes } from 'react-router-dom';
import { ConsultaPage } from './pages/ConsultaPage';
import { DetallePage } from './pages/DetallePage';
import { NoEncontradaPage } from './pages/NoEncontradaPage';

function App() {
  return (
    <>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Consulta el precio actual de criptomonedas en dólares (USD).</p>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ConsultaPage />} />
          <Route path="/criptomonedas/:id" element={<DetallePage />} />
          <Route path="*" element={<NoEncontradaPage />} />
        </Routes>
      </main>

      <footer>
        <p>
          Fuente de datos: <a href="https://www.coingecko.com">CoinGecko</a>
        </p>
      </footer>
    </>
  );
}

export default App;