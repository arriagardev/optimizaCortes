import { test, expect } from '@playwright/test'

test('full user workflow: add board, add piece, optimize and view summary', async ({ page }) => {
  await page.goto('/')

  // Verify app title
  await expect(page.locator('.sidebar-header h2')).toBeVisible()

  // Go to pieces tab
  await page.click('button:has-text("Piezas")')

  // Fill piece form
  await page.fill('input[placeholder*="Puerta"], input[placeholder*="Ej"]', 'Lateral')
  await page.locator('.form-row input[type="number"]').first().fill('600')
  await page.locator('.form-row input[type="number"]').nth(1).fill('400')
  await page.click('button:has-text("Agregar pieza")')

  // Verify piece is in list
  await expect(page.locator('.item-row', { hasText: 'Lateral' })).toBeVisible()

  // Click optimize
  await page.click('button:has-text("Optimizar cortes")')

  // Verify summary panel appears with efficiency
  await expect(page.locator('.summary-panel')).toBeVisible()
  await expect(page.locator('.stat-value', { hasText: '%' })).toBeVisible()

  // Free plan PDF still downloads (with watermark)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('button:has-text("Exportar PDF")'),
  ])
  expect(download.suggestedFilename()).toMatch(/\.pdf$/)
})

test('welcome screen, CTA and legal dialogs', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('h1', { hasText: 'Optimiza el corte de tus tableros' })).toBeVisible()

  await page.click('button:has-text("Empezar gratis")')
  await expect(page.locator('.sidebar.open')).toBeVisible()

  await page.click('button:has-text("Privacidad")')
  await expect(page.locator('dialog[open] h2')).toHaveText('Aviso de privacidad')
  await expect(page.locator('dialog[open]')).toContainText('localStorage')

  await page.keyboard.press('Escape')
  await page.click('button:has-text("Términos")')
  await expect(page.locator('dialog[open] h2')).toHaveText('Términos y condiciones')
  await expect(page.locator('dialog[open]')).toContainText('estimaciones')
})

test('pricing dialog shows Free and Pro and handles license activation', async ({ page }) => {
  await page.goto('/')

  await page.click('button:has-text("Planes")')
  await expect(page.locator('dialog[open] h2')).toHaveText('Planes de OptimizaCortes')
  await expect(page.locator('dialog[open]')).toContainText('$299')
  await expect(page.locator('dialog[open]')).toContainText('Proyectos guardados ilimitados')

  await page.fill('#license-key', 'ABC-123')
  await page.click('button:has-text("Activar")')
  await expect(page.locator('dialog[open] [role="alert"]')).toBeVisible()
})

