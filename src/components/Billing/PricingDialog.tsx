import { useEffect, useId, useRef, useState } from 'react'
import { FREE_FEATURES, PLAN, PRO_FEATURES } from '../../config/plan'
import type { LicenseError } from '../../utils/license'
import { track } from '../../utils/analytics'

interface Props {
  open: boolean
  onClose: () => void
  isPro: boolean
  licenseEmail?: string
  activating: boolean
  onActivate: (key: string) => Promise<{ ok: boolean; error?: LicenseError }>
  onDeactivate: () => void
  errorMessage: (error: LicenseError) => string
}

export function PricingDialog({
  open,
  onClose,
  isPro,
  licenseEmail,
  activating,
  onActivate,
  onDeactivate,
  errorMessage,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [key, setKey] = useState('')
  const [message, setMessage] = useState('')
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  function handleClose() {
    setKey('')
    setMessage('')
    setActivated(false)
    onClose()
  }

  async function handleActivate(e: React.FormEvent) {
    e.preventDefault()
    setMessage('')
    const result = await onActivate(key)
    if (result.ok) {
      setActivated(true)
      setKey('')
      track('license_activated')
      return
    }
    setMessage(result.error ? errorMessage(result.error) : 'No pudimos activar la licencia.')
  }

  const price = new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: PLAN.currency,
    maximumFractionDigits: 0,
  }).format(PLAN.price)

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog pricing-dialog"
      aria-labelledby={titleId}
      onClose={handleClose}
      onClick={event => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div className="legal-dialog__header">
        <h2 id={titleId}>Planes de OptimizaCortes</h2>
        <button type="button" className="legal-dialog__close" onClick={handleClose} aria-label="Cerrar">
          ✕
        </button>
      </div>
      <div className="legal-dialog__body">
        <p className="pricing-intro">
          Usa la herramienta gratis el tiempo que quieras. Pro es un pago único que desbloquea los
          proyectos ilimitados y el reporte profesional para tu taller.
        </p>

        <div className="plan-grid">
          <section className={`plan-card${isPro ? '' : ' plan-card--current'}`} aria-label="Plan Free">
            <header>
              <h3>Free</h3>
              {!isPro && <span className="plan-tag">Tu plan actual</span>}
            </header>
            <p className="plan-price">
              $0 <small>MXN</small>
            </p>
            <ul>
              {FREE_FEATURES.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section className={`plan-card plan-card--pro${isPro ? ' plan-card--current' : ''}`} aria-label="Plan Pro">
            <header>
              <h3>Pro</h3>
              {isPro ? (
                <span className="plan-tag plan-tag--pro">Activo</span>
              ) : (
                <span className="plan-tag plan-tag--pro">Recomendado</span>
              )}
            </header>
            <p className="plan-price">
              {price} <small>MXN · pago único</small>
            </p>
            <ul>
              {PRO_FEATURES.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            {isPro ? (
              <div className="plan-activated">
                <strong>Licencia Pro activa</strong>
                {licenseEmail && <span>{licenseEmail}</span>}
                <button type="button" className="plan-link" onClick={onDeactivate}>
                  Desactivar en este dispositivo
                </button>
              </div>
            ) : (
              <div className="plan-buy">
                {PLAN.buyUrl ? (
                  <a
                    className="plan-buy__button"
                    href={PLAN.buyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track('begin_checkout')}
                  >
                    Comprar Pro · {price}
                  </a>
                ) : (
                  <button type="button" className="plan-buy__button" disabled>
                    Compra disponible al lanzar
                  </button>
                )}
                <p className="plan-buy__hint">
                  Pago seguro con Gumroad. Recibirás tu clave de licencia por correo.
                </p>

                <form className="license-form" onSubmit={handleActivate}>
                  <label htmlFor="license-key">¿Ya compraste? Activa tu licencia</label>
                  <div className="license-form__row">
                    <input
                      id="license-key"
                      type="text"
                      value={key}
                      onChange={e => setKey(e.target.value)}
                      placeholder="Clave de licencia"
                      autoComplete="off"
                      spellCheck={false}
                    />
                    <button type="submit" disabled={activating || key.trim().length === 0}>
                      {activating ? 'Verificando…' : 'Activar'}
                    </button>
                  </div>
                </form>
                {activated && (
                  <p className="form-ok" role="status">
                    ¡Listo! Tu licencia Pro quedó activa en este dispositivo.
                  </p>
                )}
                {message && (
                  <p className="form-error" role="alert">
                    {message}
                  </p>
                )}
              </div>
            )}
          </section>
        </div>

        <p className="pricing-footnote">
          La licencia se guarda en este navegador. Si cambias de equipo o borras los datos del sitio,
          puedes volver a activarla con la misma clave. ¿Dudas? Escríbenos desde el pie de página.
        </p>
      </div>
    </dialog>
  )
}
