import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearLicense,
  licenseErrorMessage,
  readLicense,
  saveLicense,
  verifyLicense,
} from './license'

function mockFetch(response: Partial<Response> | Error) {
  const fetchMock = vi.fn(() => {
    if (response instanceof Error) return Promise.reject(response)
    return Promise.resolve(response as Response)
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('almacenamiento de licencia', () => {
  it('guarda, lee y borra la licencia', () => {
    expect(readLicense()).toBeNull()

    const saved = saveLicense('  ABC-123  ', 'taller@ejemplo.com')
    expect(saved.key).toBe('ABC-123')
    expect(saved.email).toBe('taller@ejemplo.com')

    expect(readLicense()).toMatchObject({ key: 'ABC-123', email: 'taller@ejemplo.com' })

    clearLicense()
    expect(readLicense()).toBeNull()
  })

  it('ignora datos corruptos', () => {
    localStorage.setItem('optimizaCortes_license_v1', '{no-json')
    expect(readLicense()).toBeNull()
  })
})

describe('verificación con Gumroad', () => {
  it('rechaza una clave vacía sin llamar al servidor', async () => {
    const fetchMock = mockFetch({ ok: true } as Response)
    await expect(verifyLicense('   ')).resolves.toEqual({ ok: false, error: 'empty' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('acepta una licencia válida y devuelve el correo', async () => {
    mockFetch({
      ok: true,
      status: 200,
      json: async () => ({ valid: true, email: 'taller@ejemplo.com' }),
    } as Response)

    await expect(verifyLicense('ABC-123')).resolves.toEqual({
      ok: true,
      email: 'taller@ejemplo.com',
    })
  })

  it('detecta compras reembolsadas', async () => {
    mockFetch({
      ok: true,
      status: 200,
      json: async () => ({ valid: false, error: 'inactive' }),
    } as Response)

    await expect(verifyLicense('ABC-123')).resolves.toEqual({ ok: false, error: 'inactive' })
  })

  it('informa cuando la función de verificación no está desplegada', async () => {
    mockFetch({ ok: false, status: 404, json: async () => ({}) } as Response)
    await expect(verifyLicense('ABC-123')).resolves.toEqual({
      ok: false,
      error: 'not_configured',
    })
  })

  it('maneja fallos de red', async () => {
    mockFetch(new Error('offline'))
    await expect(verifyLicense('ABC-123')).resolves.toEqual({ ok: false, error: 'network' })
  })
})

describe('mensajes de error', () => {
  it('explica cada caso en español', () => {
    expect(licenseErrorMessage('empty')).toContain('clave')
    expect(licenseErrorMessage('invalid')).toContain('no es válida')
    expect(licenseErrorMessage('inactive')).toContain('reembolsada')
    expect(licenseErrorMessage('not_configured')).toContain('dominio final')
    expect(licenseErrorMessage('network')).toContain('conexión')
  })
})
