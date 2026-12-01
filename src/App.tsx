import { useState, useEffect } from 'react'
import { useCutStore } from './store/cutStore'
import { Sidebar } from './components/Sidebar/Sidebar'
import { CutCanvas } from './components/Canvas/CutCanvas'
import { SummaryPanel } from './components/Canvas/SummaryPanel'
import { AppFooter } from './components/Legal/AppFooter'
import { PricingDialog } from './components/Billing/PricingDialog'
import { useLicense } from './store/useLicense'
import { exportProject, importProject } from './utils/projectFile'
import { exportPiecesCsv, importPiecesCsv } from './utils/csvFile'
import { track } from './utils/analytics'
import './App.css'

export default function App() {
  const store = useCutStore()
  const license = useLicense()
  const { undo, redo } = store
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [pricingOpen, setPricingOpen] = useState(false)

  function openPricing(feature?: string) {
    if (feature) track('upgrade_prompt', { feature })
    else track('view_pricing')
    setPricingOpen(true)
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!e.ctrlKey && !e.metaKey) return
      if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
      } else if (e.key === 'y' || (e.key === 'z' && e.shiftKey)) {
        e.preventDefault()
        redo()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo])

  function handleExport() {
    exportProject(store.boards, store.pieces, store.settings)
  }

  function handleImportFile(file: File) {
    importProject(
      file,
      (boards, pieces, settings) => store.loadProject(boards, pieces, settings),
      msg => alert(msg),
    )
  }

  function handleExportCsv() {
    if (!license.isPro) {
      openPricing('csv')
      return
    }
    exportPiecesCsv(store.pieces)
  }

  function handleImportCsvFile(file: File) {
    importPiecesCsv(
      file,
      newPieces => store.addPieces(newPieces),
      msg => alert(msg),
    )
  }

  return (
    <div className="app-layout">
      <div
        className={`sidebar-backdrop${sidebarOpen ? ' visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <Sidebar
        boards={store.boards}
        pieces={store.pieces}
        settings={store.settings}
        projects={store.projects}
        isOpen={sidebarOpen}
        onAddBoard={store.addBoard}
        onUpdateBoard={store.updateBoard}
        onRemoveBoard={store.removeBoard}
        onAddPiece={store.addPiece}
        onUpdatePiece={store.updatePiece}
        onRemovePiece={store.removePiece}
        onReorderPiece={store.reorderPieces}
        onChangeSettings={store.setSettings}
        onChangeUnit={store.changeUnit}
        onSaveProject={store.saveProject}
        onOpenProject={store.openProject}
        onDeleteProject={store.deleteProject}
        onSolutionReady={store.setSolution}
        onExport={handleExport}
        onImportFile={handleImportFile}
        onExportCsv={handleExportCsv}
        onImportCsvFile={handleImportCsvFile}
        onClose={() => setSidebarOpen(false)}
        isPro={license.isPro}
        onUpgrade={() => openPricing('sidebar')}
      />

      <main className="main-area">
        <div className="mobile-topbar">
          <button className="btn-menu" onClick={() => setSidebarOpen(true)} aria-label="Abrir menú">
            ☰
          </button>
          <span className="mobile-title">OptimizaCortes</span>
        </div>

        {store.solution && (
          <SummaryPanel
            solution={store.solution}
            boards={store.boards}
            pieces={store.pieces}
            settings={store.settings}
            onAddBoards={store.addBoards}
            isPro={license.isPro}
            onUpgrade={() => openPricing('pdf')}
          />
        )}
        <CutCanvas results={store.solution?.results ?? []} unit={store.settings.unit} onStart={() => setSidebarOpen(true)} />
        <AppFooter isPro={license.isPro} onOpenPricing={() => openPricing()} />

        <PricingDialog
          open={pricingOpen}
          onClose={() => setPricingOpen(false)}
          isPro={license.isPro}
          licenseEmail={license.license?.email}
          activating={license.activating}
          onActivate={license.activate}
          onDeactivate={license.deactivate}
          errorMessage={license.errorMessage}
        />
      </main>
    </div>
  )
}
