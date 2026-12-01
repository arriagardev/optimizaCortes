type EventProps = Record<string, string | number | boolean>

interface AnalyticsWindow extends Window {
  plausible?: (event: string, options?: { props?: EventProps }) => void
  umami?: { track: (event: string, data?: EventProps) => void }
}

/**
 * Envía un evento a la analítica configurada (Plausible o Umami).
 * Si no hay script cargado no hace nada: la app funciona igual sin analítica.
 */
export function track(event: string, props: EventProps = {}): void {
  if (typeof window === 'undefined') return
  const w = window as AnalyticsWindow
  try {
    w.plausible?.(event, { props })
    w.umami?.track(event, props)
  } catch {
    // La analítica nunca debe romper la herramienta.
  }
}
