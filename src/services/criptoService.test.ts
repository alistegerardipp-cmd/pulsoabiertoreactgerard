import { describe, it, expect, vi, afterEach } from 'vitest'
import { obtenerCriptos } from './criptoService'
import { NOMBRES } from '../types/cripto'

afterEach(() => vi.unstubAllGlobals())

describe('obtenerCriptos', () => {
  it('transforma la respuesta exitosa en una lista de Cripto', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 100 },
          ethereum: { usd: 50 },
          solana: { usd: 10 },
        }),
      })
    )

    const resultado = await obtenerCriptos()

    expect(resultado).toHaveLength(3)
    expect(resultado[0]).toEqual({
      id: 'bitcoin',
      nombre: NOMBRES.bitcoin,
      precioUsd: 100,
    })
  })

  it('lanza un error cuando la respuesta tiene ok: false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500 })
    )

    await expect(obtenerCriptos()).rejects.toThrow('500')
  })
})