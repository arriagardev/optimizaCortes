/**
 * Configuración comercial del producto.
 *
 * `VITE_GUMROAD_URL` se define en el hosting (Cloudflare Pages) con la URL del
 * producto en Gumroad. Sin ella, la compra queda deshabilitada y el sitio sigue
 * funcionando como demo.
 */
export const PLAN = {
  price: 299,
  currency: 'MXN',
  freeProjectLimit: 3,
  buyUrl: (import.meta.env.VITE_GUMROAD_URL || '').trim(),
  site: 'optimizacortes.com',
} as const

export const FREE_FEATURES = [
  'Optimización y secuencia de cortes ilimitadas',
  'Layouts PNG y SVG',
  `Hasta ${PLAN.freeProjectLimit} proyectos guardados`,
  'PDF con marca de agua',
] as const

export const PRO_FEATURES = [
  'Todo lo del plan Free',
  'Proyectos guardados ilimitados',
  'PDF profesional sin marca de agua',
  'Importar y exportar CSV',
  'Actualizaciones incluidas',
] as const
