import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { DetallePage } from './DetallePage'
import { obtenerCriptos } from '../services/criptoService'
import { useFavoritesStore } from '../store/favoritesStore'
import type { Cripto } from '../types/cripto'

// Reemplaza el servicio real: nunca se llama a CoinGecko
vi.mock('../services/criptoService', () => ({ obtenerCriptos: vi.fn() }))
const obtenerFalso = vi.mocked(obtenerCriptos)

const DATOS: Cripto[] = [
  { id: 'bitcoin', nombre: 'Bitcoin', precioUsd: 100 },
  { id: 'ethereum', nombre: 'Ethereum', precioUsd: 50 },
  { id: 'solana', nombre: 'Solana', precioUsd: 10 },
]

function renderDetalle() {
  return render(
    <MemoryRouter initialEntries={['/criptomonedas/bitcoin']}>
      <Routes>
        <Route path="/criptomonedas/:id" element={<DetallePage />} />
      </Routes>
    </MemoryRouter>
  )
}

beforeEach(() => {
  obtenerFalso.mockReset()
  localStorage.clear()
  useFavoritesStore.setState({ favoriteIds: [] })
})

describe('DetallePage: consulta de datos', () => {
  it('muestra la carga y luego el resultado', async () => {
    // La promesa queda pendiente hasta que nosotros la resolvamos
    let resolver!: (datos: Cripto[]) => void
    obtenerFalso.mockReturnValue(new Promise((res) => { resolver = res }))

    renderDetalle()

    // 1) Carga
    expect(screen.getByText(/cargando precios/i)).toBeInTheDocument()

    // 2) Resultado
    resolver(DATOS)
    expect(await screen.findByText('Precio actual')).toBeInTheDocument()
    expect(screen.queryByText(/cargando precios/i)).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /agregar a favoritos/i })
    ).toBeInTheDocument()
  })
})

describe('DetallePage: error y recuperación', () => {
  it('muestra un mensaje de error y se recupera al reintentar', async () => {
    const user = userEvent.setup()
    // Primera llamada falla, segunda funciona
    obtenerFalso
      .mockRejectedValueOnce(new Error('fallo de red'))
      .mockResolvedValueOnce(DATOS)

    renderDetalle()

    // Error comprensible + botón de reintento
    expect(
      await screen.findByText(/no se pudo obtener la información/i)
    ).toBeInTheDocument()
    const reintentar = screen.getByRole('button', { name: /volver a intentar/i })

    // Reintento: aparece el resultado
    await user.click(reintentar)
    expect(await screen.findByText('Precio actual')).toBeInTheDocument()
    expect(
      screen.queryByText(/no se pudo obtener la información/i)
    ).not.toBeInTheDocument()
    expect(obtenerFalso).toHaveBeenCalledTimes(2)
  })
})