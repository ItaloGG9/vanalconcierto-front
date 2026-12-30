// Preguntas frecuentes. Para cambiar una respuesta basta con editar este archivo:
// se actualizan la página, la portada y los datos que lee Google.
// - Cada respuesta es una lista de párrafos; { list } son viñetas y { steps } una lista numerada.
// - Se puede usar **negrita** y [texto](https://link).
// - top: true la muestra también en la portada.
// Este archivo también lo usa vite.config.js (no importar nada del navegador).
const WHATSAPP = '[+56 9 5408 4889](https://wa.me/56954084889)'
const INSTAGRAM = '[@VanAlConcierto_Transporte](https://www.instagram.com/vanalconcierto_transporte)'
const WEB = '[www.vanalconciertotransporte.cl](https://www.vanalconciertotransporte.cl/)'

export const FAQ_PATH = '/preguntas-frecuentes'
export const FAQ_TITLE = 'Preguntas frecuentes | VanAlConcierto'
export const FAQ_DESCRIPTION = 'Reservas, valores, medios de pago, puntos de salida, horarios, regreso y devoluciones: todo sobre los traslados en van a conciertos desde la V Región.'

export const FAQ_GROUPS = [
  {
    id: 'reservas', icon: '💳', title: 'Reservas y pagos',
    items: [
      {
        q: '¿Cómo puedo reservar un traslado?', top: true,
        a: [
          `Las reservas se realizan directamente a través de nuestra página web oficial: ${WEB}`,
          'Selecciona el concierto, la fecha, el tipo de traslado y tu punto de recogida y/o punto de retorno. Completa los datos solicitados y sigue las instrucciones para confirmar tu reserva.',
        ],
      },
      {
        q: '¿Cuáles son los valores de los traslados?', top: true,
        a: [
          '💰 **Valores por persona:**',
          { list: ['Ida y regreso: **$19.000**', 'Solo ida o solo regreso: **$16.000**'] },
          '🎪 **Festivales, fanmeeting y eventos de jornada extendida:**',
          { list: ['Ida y regreso: **$21.000**', 'Solo ida o solo regreso: **$18.000**'] },
          'Los valores correspondientes estarán indicados en cada evento publicado en nuestra página web.',
        ],
      },
      {
        q: '¿Qué medios de pago aceptan?',
        a: [
          'Aceptamos los siguientes medios de pago:',
          { list: ['Tarjetas de débito.', 'Tarjetas de crédito.', 'Transferencia bancaria.'] },
          '🚫 No aceptamos pagos en efectivo.',
        ],
      },
      {
        q: '¿Debo pagar el total al momento de reservar?', top: true,
        a: [
          'Para los servicios de **ida y regreso** puedes elegir entre dos modalidades:',
          { list: [
            'Pagar el 100% del valor al momento de reservar.',
            'Pagar un abono del 50% y cancelar el saldo restante antes de llegar al recinto del concierto.',
          ] },
          'Para los servicios de **solo ida o solo regreso**, se debe pagar el 100% del valor al momento de reservar.',
        ],
      },
      {
        q: '¿Qué sucede si tengo un saldo pendiente?',
        a: [
          'Si reservaste un servicio de ida y regreso pagando solamente el 50%, deberás completar el pago del saldo restante **antes de llegar al recinto del concierto**.',
          `Una vez realizado el pago, deberás enviar el comprobante a nuestro WhatsApp ${WHATSAPP}, indicando claramente:`,
          { list: ['Nombre del concierto.', 'Nombre de los pasajeros asociados a la reserva.'] },
          'Esto nos permitirá identificar correctamente tu pago y mantener actualizada la información de tu reserva.',
        ],
      },
      {
        q: '¿Puedo reservar para otra persona?',
        a: ['¡Por supuesto! Puedes realizar una reserva para familiares, amigos o acompañantes, ingresando correctamente los datos de cada pasajero.'],
      },
      {
        q: '¿Puedo agregar a mis acompañantes al grupo de WhatsApp?',
        a: ['¡Sí! Puedes agregar a tus familiares o acompañantes al grupo correspondiente al evento para que también reciban la información e instrucciones del traslado.'],
      },
    ],
  },
  {
    id: 'servicio', icon: '🚐', title: 'Servicio y vehículos',
    items: [
      {
        q: '¿Qué tipo de vehículos utilizan?',
        a: ['Trabajamos exclusivamente con VAN para el transporte de nuestros pasajeros.', '🚐 No utilizamos buses para nuestros servicios.'],
      },
      {
        q: '¿Las VAN cuentan con aire acondicionado?',
        a: ['Sí. Nuestras VAN cuentan con aire acondicionado para entregar mayor comodidad durante el viaje.'],
      },
      {
        q: '¿Los asientos son reclinables?',
        a: ['Sí. Los asientos son reclinables, excepto los correspondientes a la última corrida.'],
      },
      {
        q: '¿Puedo elegir mi asiento?',
        a: [
          'La asignación de asientos se realiza por orden de llegada al momento de reservar.',
          'Es importante mantener el mismo asiento durante el viaje de ida y regreso, salvo que otro pasajero esté de acuerdo con realizar un cambio.',
          'Te pedimos respetar los espacios y pertenencias de los demás pasajeros, ya que habitualmente dejan sus mochilas y objetos personales en el asiento asignado.',
        ],
      },
      {
        q: '¿El traslado incluye la entrada al concierto?',
        a: ['No. El servicio contempla exclusivamente el transporte de ida y/o regreso. La entrada al concierto debe ser adquirida por cada pasajero de manera independiente.'],
      },
      {
        q: '¿Puedo llevar comida y bebestibles?',
        a: ['Sí. Puedes llevar algo para picar y bebestibles sin alcohol.', 'Te pedimos mantener la limpieza del vehículo y llevarte toda tu basura al finalizar el viaje.'],
      },
      {
        q: '¿Puedo dejar mis pertenencias dentro de la VAN mientras estoy en el concierto?',
        a: [
          'Sí. Puedes dejar mochilas, chaquetas u otros objetos en tu asiento. Sin embargo, todas las pertenencias quedan bajo tu exclusiva responsabilidad.',
          'Recomendamos evitar llevar objetos de valor.',
        ],
      },
    ],
  },
  {
    id: 'salida', icon: '📍', title: 'Puntos de salida, retorno y horarios',
    items: [
      {
        q: '¿Cuáles son los puntos de salida?', top: true,
        a: [
          'Contamos con los siguientes puntos de recogida, en este orden:',
          { steps: [
            '**Peñablanca:** Paradero Líder, Manuel Montt.',
            '**Villa Alemana:** Paradero 7, Av. Valparaíso.',
            '**Belloto:** Paradero ex La Polar, Av. Freire.',
            '**Quilpué:** Paradero 26, Los Carrera.',
            '**Viña del Mar:** Plaza México, Paradero 1 Norte.',
            '**Valparaíso:** Costado PUCV, Av. Argentina.',
            '**Placilla:** Pasarela Ruta 68.',
            '**Casablanca:** Puente Chacabuco.',
            '**Curacaví:** Parolo.',
          ] },
          '**¿Necesitas subir o bajar en algún punto de la Ruta 68?**',
          `Una vez realizada tu reserva, escríbenos a nuestro WhatsApp ${WHATSAPP} e indícanos el punto específico donde necesitas subir o bajar.`,
          'Para identificar correctamente el lugar, debes enviarnos la ubicación mediante un enlace de Google Maps.',
        ],
      },
      {
        q: '¿Debo confirmar mi punto de subida?',
        a: ['No. El punto de subida queda registrado automáticamente al momento de realizar tu reserva. No necesitas volver a confirmarlo.'],
      },
      {
        q: '¿Cuál es el recorrido de regreso?',
        a: [
          'Generalmente, el regreso se realiza siguiendo el mismo recorrido de ida, pero en orden inverso.',
          'Sin embargo, por motivos logísticos, cortes de vías, desvíos u otras situaciones que puedan afectar el recorrido, el conductor asignado podría determinar un orden diferente para el regreso.',
          'Cualquier modificación será informada directamente por el conductor a los pasajeros.',
        ],
      },
      {
        q: '¿Puedo bajarme en un punto diferente al punto de recogida durante el regreso?',
        a: [
          '¡Sí! Al momento de realizar tu reserva en nuestra página web, puedes seleccionar tu punto de retorno entre las opciones disponibles.',
          'Si necesitas bajar en un punto intermedio que se encuentre dentro de la ruta establecida, debes informárselo directamente al conductor para que pueda coordinar tu descenso.',
          'Recuerda que los descensos deben realizarse respetando el recorrido de la VAN y las condiciones de seguridad del lugar.',
        ],
      },
      {
        q: '¿Cuándo recibiré los horarios y los datos de la VAN?', top: true,
        a: [
          '**La noche anterior al concierto** crearemos un grupo de WhatsApp correspondiente a cada evento, donde compartiremos información e instrucciones importantes para el traslado.',
          'Durante el día del evento enviaremos a través de este grupo:',
          { list: ['Horarios y puntos de recogida.', 'Datos de la VAN.', 'Información del conductor.', 'Indicaciones para el regreso.'] },
          'También puedes agregar a tus familiares o acompañantes al grupo para que estén informados y reciban todas las instrucciones del servicio.',
        ],
      },
      {
        q: '¿Debo llegar antes de la hora indicada?',
        a: [
          '¡Sí! Recomendamos llegar con anticipación al punto de recogida.',
          'La VAN saldrá a la hora indicada y tendrá una **espera máxima de 5 minutos** en cada punto de recogida.',
          'Por respeto a los demás pasajeros y al cumplimiento del recorrido, no podemos retrasar el servicio por personas que lleguen tarde.',
        ],
      },
    ],
  },
  {
    id: 'paradas', icon: '🚻', title: 'Servicio y paradas durante el trayecto',
    items: [
      {
        q: '¿La VAN realiza paradas para ir al baño durante el viaje?',
        a: [
          '¡Sí! Tenemos contempladas paradas durante ambos trayectos para que nuestros pasajeros puedan utilizar los servicios higiénicos.',
          { list: [
            '**Ida:** realizamos una parada en [Servicios Veramonte](https://maps.app.goo.gl/GTU6yXUuphP7WLtj7), en Casablanca.',
            '**Regreso:** realizamos una parada en un servicentro de la Ruta 68, que puede ser Copec o Shell, dependiendo de la planificación del recorrido.',
          ] },
          '**¡Importante!** Si necesitas ir al baño, recuerda avisarle al conductor y solicitar la parada correspondiente. Es importante que el conductor esté informado para que pueda coordinar oportunamente la detención.',
          'Estas paradas están consideradas para que todos puedan viajar más cómodos y disfrutar del trayecto.',
        ],
      },
    ],
  },
  {
    id: 'regreso', icon: '🌙', title: 'Regreso del concierto',
    items: [
      {
        q: '¿Dónde estará ubicada la VAN al finalizar el concierto?',
        a: [
          'Una vez que el conductor llegue al recinto, enviará las indicaciones correspondientes para que puedas identificar y encontrar la VAN de regreso.',
          'Es importante estar atento al grupo de WhatsApp y seguir las instrucciones del conductor.',
        ],
      },
      {
        q: '¿Cómo puedo ubicar la VAN si contraté solamente el servicio de regreso?',
        a: [
          '¡No te preocupes! Si contrataste solamente el servicio de regreso, también recibirás toda la información necesaria para encontrar tu VAN.',
          'Una vez que el conductor asignado llegue al recinto, enviará a través del grupo de WhatsApp la **ubicación exacta** donde estará estacionada la VAN, junto con las indicaciones necesarias para que puedas encontrarla.',
          'Si el conductor aún no ha enviado esta información, puedes solicitarla directamente en el grupo de WhatsApp del evento.',
        ],
      },
      {
        q: '¿Puedo dejar mis pertenencias dentro de la VAN si contraté solamente el regreso?',
        a: [
          '¡Sí! Una vez que el conductor haya llegado al recinto y te hayas identificado, podrás dejar tus mochilas, chaquetas u otras pertenencias en la VAN antes de ingresar al concierto.',
          'Recuerda que todas tus pertenencias quedan bajo tu exclusiva responsabilidad. Recomendamos evitar dejar objetos de valor.',
        ],
      },
      {
        q: '¿Cuánto tiempo espera la VAN después del concierto?',
        a: [
          'El tiempo de espera habitual es de **30 minutos** después de finalizado el evento.',
          'En determinados recintos de gran convocatoria, donde la salida del público y las condiciones logísticas requieren mayor tiempo, la espera máxima será de hasta **45 minutos**.',
          'Los recintos considerados para esta espera especial son:',
          { steps: [
            'Estadio Nacional.',
            'Estadio Monumental David Arellano.',
            'Estadio Santa Laura.',
            'Estadio Bicentenario Municipal de La Florida.',
            'Claro Arena.',
            'Club Hípico de Santiago.',
            'Hipódromo Chile.',
            'Parque Estadio Nacional.',
            'Parque Bicentenario de Cerrillos.',
          ] },
        ],
      },
      {
        q: '¿Puedo utilizar otro asiento durante el regreso?',
        a: [
          'Debes mantener el mismo asiento asignado durante el trayecto de ida y regreso.',
          'Sin embargo, puedes cambiar de asiento si otro pasajero está de acuerdo con realizar el intercambio.',
          'Te pedimos mantener el respeto y considerar que otros pasajeros pueden haber dejado sus pertenencias en sus asientos.',
        ],
      },
    ],
  },
  {
    id: 'convivencia', icon: '🛡️', title: 'Seguridad y convivencia',
    items: [
      {
        q: '¿Es obligatorio utilizar el cinturón de seguridad?',
        a: ['Sí. El uso del cinturón de seguridad es obligatorio durante todo el trayecto, tanto de ida como de regreso.'],
      },
      {
        q: '¿Se puede fumar o beber alcohol dentro de la VAN?',
        a: ['No. Está estrictamente prohibido fumar y consumir bebidas alcohólicas dentro de nuestros vehículos.'],
      },
      {
        q: '¿Puedo viajar si estoy en estado de ebriedad?',
        a: ['Nos reservamos el derecho de admisión y permanencia de personas que se encuentren en estado de ebriedad o que puedan comprometer la seguridad y tranquilidad del servicio.'],
      },
      {
        q: '¿Se puede cantar y escuchar música durante el traslado?',
        a: [
          '¡Por supuesto! Puedes cantar, disfrutar y comenzar a vivir la experiencia desde el primer minuto.',
          'La música forma parte de nuestro ambiente de viaje. ¡La experiencia del concierto comienza en la VAN!',
        ],
      },
      {
        q: '¿Puedo distraer al conductor?',
        a: ['Debes evitar distraer al conductor durante el trayecto, salvo que exista una necesidad o situación que requiera su atención.'],
      },
      {
        q: '¿VAN al Concierto toma fotografías de sus pasajeros?',
        a: [
          'No realizamos fotografías de nuestros pasajeros.',
          `Si deseas compartir tu experiencia, puedes tomarte fotografías y etiquetarnos en Instagram: ${INSTAGRAM}`,
          'Te pedimos mantener siempre el respeto, el orden y la limpieza dentro del vehículo.',
        ],
      },
    ],
  },
  {
    id: 'devoluciones', icon: '↩️', title: 'Cancelaciones y devoluciones',
    items: [
      {
        q: '¿Puedo cancelar mi reserva y solicitar una devolución?', top: true,
        a: [
          'Sí. Puedes solicitar la cancelación de tu reserva y acceder a una devolución del **100% del dinero pagado**, siempre que la solicitud se realice con un **mínimo de 72 horas de anticipación** al día del evento.',
          'Las solicitudes realizadas fuera de este plazo no tienen derecho a devolución.',
        ],
      },
      {
        q: '¿Cómo se calculan las 72 horas de anticipación?',
        a: [
          'Para efectos de nuestra política de devoluciones, consideramos que el día del concierto comienza a las 00:01 horas de la fecha programada del evento.',
          'Por ejemplo, si el concierto es el sábado:',
          { list: [
            '**Hasta el miércoles a las 00:00 horas:** puedes solicitar la devolución del 100%.',
            '**Desde el miércoles a las 00:01 horas:** ya no se cumple el plazo mínimo de 72 horas.',
          ] },
          `La solicitud debe realizarse a través de nuestro WhatsApp oficial: ${WHATSAPP}`,
        ],
      },
      {
        q: '¿Qué sucede si el concierto se suspende o cancela?',
        a: [
          'Dependerá del momento en que se produzca la suspensión:',
          { list: [
            '**Antes de iniciar nuestro servicio de traslado:** se realizará la devolución del 100% del dinero pagado.',
            '**Una vez que la VAN haya iniciado su servicio:** no corresponde devolución, debido a que el servicio ya se encuentra en ejecución y debemos asumir los gastos operacionales y de traslado.',
          ] },
        ],
      },
      {
        q: '¿Qué sucede si el concierto cambia de fecha?',
        a: [
          'Si el concierto cambia de fecha respecto de la programación original, se realizará la devolución del 100% del dinero pagado.',
          'No es necesario esperar a la nueva fecha para solicitar la devolución.',
        ],
      },
    ],
  },
  {
    id: 'contacto', icon: '💬', title: 'Contacto',
    items: [
      {
        q: '¿Cómo puedo comunicarme con VAN al Concierto?',
        a: [
          'Si tienes dudas o necesitas asistencia, puedes contactarnos a través de nuestros canales oficiales:',
          { list: [`WhatsApp: ${WHATSAPP}`, `Instagram: ${INSTAGRAM}`, `Página web: ${WEB}`] },
        ],
      },
    ],
  },
]

