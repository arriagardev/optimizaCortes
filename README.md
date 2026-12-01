# OptimizaCortes

Optimizador de cortes para tableros de madera, vidrio u otros materiales planos. Dado un conjunto de tableros y piezas requeridas, calcula la distribución óptima de cortes minimizando el desperdicio de material.

## Funcionalidad

- **Tableros**: define uno o más tableros con dimensiones, material, cantidad, dirección de veta y margen de refile.
- **Piezas**: agrega las piezas que necesitas cortar con ancho, alto, cantidad, rotación permitida y si requieren veta. Las dimensiones, la etiqueta, el canteado y la veta se pueden editar después.
- **Habilitar / deshabilitar**: cada tablero y cada pieza se puede activar o desactivar sin borrarlo; los deshabilitados se conservan en el proyecto pero se ignoran al optimizar.
- **Canteado**: marca en cada pieza qué lados llevan canto pegado (superior, derecho, inferior, izquierdo) y obtén los metros lineales totales.
- **Veta**: el tablero declara si su veta corre a lo ancho o a lo alto; las piezas marcadas como «requiere veta» se giran para conservar esa dirección aunque tengan la rotación deshabilitada.
- **Refile y kerf**: margen de recorte en los cuatro bordes del tablero y grosor de corte independiente en X e Y.
- **Configuración**: ajusta la cuchilla vertical y horizontal, la unidad de medida (mm, cm, pulgadas), el algoritmo y el orden de las piezas.
- **Unidades reales**: al cambiar de unidad se convierten tableros, piezas, refile y cuchilla; el área y los metros lineales siempre se reportan en m² y m.
- **Costeo**: precio por m² de tablero y por metro de canto para obtener el costo estimado, con el costo del desperdicio desglosado.
- **Múltiples proyectos**: guarda, abre y elimina trabajos con nombre y fecha desde la pestaña *Proyectos*.
- **Retazos reutilizables**: detecta los sobrantes aprovechables de cada layout y agrégalos como tableros del siguiente trabajo, agrupando los idénticos por cantidad.
- **Optimización**: el algoritmo distribuye automáticamente las piezas sobre los tableros disponibles.
- **Visualización**: el resultado se muestra en un canvas con cada tablero y sus cortes etiquetados; los cantos se resaltan en color ámbar y cada pieza lleva su número de paso.
- **Secuencia de cortes**: lista de cortes por panel, lista para el taller, con medida y largo de cada corte.
- **Exportación**: reporte PDF, layout en PNG y SVG vectorial, y proyecto en JSON.
- **Planes Free/Pro**: la herramienta es gratis; Pro ($299 MXN, pago único) quita la marca de agua del PDF, permite proyectos ilimitados y CSV.
- **Estadísticas**: panel de resumen con área usada, área útil, eficiencia, desperdicio, canto total y costo estimado.

## Algoritmos

La app incluye dos algoritmos de bin-packing seleccionables desde la configuración:

### Guillotine — Best Area Fit
1. Las piezas se ordenan de mayor a menor área.
2. Para cada pieza se busca el espacio libre con menor área sobrante (mejor ajuste).
3. Al colocar una pieza, el espacio restante se divide en dos rectángulos libres (corte en guillotina).

### Maximal Rectangles — Best Short Side Fit
1. Mantiene un conjunto de todos los rectángulos libres maximales.
2. Puntúa cada candidato como `min(ancho sobrante, alto sobrante)` — minimiza el desperdicio del lado más corto.
3. Tras cada colocación divide los rectángulos afectados en cuatro fragmentos y poda los contenidos en otros.

### Modo Auto
En modo *Auto* (predeterminado) ambos algoritmos se ejecutan y se usa el resultado con mayor eficiencia promedio.

Ambos algoritmos respetan el refile del tablero, el kerf independiente por eje y la dirección de veta de las piezas.

## Canteado (edge banding)

Cada pieza puede llevar canto pegado en cualquier combinación de sus cuatro lados.
Se configura al agregarla o después, desde la lista de piezas (botón **Canto**):

