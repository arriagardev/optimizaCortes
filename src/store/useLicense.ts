import { useCallback, useEffect, useState } from 'react'
import {
  clearLicense,
  licenseErrorMessage,
  readLicense,
  saveLicense,
  subscribeLicense,
  verifyLicense,
  type LicenseState,
  type LicenseError,
} from '../utils/license'

export interface UseLicense {
  license: LicenseState | null
  isPro: boolean
  activating: boolean
  activate: (key: string) => Promise<{ ok: boolean; error?: LicenseError }>
  deactivate: () => void
  errorMessage: (error: LicenseError) => string
}

/**
 * Estado de la licencia Pro en este dispositivo. Se sincroniza entre pestañas y
 * componentes mediante un evento interno y `storage`.
 */
export function useLicense(): UseLicense {
  const [license, setLicense] = useState<LicenseState | null>(readLicense)
  const [activating, setActivating] = useState(false)

  useEffect(() => subscribeLicense(() => setLicense(readLicense())), [])

  const activate = useCallback(async (key: string) => {
    setActivating(true)
    try {
      const result = await verifyLicense(key)
      if (!result.ok) return { ok: false, error: result.error }
      saveLicense(key, result.email)
      return { ok: true }
    } finally {
      setActivating(false)
    }
  }, [])

  const deactivate = useCallback(() => {
    clearLicense()
  }, [])

  return {
    license,
    isPro: license !== null,
    activating,
    activate,
    deactivate,
    errorMessage: licenseErrorMessage,
  }
}
