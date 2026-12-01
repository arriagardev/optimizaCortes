import { useState } from 'react'
import { LegalDialog } from './LegalDialog'
import { PrivacyContent, TermsContent } from './LegalContent'
import { LEGAL_INFO } from './legalInfo'

type OpenDialog = 'privacy' | 'terms' | null

export function AppFooter() {
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null)

  return (
    <footer className="app-footer">
      <span>© {new Date().getFullYear()} {LEGAL_INFO.product}</span>
      <nav className="app-footer__links" aria-label="Información legal">
        <button type="button" onClick={() => setOpenDialog('privacy')}>
          Privacidad
        </button>
        <button type="button" onClick={() => setOpenDialog('terms')}>
          Términos
        </button>
        <a href={`mailto:${LEGAL_INFO.email}`}>Contacto</a>
      </nav>

      <LegalDialog
        open={openDialog === 'privacy'}
        title="Aviso de privacidad"
        onClose={() => setOpenDialog(null)}
      >
        <PrivacyContent />
      </LegalDialog>
      <LegalDialog
        open={openDialog === 'terms'}
        title="Términos y condiciones"
        onClose={() => setOpenDialog(null)}
      >
        <TermsContent />
      </LegalDialog>
    </footer>
  )
}
