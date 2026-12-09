import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { CriptoList } from './CriptoList'
import { useFavoritesStore } from '../store/favoritesStore'
import type { Cripto } from '../types/cripto'

const CRIPTOS: Cripto[] = [{ id: 'bitcoin', nombre: 'Bitcoin', precioUsd: 100 }]

// Une el store real con la lista, igual que hace ConsultaPage
function Listado() {
  const marcadas = useFavoritesStore((s) => s.favoriteIds)
  const alternar = useFavoritesStore((s) => s.toggleFavorite)
  return (
    <MemoryRouter>
      <CriptoList criptos={CRIPTOS} marcadas={marcadas} onToggleMarca={alternar} />
    </MemoryRouter>
  )
}

beforeEach(() => {
  localStorage.clear()
  useFavoritesStore.setState({ favoriteIds: [] })
})

describe('favoritos', () => {
  it('marca y desmarca una criptomoneda y la interfaz lo refleja', async () => {
    const user = userEvent.setup()
    render(<Listado />)

    // Al inicio no está marcada
    expect(screen.queryByRole('heading', { name: /bitcoin ★/i })).not.toBeInTheDocument()

    // Marcar
    await user.click(screen.getByRole('button', { name: /marcar/i }))
    expect(screen.getByRole('heading', { name: /bitcoin ★/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /quitar marca/i })).toBeInTheDocument()

    // Desmarcar
    await user.click(screen.getByRole('button', { name: /quitar marca/i }))
    expect(screen.queryByRole('heading', { name: /bitcoin ★/i })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /marcar/i })).toBeInTheDocument()
  })
})