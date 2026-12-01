const LICENSE_KEY = 'optimizaCortes_license_v1'
const LICENSE_EVENT = 'optimizaCortes:license'

export interface LicenseState {
  key: string
  email?: string
  activatedAt: number
}

export type LicenseError = 'empty' | 'invalid' | 'inactive' | 'not_configured' | 'network'

export type VerifyResult =
  | { ok: true; email?: string }
  | { ok: false; error: LicenseError }

/** Lee la licencia guardada en este dispositivo. */
export function readLicense(): LicenseState | null {
  try {
    const raw = localStorage.getItem(LICENSE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<LicenseState>
    if (typeof parsed?.key !== 'string' || !parsed.key.trim()) return null
    return {
      key: parsed.key.trim(),
      email: typeof parsed.email === 'string' ? parsed.email : undefined,
      activatedAt: Number(parsed.activatedAt) || Date.now(),
    }
  } catch {
    return null
  }
}

function notify() {
  window.dispatchEvent(new Event(LICENSE_EVENT))
}

/** Guarda una licencia ya verificada. */
export function saveLicense(key: string, email?: string): LicenseState {
  const state: LicenseState = {
    key: key.trim(),
    email,
    activatedAt: Date.now(),
  }
  localStorage.setItem(LICENSE_KEY, JSON.stringify(state))
  notify()
  return state
}

/** Elimina la licencia de este dispositivo. */
export function clearLicense(): void {
  localStorage.removeItem(LICENSE_KEY)
  notify()
}

/** Suscribe un callback a los cambios de licencia (misma pestaña y otras). */
export function subscribeLicense(callback: () => void): () => void {
  window.addEventListener(LICENSE_EVENT, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(LICENSE_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

/**
 * Verifica una clave contra Gumroad a través de la función de Cloudflare Pages
 * (`/api/license`). La función guarda el `product_id` en el servidor y resuelve
 * CORS; desde GitHub Pages no existe y se devuelve `not_configured`.
 */
export async function verifyLicense(key: string): Promise<VerifyResult> {
  const licenseKey = key.trim()
  if (!licenseKey) return { ok: false, error: 'empty' }

  let response: Response
  try {
    response = await fetch('/api/license', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ licenseKey }),
      signal: AbortSignal.timeout(10000),
    })
  } catch {
    return { ok: false, error: 'network' }
  }

  if (response.status === 404) return { ok: false, error: 'not_configured' }
  if (!response.ok) return { ok: false, error: 'network' }

  const data = (await response.json().catch(() => null)) as
    | { valid?: boolean; error?: string; email?: string }
    | null

  if (data?.valid) return { ok: true, email: data.email }
  if (data?.error === 'inactive') return { ok: false, error: 'inactive' }
  return { ok: false, error: 'invalid' }
}

/** Mensaje en español para cada error de activación. */
export function licenseErrorMessage(error: LicenseError): string {
  switch (error) {
    case 'empty':
      return 'Escribe la clave de licencia que recibiste al comprar.'
    case 'inactive':
      return 'Esta compra fue reembolsada o cancelada. Escríbenos si crees que es un error.'
    case 'not_configured':
      return 'La activación estará disponible cuando el sitio se publique en su dominio final.'
    case 'network':
      return 'No pudimos verificar la licencia. Revisa tu conexión e inténtalo de nuevo.'
    default:
      return 'La clave no es válida. Revísala o escríbenos para ayudarte.'
  }
}