const plain = (text) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\(.+?\)/g, '$1')

// Respuesta en texto simple: para el buscador y para Google
export const answerText = (item) => item.a
  .flatMap(b => (typeof b === 'string' ? [b] : b.list || b.steps))
  .map(plain).join(' ')

const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function searchFaq(query) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (!words.length) return FAQ_GROUPS
  return FAQ_GROUPS
    .map(g => ({ ...g, items: g.items.filter(i => {
      const text = normalize(`${i.q} ${answerText(i)}`)
      return words.every(w => text.includes(w))
    }) }))
    .filter(g => g.items.length)
}

// HTML propio de la página para Google y las vistas previas (se genera al publicar)
export function faqHtml(html, siteUrl) {
  const url = siteUrl + FAQ_PATH
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_GROUPS.flatMap(g => g.items).map(i => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: answerText(i) },
    })),
  }).replace(/</g, '\\u003c')
  const replace = (text, pattern, value) => {
    if (!pattern.test(text)) throw new Error(`faqHtml: no se encontró ${pattern} en index.html`)
    return text.replace(pattern, () => value)
  }
  let out = replace(html, /<title>[\s\S]*?<\/title>/, `<title>${FAQ_TITLE}</title>`)
  out = replace(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${FAQ_DESCRIPTION}" />`)
  out = replace(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
  out = replace(out, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  out = replace(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${FAQ_TITLE}" />`)
  out = replace(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${FAQ_DESCRIPTION}" />`)
  return replace(out, /<\/head>/, `  <script type="application/ld+json">${jsonLd}</script>\n  </head>`)
}
