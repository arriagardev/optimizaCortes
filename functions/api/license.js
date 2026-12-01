/**
 * Cloudflare Pages Function: verifica una licencia de Gumroad.
 *
 * Configura en Cloudflare Pages la variable `GUMROAD_PRODUCT_ID` con el ID del
 * producto (Gumroad → Producto → Share → Advanced). La función evita exponer
 * ese ID en el cliente y resuelve CORS para que la app pueda llamarla.
 */
export async function onRequestPost({ request, env }) {
  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    })

  const productId = env?.GUMROAD_PRODUCT_ID
  if (!productId) {
    return json({ valid: false, error: 'not_configured' }, 503)
  }

  let body
  try {
    body = await request.json()
  } catch {
    return json({ valid: false, error: 'invalid' }, 400)
  }

  const licenseKey = String(body?.licenseKey ?? '').trim()
  if (!licenseKey || licenseKey.length > 200) {
    return json({ valid: false, error: 'invalid' }, 400)
  }

  let response
  try {
    response = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: 'false',
      }),
    })
  } catch {
    return json({ valid: false, error: 'network' }, 502)
  }

  const data = await response.json().catch(() => null)
  if (!response.ok || !data?.success) {
    return json({ valid: false, error: 'invalid' }, 200)
  }

  const purchase = data.purchase ?? {}
  if (purchase.refunded || purchase.chargebacked || purchase.subscription_cancelled) {
    return json({ valid: false, error: 'inactive' }, 200)
  }

  return json({
    valid: true,
    email: typeof purchase.email === 'string' ? purchase.email : undefined,
  })
}