- **Selector visual**: un rectángulo con los cuatro lados clicables, dibujado con la proporción real de la pieza.
- **Atajos**: *Todos*, *Ninguno*, *Largos* (superior/inferior) y *Cortos* (izquierdo/derecho).
- **Rotación**: si el optimizador gira una pieza 90°, los cantos giran con ella (sup → der → inf → izq). Las longitudes se conservan, por lo que el total no cambia.
- **Metros lineales**: se muestran por pieza, por tablero y en el total del proyecto. El resumen y el PDF incluyen una tabla de canteado por pieza con lados y metros.
- **En el layout**: los lados con canto se dibujan como una línea gruesa ámbar, tanto en el canvas como en el PDF.

El canto no consume material del tablero: es información de producción para el taller.

## Veta, refile y kerf

- **Veta del tablero**: *Sin veta*, *Veta horizontal* (↔, corre a lo ancho) o *Veta vertical* (↕, corre a lo alto). Se elige al crear el tablero o desde **Editar** en la lista.
- **Veta de la pieza**: al marcarla, la pieza solo se coloca con su ancho alineado a la veta del tablero. Si el tablero tiene veta, la orientación es obligatoria y se ignora «Permitir rotación».
- **Refile**: margen que se descarta en los cuatro bordes del tablero antes de acomodar piezas. El área útil y la eficiencia se calculan sobre la zona ya recortada y el layout dibuja el borde descartado con línea discontinua.
- **Kerf X / Y**: grosor del corte vertical y horizontal por separado, para sierras que no cortan igual en cada eje. Sustituye al antiguo valor único de cuchilla, que se migra automáticamente.

## Exportación de layout

Además del PDF, el resumen permite descargar el layout completo:

- **PNG**: todos los tableros apilados en una sola imagen, útil para WhatsApp u órdenes de trabajo.
- **SVG**: la misma composición en vectorial, para imprimir a cualquier tamaño o editar.
- **PDF**: reporte con resumen, tablas, layout por página y secuencia de cortes.

El canvas y los exportadores comparten el mismo dibujo (`drawLayout.ts`), así que piezas, cantos, numeración, veta y refile se ven igual en pantalla y en los archivos.

## Proyectos y retazos

- **Proyectos**: la pestaña *Proyectos* guarda una copia con nombre y fecha de los tableros, piezas y ajustes actuales, y permite abrirla o eliminarla. El proyecto activo se sigue guardando solo en `localStorage`.
- **Retazos**: al optimizar, la app busca sobrantes rectangulares de al menos 2 % del área útil, agrupa los idénticos y ofrece agregarlos como tableros («retazo») para el siguiente trabajo.

## Orden de las piezas

En *Config → Orden de piezas*:

- **Automático (por área)** — coloca primero las piezas más grandes; suele dar mejor aprovechamiento.
- **Manual (orden de la lista)** — respeta la prioridad que definas. Reordena con el handle ⠿ o con los botones ↑ / ↓ del detalle de cada pieza (útil en pantallas táctiles, donde el drag-and-drop no funciona).

## Secuencia de cortes

Con el algoritmo **Guillotine** el optimizador registra cada corte recto que hace
falta para separar las piezas, y el layout muestra la lista de cortes debajo del
canvas (también va en el PDF):

- **Panel**: cada panel recibe un número en el orden en que se corta; muestra su
  medida actual antes del corte.
- **Corte**: orientación (vertical u horizontal y la medida desde el borde
  izquierdo o superior del panel) más el largo del corte.
- **Pieza**: la pieza que queda separada en ese paso.
- Los pasos se ordenan por profundidad: primero los cortes del tablero completo,
  luego los de cada panel ya separado.
- El grosor de la cuchilla ya está descontado en las medidas.

**MaxRects** no produce una secuencia guillotina válida; en ese caso la app lo
indica y sugiere usar Guillotine. El modo *Auto* prefiere Guillotine cuando hay
empate de eficiencia, para que siempre exista una secuencia.

## Unidades

La unidad de medida (mm, cm, pulgadas) se elige en *Config → Unidad*. El valor
capturado se interpreta en esa unidad y al cambiarla se convierten los tableros,
las piezas y el grosor de la cuchilla, sin perder el proyecto.

Independientemente de la unidad, los reportes usan medidas normalizadas:

- **m²** para áreas (tableros, piezas, desperdicio).
- **m** para longitudes lineales (canto).

## Costeo

En *Config → Costos* se definen el precio por m² de tablero y el precio por metro
de canto, más la moneda (MXN, USD, EUR). El resumen y el PDF muestran:

