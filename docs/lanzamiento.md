# Guía de lanzamiento de OptimizaCortes

Pasos para pasar de la demo en GitHub Pages al sitio comercial en `optimizacortes.com`, con cobro del plan Pro.

Tiempo estimado: 1–2 horas, más la propagación del DNS.

---

## 1. Comprar el dominio

Recomendado: **Cloudflare Registrar** (precio de costo, sin upsells) o **Namecheap**.

1. Crea o entra a tu cuenta de Cloudflare.
2. Ve a **Domain Registration → Register Domains** y busca `optimizacortes.com`.
3. Cómpralo y confirma el correo de verificación.
4. Si lo compras fuera de Cloudflare, cambia los *nameservers* del dominio a los que te indique Cloudflare.

Verifica que el dominio quede en estado **Active** antes de continuar.

---

## 2. Crear el proyecto en Cloudflare Pages

1. En Cloudflare, ve a **Workers & Pages → Create → Pages → Connect to Git**.
2. Autoriza GitHub y elige el repositorio `arriagardev/optimizaCortes`.
3. Configura el build:
   - **Framework preset:** None (o Vite).
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node version:** 20 o superior (variable `NODE_VERSION=20` si hace falta).
4. En **Environment variables**, agrega para Production:

| Variable | Valor |
| --- | --- |
| `VITE_SITE_URL` | `https://optimizacortes.com` |
| `VITE_GUMROAD_URL` | URL del producto en Gumroad (se obtiene en el paso 3) |
| `GUMROAD_PRODUCT_ID` | ID del producto en Gumroad (se obtiene en el paso 3) |

No definas `VITE_BASE`: en dominio propio la app se sirve desde `/`.

5. Guarda y despliega. La primera build puede tardar 1–2 minutos.

> `GUMROAD_PRODUCT_ID` la usa la función `functions/api/license.js` en tiempo de ejecución. Las variables `VITE_*` se incrustan al compilar, así que cada cambio requiere un nuevo deploy.

---

## 3. Crear el producto en Gumroad

1. Crea una cuenta en [gumroad.com](https://gumroad.com) y completa el perfil de cobro.
2. **New product → Digital product**.
3. Nombre: `OptimizaCortes Pro`.
4. Precio: **$299 MXN** (o el precio de lanzamiento que decidas). Moneda MXN si está disponible; si no, usa USD con el equivalente.
5. Descripción breve: proyectos ilimitados, PDF sin marca de agua, CSV y actualizaciones.
6. En **Settings → License keys**, activa la generación de claves.
7. En **Share**, copia:
   - La **URL pública** del producto → `VITE_GUMROAD_URL`.
   - El **product ID** (Share → Advanced) → `GUMROAD_PRODUCT_ID`.
8. Publica el producto.
9. Haz una compra de prueba con un cupón del 100 % y verifica que recibes la clave por correo.

> Gumroad cobra aproximadamente 10 % + procesamiento por transacción y actúa como vendedor registrado. Revisa su política de impuestos y facturación para México.

---

## 4. Conectar el dominio

1. En Cloudflare Pages → tu proyecto → **Custom domains → Set up a domain**.
2. Escribe `optimizacortes.com` y sigue el asistente. Si el dominio está en Cloudflare, el registro DNS se crea solo.
3. Repite con `www.optimizacortes.com` si quieres redirigir a la versión sin `www`.
4. Espera a que el estado sea **Active** y abre `https://optimizacortes.com`.
5. Comprueba:
   - La app carga desde la raíz (`/assets/...`, no `/optimizaCortes/`).
   - `https://optimizacortes.com/robots.txt` incluye el sitemap.
   - `https://optimizacortes.com/sitemap.xml` responde con tu dominio.

---

## 5. Correo de contacto

Opción recomendada y gratuita: **Cloudflare Email Routing**.

1. En Cloudflare → tu dominio → **Email → Email Routing**.
2. Crea la dirección `contacto@optimizacortes.com` y reenvíala a tu correo personal.
3. Verifica el correo de confirmación.
4. Si decides usar esa dirección en el sitio, cámbiala en `src/components/Legal/legalInfo.ts` y vuelve a desplegar.

Mientras tanto, el sitio publica `arriagar@gmail.com`, que ya aparece en el historial de commits.

---

## 6. Analítica

1. En Cloudflare → **Web Analytics** → **Add a site**.
2. Si el sitio está en Pages, activa la integración automática para el proyecto.
3. Alternativa manual: copia el token y define `VITE_CF_ANALYTICS_TOKEN` en Pages; el build inyecta el beacon.
4. Cloudflare Web Analytics mide visitas y países, **no eventos personalizados**. Para medir «optimizar», «exportar PDF» y compras, conecta además Plausible o Umami pegando su script en `index.html`; los eventos ya están en `src/utils/analytics.ts`.

---

## 7. Probar el cobro de punta a punta

1. Compra Pro con un cupón del 100 %.
2. Abre `https://optimizacortes.com`, entra a **Planes** desde el pie de página.
3. Pega la clave y pulsa **Activar**. Debe aparecer «Licencia Pro activa».
4. Optimiza un proyecto y exporta el PDF: no debe llevar marca de agua.
5. Guarda más de 3 proyectos: ya no debe aparecer el límite.
6. Exporta CSV: debe funcionar.
7. Recarga la página y confirma que Pro sigue activo.
8. Pide un reembolso de la compra de prueba y verifica que una clave reembolsada se rechaza.
9. Borra los datos del sitio y reactiva con la misma clave.

---

## 8. Revisión final

- [ ] Dominio activo con HTTPS.
- [ ] `robots.txt` y `sitemap.xml` con el dominio final.
- [ ] Open Graph correcto al compartir en WhatsApp y Facebook.
- [ ] Favicon y `apple-touch-icon` visibles.
- [ ] Precio y botón de compra funcionando.
- [ ] Licencia activa y persiste al recargar.
- [ ] PDF sin marca de agua en Pro y con marca en Free.
- [ ] Límite de 3 proyectos en Free.
- [ ] Aviso de privacidad y términos con responsable y correo reales.
- [ ] Correo de contacto recibe mensajes.
- [ ] Analítica registrando visitas.
- [ ] Lighthouse móvil ≥ 90 en rendimiento y accesibilidad.
- [ ] Prueba en Android, iPhone y escritorio.

---

## 9. Después del lanzamiento

1. Publica el enlace en grupos de carpinteros, madererías y redes.
2. Ofrece un cupón de lanzamiento (30 % durante dos semanas) y sube el precio a $399–499 MXN cuando tengas casos de éxito.
3. Mide el embudo: visita → optimización → exportación → compra.
4. Guarda los correos de compradores para soporte y novedades (con su consentimiento).
5. Si el volumen crece, migra a cuentas con Supabase y suscripciones con Stripe.

El plan completo de negocio está en [comercializacion.md](comercializacion.md).
