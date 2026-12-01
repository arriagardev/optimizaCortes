import { useEffect, useId, useRef, type ReactNode } from 'react'

interface Props {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

/** Diálogo modal nativo para avisos legales, sin dependencias externas. */
export function LegalDialog({ open, title, onClose, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={event => {
        // Cerrar al hacer clic fuera del contenido.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="legal-dialog__header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="legal-dialog__close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
      </div>
      <div className="legal-dialog__body">{children}</div>
    </dialog>
  )
}