- **Costo de material**: área de los tableros usados —incluido el desperdicio—
  por el precio por m².
- **Costo del desperdicio**: la parte del material que no se aprovecha, valorada
  al mismo precio por m².
- **Costo de canto**: metros lineales totales por el precio por metro.
- **Costo total estimado**.

Si ambos precios quedan en 0 el costeo se oculta. El canto no consume material:
solo suma al costo de producción.

## Reporte PDF

El reporte incluye el resumen, las tablas de tableros, piezas y canteado, una
página por tablero con su layout y, por defecto, las **secuencias de cortes
agrupadas al final** del documento.

En *Config → Reporte PDF → Secuencia de cortes* se puede cambiar el orden:

- **Al final del reporte** (predeterminado) — primero el resumen y los tableros,
  y al final la secuencia de cortes de cada tablero.
- **Junto a cada tablero** — cada página incluye layout, piezas y secuencia.

Solo se incluyen los tableros y piezas habilitados.

## Stack tecnológico

- React 19 + TypeScript (strict)
- Vite 8
- Vitest 4 + Testing Library (tests unitarios del algoritmo)
- CSS Modules (sin frameworks de estilos)
- Sin librerías de estado externas — estado global en `useCutStore`

## Estructura del proyecto

```
src/
├── algorithms/
│   ├── guillotine.ts       # Guillotine bin-packing (Best Area Fit)
│   ├── guillotine.test.ts  # Tests de Guillotine (kerf, veta, refile, secuencia)
│   ├── maxrects.ts         # Maximal Rectangles bin-packing (BSSF)
│   ├── maxrects.test.ts    # Tests de MaxRects
│   └── options.ts          # Opciones de corte compartidas (kerf X/Y, orden)
├── components/
│   ├── EdgeSelector.tsx    # Selector visual de cantos
│   ├── Billing/
│   │   └── PricingDialog.tsx # Planes Free/Pro y activación de licencia
│   ├── Canvas/
│   │   ├── CutCanvas.tsx   # Renderizado del layout y pantalla de bienvenida
│   │   ├── CutSequence.tsx # Lista de cortes para el taller
│   │   └── SummaryPanel.tsx # Estadísticas, exportación, costos y retazos
│   ├── Legal/
│   │   ├── AppFooter.tsx   # Pie con privacidad, términos y contacto
│   │   ├── LegalContent.tsx # Textos de privacidad y términos
│   │   ├── LegalDialog.tsx # Diálogo modal nativo
│   │   └── legalInfo.ts    # Responsable, correo y fecha (editar antes de lanzar)
│   └── Sidebar/
│       ├── BoardForm.tsx   # Formulario para agregar tableros (veta, refile)
│       ├── BoardList.tsx   # Lista de tableros con edición de veta y refile
│       ├── PieceForm.tsx   # Formulario para agregar piezas
│       ├── PieceList.tsx   # Lista de piezas (dimensiones, canto, veta, orden)
│       ├── ProjectsPanel.tsx # Biblioteca de proyectos guardados
│       ├── SettingsPanel.tsx # Configuración (kerf, unidad, algoritmo, costos)
│       └── Sidebar.tsx     # Contenedor del panel lateral
├── store/
│   ├── cutStore.ts         # Estado global, proyectos guardados y migraciones
│   └── useLicense.ts       # Hook de licencia Pro sincronizado entre pestañas
├── utils/
│   ├── active.ts           # Normalización y filtro de tableros/piezas habilitados
│   ├── analytics.ts        # Eventos para Plausible/Umami (no-op sin script)
│   ├── cutSequence.ts      # Numeración de paneles y etiquetas de corte
│   ├── drawLayout.ts       # Dibujo compartido entre canvas y exportadores
│   ├── edges.ts            # Lógica de canteado (giro, longitudes, resúmenes)
│   ├── edges.test.ts       # Tests de canteado
│   ├── exportLayout.ts     # Exportación del layout a PNG y SVG
│   ├── freeRects.ts        # Detección de retazos aprovechables
│   ├── freeRects.test.ts   # Tests de retazos
│   ├── generatePdf.ts      # Reporte PDF (con marca de agua opcional)
│   ├── grain.ts            # Dirección de veta y rotaciones permitidas
│   ├── license.ts          # Almacenamiento y verificación de la licencia Pro
│   ├── license.test.ts     # Tests de licencia
│   ├── pieceColor.ts       # Color consistente por dimensión
│   └── units.ts            # Conversión de unidades, m², metros y dinero
├── config/
│   └── plan.ts             # Precio, límites y beneficios de Free y Pro
└── types/
    └── index.ts            # Board, Piece, PieceEdges, PlacedPiece, CutResult, CutSolution, AppSettings
functions/
└── api/
    └── license.js          # Pages Function: verifica licencias contra Gumroad
public/
├── favicon.svg
├── apple-touch-icon.png
├── icons.svg
└── og-image.png            # Imagen para Open Graph / redes sociales
scripts/
└── generate-seo.mjs        # Genera robots.txt y sitemap.xml en el build
docs/
├── comercializacion.md     # Plan de publicación, hosting y monetización
└── lanzamiento.md          # Pasos para dominio propio, Gumroad y pruebas
```

