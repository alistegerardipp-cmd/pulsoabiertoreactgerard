import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EstadoMensaje } from './EstadoMensaje'

describe('EstadoMensaje', () => {
  it('en error muestra un mensaje comprensible y permite reintentar', async () => {
    const user = userEvent.setup()
    const onReintentar = vi.fn()
    render(<EstadoMensaje tipo="error" onReintentar={onReintentar} />)

    expect(screen.getByRole('status')).toHaveTextContent(/no se pudo obtener la información/i)

    await user.click(screen.getByRole('button', { name: /volver a intentar/i }))
    expect(onReintentar).toHaveBeenCalledTimes(1)
  })

  it('no muestra el botón de reintento si no hay error', () => {
    render(<EstadoMensaje tipo="carga" onReintentar={() => {}} />)
    expect(screen.getByRole('status')).toHaveTextContent(/cargando precios/i)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})