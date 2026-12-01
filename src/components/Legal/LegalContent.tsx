import { LEGAL_INFO } from './legalInfo'

export function PrivacyContent() {
  return (
    <div className="legal-text">
      <p className="legal-text__updated">Última actualización: {LEGAL_INFO.updated}</p>

      <h3>Responsable</h3>
      <p>
        {LEGAL_INFO.owner} ({LEGAL_INFO.product}), con contacto en{' '}
        <a href={`mailto:${LEGAL_INFO.email}`}>{LEGAL_INFO.email}</a>, es responsable del tratamiento de los
        datos descritos en este aviso.
      </p>

      <h3>Qué datos tratamos</h3>
      <ul>
        <li>
          <strong>Proyectos:</strong> tableros, piezas, medidas, costos y ajustes que capturas se guardan
          únicamente en el almacenamiento local de tu navegador (<code>localStorage</code>). No se envían a
          nuestros servidores.
        </li>
        <li>
          <strong>Contacto:</strong> si nos escribes por correo, tratamos tu dirección, nombre y el contenido
          del mensaje para responder y dar soporte.
        </li>
        <li>
          <strong>Compra y licencia:</strong> si compras el plan Pro, el pago lo procesa Gumroad como
          vendedor registrado. Recibimos tu correo y el estado de la compra para darte soporte y validar la
          licencia. La clave de licencia se guarda únicamente en tu navegador.
        </li>
        <li>
          <strong>Uso del sitio:</strong> si la analítica está activa, se registran eventos agregados (por
          ejemplo, «optimizar» o «exportar PDF»), tipo de dispositivo y país aproximado. No usamos esos datos
          para identificarte.
        </li>
      </ul>

      <h3>Para qué los usamos</h3>
      <ul>
        <li>Operar la herramienta y conservar tu proyecto en tu dispositivo.</li>
        <li>Medir qué funciones se usan para mejorar el producto.</li>
        <li>Atender dudas, soporte y solicitudes legales.</li>
      </ul>

      <h3>Transferencias y encargados</h3>
      <p>
        El sitio se aloja en proveedores de hosting estático (por ejemplo, Cloudflare Pages o GitHub Pages).
        Los pagos los procesa Gumroad, que actúa como vendedor registrado y aplica su propio aviso de
        privacidad. Si se activa, la analítica se contrata con un proveedor respetuoso de la privacidad. No
        vendemos ni rentamos tus datos. Solo los compartimos cuando la ley lo exige.
      </p>

      <h3>Conservación</h3>
      <p>
        Los proyectos permanecen en tu navegador hasta que borres los datos del sitio o uses la opción de
        eliminar. Los correos de soporte se conservan el tiempo necesario para atender la solicitud. Los datos
        de compra se conservan durante los plazos fiscales y legales aplicables. Los eventos de analítica se
        conservan según la configuración del proveedor.
      </p>

      <h3>Tus derechos</h3>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO), así como retirar
        tu consentimiento, escribiendo a <a href={`mailto:${LEGAL_INFO.email}`}>{LEGAL_INFO.email}</a>.
        Responderemos en los plazos que marca la legislación aplicable.
      </p>

      <h3>Cookies y almacenamiento local</h3>
      <p>
        La herramienta usa <code>localStorage</code> para recordar tu proyecto y tus preferencias. No usamos
        cookies publicitarias. Si en el futuro se agregan, este aviso se actualizará y se pedirá el
        consentimiento correspondiente.
      </p>

      <h3>Cambios</h3>
      <p>
        Podemos actualizar este aviso para reflejar cambios en el producto o en la ley. Publicaremos la fecha
        de la última actualización en esta misma página.
      </p>
    </div>
  )
}

export function TermsContent() {
  return (
    <div className="legal-text">
      <p className="legal-text__updated">Última actualización: {LEGAL_INFO.updated}</p>

      <h3>Objeto del servicio</h3>
      <p>
        {LEGAL_INFO.product} es una herramienta de cálculo y visualización de cortes para tableros. Los
        layouts, secuencias, áreas y costos son <strong>estimaciones</strong>. Verifica siempre las medidas,
        la dirección de la veta y el estado del material antes de cortar.
      </p>

      <h3>Uso permitido</h3>
      <ul>
        <li>Puedes usar la herramienta para tus proyectos personales o comerciales.</li>
        <li>No puedes revender, sublicenciar ni redistribuir el servicio como si fuera propio.</li>
        <li>No puedes intentar vulnerar límites de plan, acceder a cuentas ajenas ni afectar la disponibilidad del sitio.</li>
      </ul>

      <h3>Planes y pagos</h3>
      <p>
        La versión gratuita se ofrece con las limitaciones publicadas en la aplicación (hasta 3 proyectos
        guardados y PDF con marca de agua). El plan Pro cuesta <strong>$299 MXN en un solo pago</strong> e
        incluye proyectos ilimitados, PDF sin marca de agua y exportación CSV, salvo que la página de precios
        indique otra cosa. El cobro lo procesa Gumroad; antes de confirmar la compra se muestran el precio,
        los impuestos y las condiciones aplicables.
      </p>
      <p>
        La licencia es personal y se activa con una clave en el navegador. Puedes reactivarla en otro equipo.
        No compartas tu clave públicamente.
      </p>

      <h3>Propiedad intelectual</h3>
      <p>
        El nombre, el código, los textos y el diseño de {LEGAL_INFO.product} pertenecen a {LEGAL_INFO.owner}.
        Los proyectos y datos que capturas siguen siendo tuyos.
      </p>

      <h3>Disponibilidad y garantías</h3>
      <p>
        El servicio se ofrece «tal cual» y «según disponibilidad». No garantizamos que esté libre de errores
        ni que funcione sin interrupciones. En la medida permitida por la ley, no ofrecemos garantías distintas
        a las expresamente indicadas.
      </p>

      <h3>Limitación de responsabilidad</h3>
      <p>
        No somos responsables de pérdidas de material, retrasos, lucro cesante ni daños indirectos derivados
        del uso de los cálculos. Antes de cortar, confirma las medidas y haz una pieza de prueba cuando el
        material sea costoso.
      </p>

      <h3>Reembolsos y cancelación</h3>
      <p>
        Las compras se rigen por la política de la pasarela y por la legislación de consumo aplicable. Si
        consideras que un cobro es incorrecto, escríbenos a{' '}
        <a href={`mailto:${LEGAL_INFO.email}`}>{LEGAL_INFO.email}</a> antes de iniciar un contracargo.
      </p>

      <h3>Legislación aplicable</h3>
      <p>
        Estos términos se rigen por las leyes de {LEGAL_INFO.city}. Cualquier controversia se someterá a los
        tribunales competentes de dicha jurisdicción, sin perjuicio de los derechos que la ley reconozca al
        consumidor.
      </p>
    </div>
  )
}