## Roadmap

### Implementado
- [x] Algoritmo guillotine bin-packing con heurística Best Area Fit
- [x] Visualización del layout en canvas HTML5
- [x] Panel de resumen con estadísticas de eficiencia
- [x] Exportar reporte en PDF (layout por tablero, tablas de piezas y estadísticas)
- [x] Deploy automático en GitHub Pages vía GitHub Actions
- [x] **Persistencia en localStorage** — los datos sobreviven al recargar la página
- [x] **Exportar / importar proyecto como JSON** — guardar y compartir proyectos
- [x] **Diseño responsive** — sidebar deslizable en móvil (≤ 640px)
- [x] **Validación de formularios** — mensajes de error en JS para dimensiones inválidas
- [x] **Undo / Redo (Ctrl+Z / Ctrl+Y)** — historial de hasta 30 acciones en el store
- [x] **Visualizar desperdicio en el canvas** — trama diagonal sobre zonas sin corte
- [x] **Colores consistentes por dimensión** — misma pieza = mismo color en canvas, lista y PDF

- [x] **Maximal Rectangles (MaxRects)** — segundo algoritmo con heurística Best Short Side Fit
- [x] **Múltiples estrategias de optimización** — selector Guillotine / MaxRects / Auto en configuración; modo Auto ejecuta ambos y elige el de mayor eficiencia
- [x] **Reordenar piezas con drag-and-drop** — arrastra el handle ⠿ para priorizar qué piezas se colocan primero
- [x] **Canteado por pieza** — selección de lados con canto, giro automático al rotar, metros lineales y render en canvas/PDF
- [x] **Orden de piezas configurable** — automático por área o manual según la lista (con botones ↑ ↓ para táctil)
- [x] **Solución invalidada al editar** — si cambias tableros, piezas o ajustes el layout anterior se descarta para no mostrar datos obsoletos
- [x] **Undo/redo en ediciones** — también cubre cambios de cantidad, cantos y reordenamientos
- [x] **Piezas faltantes con cantidad** — el aviso y el PDF indican cuántas unidades de cada pieza no se colocaron
- [x] **Unidades reales** — al cambiar mm/cm/pulgadas se convierten tableros, piezas y cuchilla; áreas y metros se normalizan a m² y m
- [x] **Costeo** — precio por m² de tablero y por metro de canto, con desglose y total en el resumen y el PDF
- [x] **Secuencia de cortes por tablero** — lista guillotina paso a paso (panel, corte, medida, pieza) en la app y en el PDF
- [x] **Habilitar / deshabilitar elementos** — tableros y piezas se conservan en el proyecto aunque no participen en la optimización
- [x] **Orden del PDF configurable** — las secuencias de cortes pueden ir al final del reporte (predeterminado) o junto a cada tablero
- [x] **Dirección de veta** — veta en tablero y pieza; las piezas con veta conservan la orientación obligatoria
- [x] **Refile y kerf X/Y** — margen descartado en los cuatro bordes y grosor de corte independiente por eje
- [x] **Numeración de piezas** — número de paso visible en canvas, PNG, SVG y PDF
- [x] **Exportar layout PNG / SVG** — todos los tableros apilados, además del PDF
- [x] **Múltiples proyectos** — guardar, abrir y eliminar trabajos con nombre y fecha
- [x] **Retazos reutilizables** — sobrantes ≥ 2 % del tablero convertibles en tableros, agrupados por cantidad
- [x] **Costo del desperdicio** — desglose del material no aprovechado en el resumen y el PDF
- [x] **Editar dimensiones y etiqueta de piezas** — además de cantidad, cantos y veta
- [x] **Tests de MaxRects y retazos** — cobertura de kerf, refile, veta y detección de sobrantes

### Próximos Pasos

Objetivo: evolucionar de una herramienta personal a un producto que se pueda publicar, recomendar y cobrar. El orden es por prioridad de negocio, no por dificultad técnica.

#### 1. Núcleo del producto (imprescindible para cobrar)

- [x] **Unidades reales** — mm/cm/pulgadas con conversión de tableros, piezas y cuchilla
- [x] **Costeo** — precio por m² de tablero y por metro de canto, con total estimado
- [x] **Secuencia de cortes** — pasos guillotina por panel, en la app y en el PDF
- [x] **Recálculo automático** — el layout se invalida al editar tableros, piezas o ajustes
- [x] **Canteado por pieza** — lados con canto, giro automático y metros lineales
- [x] **Dirección de veta** — campo de veta en tablero y pieza; las piezas con veta no deben rotar. Es el requisito nº 1 de un carpintero real.
- [x] **Recorte de borde (trim) y kerf independiente** — margen de refile por tablero y grosor de corte distinto en X e Y.
- [x] **Identificación numerada de piezas** — número de paso visible en cada pieza del canvas y del PDF, para el taller.
- [x] **Exportar layout como PNG/SVG** — además del PDF, para pegarlo en WhatsApp o en una orden de trabajo.
- [x] **Múltiples proyectos** — nombre, fecha y lista de trabajos guardados.
- [x] **Retazos reutilizables** — registrar sobrantes aprovechables como tableros disponibles para el siguiente trabajo.
- [x] **Costo del desperdicio y ahorro** — desglosar el costo del material no usado.
- [x] **Compensar el espesor del canto** en la dimensión de corte (pieza final = corte + canto).
- [x] **Editar dimensiones de piezas ya agregadas** — ancho, alto, etiqueta, cantidad, cantos y veta.
- [x] **Exportar / importar CSV** además de JSON.

#### 2. Calidad y confianza

- [x] Tests unitarios para **MaxRects**.
- [x] Test de invariantes: ninguna pieza se solapa y siempre se respeta el kerf.
- [x] Tests E2E del flujo completo (agregar piezas → optimizar → exportar) con Playwright.
- [ ] Benchmarks de eficiencia con casos conocidos (closet, cocina, escritorio).
- [ ] Accesibilidad: navegación por teclado, `aria-label`, contraste; auditoría Lighthouse.
- [ ] Internacionalización ES / EN / PT.

#### 3. Cuenta, nube y cobro

- [x] Planes **Free / Pro** con límites claros (3 proyectos, export sin marca de agua, CSV).
- [x] Licencia Pro de pago único verificada con Gumroad y una Pages Function.
- [ ] Backend ligero (Supabase o Firebase) para login y proyectos sincronizados.
- [ ] Pasarela de pago para suscripciones (Stripe o Mercado Pago).
- [ ] Compartir proyecto por enlace y colaboración básica.
- [ ] PWA instalable con funcionamiento offline.
- [ ] Analítica respetuosa de la privacidad (Plausible / Umami).

#### 4. Comercial

- [ ] Landing page con dominio propio, casos de uso y demo.
- [ ] SEO: "optimizador de cortes", "cálculo de corte de melamina", "programa para cortar MDF".
- [ ] Videos cortos y contenido para carpinteros.
- [ ] Página de precios, prueba gratuita y preguntas frecuentes.

> El detalle de hosting, dominio, cobros, legal y plan de lanzamiento está en [docs/comercializacion.md](docs/comercializacion.md).

## Publicación

### GitHub Pages (demo)

El sitio se publica automáticamente en **GitHub Pages** al hacer push a `main` (ver `.github/workflows/deploy.yml`). El workflow define:

- `VITE_BASE=/optimizaCortes/` — la app vive en una subruta.
- `VITE_SITE_URL=https://arriagardev.github.io/optimizaCortes` — canonical, Open Graph y sitemap.

La URL es `https://arriagardev.github.io/optimizaCortes/`. GitHub Pages sirve para demo y portafolio, pero **no debe usarse como hosting de un SaaS comercial**.

### Dominio propio con Cloudflare Pages

1. Crea un proyecto en Cloudflare Pages conectado a este repositorio.
2. Build command: `npm run build` · Output directory: `dist` · Node 20 o superior.
3. Define la variable `VITE_SITE_URL=https://tudominio.com` (sin `VITE_BASE`: la base queda en `/`).
4. Define `VITE_GUMROAD_URL` con la URL del producto en Gumroad y `GUMROAD_PRODUCT_ID` con su ID.
5. Agrega el dominio personalizado y apunta el DNS a Pages. El SSL se emite solo.
6. Cuando el dominio esté verificado, desactiva el workflow de GitHub Pages o consérvalo como demo.

Variables de entorno:

| Variable | Dónde | Uso | Ejemplo |
| --- | --- | --- | --- |
| `VITE_BASE` | Build | Subruta donde se sirve la app. Solo para GitHub Pages. | `/optimizaCortes/` |
| `VITE_SITE_URL` | Build | URL absoluta para canonical, Open Graph, `robots.txt` y `sitemap.xml`. | `https://optimizacortes.com` |
| `VITE_GUMROAD_URL` | Build | Enlace de compra del producto Pro. Sin ella, el botón queda deshabilitado. | `https://taller.gumroad.com/l/optimizacortes` |
| `VITE_CF_ANALYTICS_TOKEN` | Build | Token de Cloudflare Web Analytics; inyecta el beacon en el HTML. | `abc123…` |
| `GUMROAD_PRODUCT_ID` | Runtime (Pages Function) | ID del producto para verificar licencias. Nunca se expone al cliente. | `abcDEF123…` |

`scripts/generate-seo.mjs` se ejecuta en `postbuild` y escribe `robots.txt` y `sitemap.xml` en `dist`. Sin `VITE_SITE_URL` publica `robots.txt` sin sitemap.

### Planes y licencias

- **Free**: optimización ilimitada, PNG/SVG, 3 proyectos guardados y PDF con marca de agua.
- **Pro ($299 MXN, pago único)**: proyectos ilimitados, PDF sin marca de agua, CSV y actualizaciones.
- La compra se hace en Gumroad y la clave se activa desde el diálogo **Planes** del pie de página.
- `functions/api/license.js` verifica la clave contra Gumroad. Solo funciona en Cloudflare Pages (GitHub Pages no ejecuta Functions).
- El estado Pro se guarda en `localStorage`; se puede reactivar en otro equipo con la misma clave.

Para crear el producto:

1. En Gumroad, crea un producto de tipo *digital* con precio único de $299 MXN.
2. Activa la generación de *license keys* en la configuración del producto.
3. Copia el ID del producto (Share → Advanced) en `GUMROAD_PRODUCT_ID` y la URL pública en `VITE_GUMROAD_URL`.
4. Haz una compra de prueba y verifica que el diálogo de planes active Pro y que el PDF salga sin marca de agua.

### Antes de lanzar

- Comprar dominio y configurarlo en Cloudflare Pages.
- Reemplazar el responsable y el correo en `src/components/Legal/legalInfo.ts`.
- Crear el producto en Gumroad y definir `VITE_GUMROAD_URL` y `GUMROAD_PRODUCT_ID`.
- Activar Cloudflare Web Analytics en el proyecto de Pages o definir `VITE_CF_ANALYTICS_TOKEN`.
- Probar una compra real, la activación de la licencia y un reembolso.
- Medir Lighthouse en móvil y escritorio.

> Cloudflare Web Analytics mide visitas, no eventos personalizados. Los eventos de `src/utils/analytics.ts` se envían si además conectas Plausible o Umami.

El detalle completo de hosting, cobros, legal y lanzamiento está en [docs/comercializacion.md](docs/comercializacion.md). Los pasos concretos para publicar el dominio y configurar Gumroad están en [docs/lanzamiento.md](docs/lanzamiento.md).

## Uso

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Ejecutar tests
npm test

# Tests E2E (requiere npx playwright install chromium)
npm run test:e2e

# Build de producción
npm run build
```
