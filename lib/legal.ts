// Textos de Términos y Privacidad de AllGo Travel App (español e inglés), en lenguaje sencillo.
// Basados en el borrador de oct-2026 y en apps de consumo parecidas (viajes, accesibilidad, salud).
// Si cambias precios o proveedores, cambia también estos textos y la fecha LEGAL_UPDATED.

export const LEGAL_UPDATED = { es: '25 de noviembre de 2026', en: 'November 25, 2026' }
export { LEGAL_VERSION } from './legalVersion'

export interface LegalSection { h: string; p?: string[]; ul?: string[] }
export interface LegalDoc { title: string; intro: string[]; sections: LegalSection[] }

const EMAIL = 'hola@allgotravel.app'

// ─── TÉRMINOS ────────────────────────────────────────────────────────────────

const termsEs: LegalDoc = {
  title: 'Términos y Condiciones de AllGo Travel App',
  intro: [
    'Estos términos explican las reglas para usar AllGo Travel App. Los escribimos en palabras sencillas. Al crear tu cuenta, marcar la casilla «Acepto» o pagar un plan, aceptas estos términos y la Política de Privacidad.',
  ],
  sections: [
    { h: '1. Quiénes somos', p: [
      `AllGo Travel App es un servicio de All Go Travel LLC, una empresa de Florida, Estados Unidos, con sede en Weston, Florida («nosotros»). Para cualquier pregunta escríbenos a ${EMAIL}.`,
    ] },
    { h: '2. Qué es AllGo Travel App', p: [
      'Es una app web en español e inglés con información y herramientas para viajar con movilidad reducida, con necesidades especiales, con una condición de salud o con tu perro de servicio: reglas de aerolíneas y cruceros, requisitos por país, tarjeta médica con código QR, tarjeta de comunicación, bóveda de documentos con avisos de vencimiento, checklist, planificador y Alli, tu asistente con IA.',
    ] },
    { h: '3. Lo que AllGo Travel App NO es', ul: [
      'No es consejo médico. Nada en la app, en las guías ni en las respuestas de Alli es diagnóstico, tratamiento ni consejo médico. Consulta siempre a tu médico.',
      'No es asesoría legal. Explicamos reglas públicas (por ejemplo, del Departamento de Transporte de EE. UU. o de las aerolíneas), pero no somos abogados ni te representamos.',
      'No es consejo veterinario. Para la salud, vacunas y certificados de tu perro, consulta a tu veterinario y a la autoridad oficial.',
      'No pertenecemos a ningún gobierno, aerolínea, naviera ni aeropuerto, y ninguno de ellos nos patrocina. Los nombres de aerolíneas y navieras se usan solo para informar.',
      'No somos una agencia de viajes. No vendemos vuelos, hoteles ni cruceros.',
      'No somos un registro ni certificamos perros de servicio. No vendemos certificados, credenciales ni chalecos «oficiales».',
      'No somos un servicio de emergencias. El botón SOS solo abre la llamada o los mensajes de tu teléfono. En una emergencia, llama al 911 (o al número de emergencias del país donde estés).',
    ] },
    { h: '4. Alli es una inteligencia artificial', p: [
      'Alli, tu asistente con IA, usa un modelo de inteligencia artificial de Anthropic. Busca darte el dato concreto con su fuente y su fecha, pero puede equivocarse, quedar desactualizada o entender mal tu pregunta.',
      'Antes de decidir algo importante (volar con un medicamento, con tu perro o con tu silla de ruedas, o un trámite de entrada a un país), confírmalo con la fuente oficial: la aerolínea, la naviera, el gobierno o tu médico.',
      'No uses a Alli para nada ilegal ni para conseguir documentos falsos. Hay límites de uso para evitar abusos, y podemos cambiarlos.',
    ] },
    { h: '5. La información cambia: verifica siempre', p: [
      'Revisamos la información con fuentes oficiales y mostramos la fecha de revisión, pero las aerolíneas, navieras, aeropuertos y países cambian sus reglas sin aviso. La información de AllGo Travel App es una guía, no una garantía. Confirma siempre antes de reservar o viajar.',
    ] },
    { h: '6. Tu cuenta', ul: [
      'Debes tener 18 años o más para crear una cuenta.',
      'La información que cargas debe ser verdadera y estar al día. Una tarjeta médica con datos equivocados puede ponerte en riesgo.',
      'Si cargas datos de otras personas (familiares, menores a tu cargo o contactos de emergencia), confirmas que tienes su permiso o que eres su madre, padre o tutor legal.',
      'Cuida tu contraseña. Tu cuenta es personal: no la compartas ni revendas el acceso.',
    ] },
    { h: '7. Planes y precios', p: [
      'Puedes usar AllGo Travel App con una cuenta y, para tener todo (Alli, reglas de aerolíneas y cruceros, planificador, alertas y más), pagar un plan:',
    ], ul: [
      'Plan mensual: US$29 al mes (precio normal).',
      'Plan anual: US$290 al año (precio normal; equivale a 2 meses incluidos).',
      'Precio de fundadoras y fundadores: US$19 al mes o US$197 al año. Es solo para las primeras 50 personas que paguen un plan, o hasta el 31 de enero de 2027 a las 11:59 p. m. (hora de Nueva York), lo que pase primero.',
      'Después de esa fecha, o cuando se llenen los 50 cupos, quien se suscriba paga el precio normal (US$29 al mes o US$290 al año).',
      'Si pagaste el precio de fundadora o fundador, lo conservas mientras tu plan siga activo sin interrupción, aunque el precio normal suba después.',
      'Si cancelas tu plan, o termina por falta de pago, reembolso o contracargo, pierdes el precio de fundadora o fundador. Si vuelves a suscribirte, pagas el precio normal de ese momento.',
      'El cobro lo hace Hotmart, que procesa el pago y emite el recibo. Nosotros no vemos ni guardamos los datos de tu tarjeta.',
      'Los planes se renuevan solos al final de cada período (cada mes o cada año) hasta que los canceles.',
      'Si cambiamos el precio, te avisaremos con al menos 30 días de anticipación, y el cambio se aplicará en tu siguiente renovación.',
      'Usa en Hotmart el mismo correo de tu cuenta: así el acceso se activa solo.',
    ] },
    { h: '8. Cancelación y reembolsos', ul: [
      `Puedes cancelar cuando quieras desde tu cuenta de Hotmart o escribiéndonos a ${EMAIL}. No hay permanencia ni penalidad.`,
      'Al cancelar, no se te vuelve a cobrar y conservas el acceso hasta el final del período que ya pagaste.',
      'Garantía de 7 días: si pides el reembolso dentro de los 7 días siguientes a tu primer pago, te devolvemos el 100%, según la garantía de Hotmart. Lo pides en Hotmart o escribiéndonos.',
      'Pasados esos 7 días no devolvemos el período ya pagado, salvo que la ley de tu país diga otra cosa.',
      'Si hay un reembolso o un contracargo, el acceso al plan termina en ese momento.',
    ] },
    { h: '9. Guías digitales y bonos', ul: [
      'Las guías (PDF) se venden aparte. Al comprarlas recibes una licencia personal: no puedes revenderlas, compartir el archivo ni subirlo a internet.',
      'Quien compra en Hotmart la guía Perro, la guía Turismo Sin Fronteras o el Pack puede recibir, después de comprar, 30 días del AllGo Travel App como bono. Los bonos se entregan solo después de la compra, son personales y pueden cambiar o terminar.',
    ] },
    { h: '10. Tarjeta médica, código QR y bóveda de documentos', ul: [
      'Tu tarjeta médica muestra solo lo que tú cargas. Cualquier persona que escanee tu QR o tenga el enlace puede verla sin iniciar sesión, para poder ayudarte en una emergencia.',
      'Puedes apagar la tarjeta pública o crear un QR nuevo en cualquier momento (el anterior deja de funcionar).',
      'No garantizamos que el personal médico, de una aerolínea o de un aeropuerto lea o use la tarjeta.',
      'La bóveda guarda copias de tus documentos en un espacio privado. No reemplaza tus documentos originales y no revisamos ni validamos lo que subes.',
      'Los avisos de vencimiento y de medicamentos dependen de tu teléfono y de tu calendario; no garantizamos que suenen.',
    ] },
    { h: '11. Uso aceptable', p: [
      'No puedes usar AllGo Travel App para algo ilegal, entrar en cuentas o datos de otras personas, probar o atacar la seguridad, copiar en masa el contenido o la base de datos, usar el contenido para entrenar otra IA ni hacerte pasar por otra persona.',
    ] },
    { h: '12. Propiedad intelectual', p: [
      'La marca AllGo Travel App, el logo, las guías, los textos, los diseños y la base de datos son de All Go Travel LLC. Tus datos y tus documentos siguen siendo tuyos: solo nos das permiso para guardarlos y usarlos para darte el servicio.',
    ] },
    { h: '13. Límite de responsabilidad', p: [
      'AllGo Travel App se ofrece «tal cual» y «según disponibilidad». En la medida que la ley lo permita, All Go Travel LLC no responde por daños indirectos, vuelos o reservas perdidas, gastos de viaje, multas, negativas de embarque o de entrada a un país, ni por decisiones tomadas con la información de la app, de las guías o de Alli.',
      'Nuestra responsabilidad total no superará lo que nos pagaste en los 12 meses anteriores al reclamo, o US$100, lo que sea mayor. Nada de esto quita derechos que la ley de tu país no permita renunciar.',
    ] },
    { h: '14. Cierre de la cuenta', p: [
      `Puedes borrar tu cuenta cuando quieras desde Perfil → «Borrar mi cuenta», o escribiéndonos a ${EMAIL}. Borrar la cuenta no cancela tu plan en Hotmart: cancélalo allí para que no se cobre de nuevo. Podemos suspender una cuenta que no cumpla estos términos, con aviso cuando sea posible.`,
    ] },
    { h: '15. Ley aplicable y disputas', p: [
      `Estos términos se rigen por las leyes del estado de Florida y las leyes federales de Estados Unidos. Antes de cualquier reclamo, escríbenos a ${EMAIL} para intentar resolverlo en 30 días. Si no se resuelve, el reclamo se llevará ante los tribunales del condado de Broward, Florida, salvo que la ley de tu país te dé derecho a reclamar en otro lugar.`,
    ] },
    { h: '16. Cambios a estos términos', p: [
      'Podemos actualizar estos términos. Si el cambio es importante, te avisaremos por correo o en la app antes de que aplique. Si sigues usando la app después, aceptas la nueva versión.',
    ] },
    { h: '17. Contacto', p: [`All Go Travel LLC · Weston, Florida, EE. UU. · ${EMAIL}`] },
  ],
}

const termsEn: LegalDoc = {
  title: 'AllGo Travel App Terms and Conditions',
  intro: [
    'These terms explain the rules for using AllGo Travel App, in plain language. By creating an account, checking the "I agree" box or paying for a plan, you accept these terms and the Privacy Policy. The Spanish version is the main one; if there is any difference, the Spanish version applies.',
  ],
  sections: [
    { h: '1. Who we are', p: [
      `AllGo Travel App is a service of All Go Travel LLC, a Florida (USA) company based in Weston, Florida ("we"). For any question, write to ${EMAIL}.`,
    ] },
    { h: '2. What AllGo Travel App is', p: [
      'A web app in Spanish and English with information and tools to travel with reduced mobility, special needs, a health condition or your service dog: airline and cruise rules, country requirements, a medical card with QR code, a communication card, a document vault with expiry reminders, a checklist, a planner and Alli, your AI assistant.',
    ] },
    { h: '3. What AllGo Travel App is NOT', ul: [
      'Not medical advice. Nothing in the app, the guides or Alli’s answers is a diagnosis, treatment or medical advice. Always ask your doctor.',
      'Not legal advice. We explain public rules (for example, from the U.S. Department of Transportation or airlines), but we are not lawyers and do not represent you.',
      'Not veterinary advice. For your dog’s health, vaccines and certificates, ask your veterinarian and the official authority.',
      'We are not affiliated with or sponsored by any government, airline, cruise line or airport. Airline and cruise line names are used for information only.',
      'Not a travel agency. We do not sell flights, hotels or cruises.',
      'Not a registry. We do not certify service dogs or sell "official" certificates, IDs or vests.',
      'Not an emergency service. The SOS button only opens your phone’s call or text apps. In an emergency, call 911 (or the local emergency number).',
    ] },
    { h: '4. Alli is an artificial intelligence', p: [
      'Alli, your AI assistant, uses an artificial intelligence model from Anthropic. It tries to give you the specific fact with its source and date, but it can make mistakes, be out of date or misunderstand your question.',
      'Before deciding anything important (flying with a medication, your dog or your wheelchair, or entry requirements for a country), confirm it with the official source: the airline, cruise line, government or your doctor.',
      'Do not use Alli for anything illegal or to obtain false documents. There are usage limits to prevent abuse, and we may change them.',
    ] },
    { h: '5. Information changes: always verify', p: [
      'We check information against official sources and show the review date, but airlines, cruise lines, airports and countries change their rules without notice. AllGo Travel App information is a guide, not a guarantee. Always confirm before booking or traveling.',
    ] },
    { h: '6. Your account', ul: [
      'You must be 18 or older to create an account.',
      'The information you enter must be true and up to date. A medical card with wrong data can put you at risk.',
      'If you enter information about other people (family members, minors in your care or emergency contacts), you confirm you have their permission or are their parent or legal guardian.',
      'Keep your password safe. Your account is personal: do not share it or resell access.',
    ] },
    { h: '7. Plans and prices', p: [
      'You can use AllGo Travel App with an account and, to get everything (Alli, airline and cruise rules, planner, alerts and more), pay for a plan:',
    ], ul: [
      'Monthly plan: US$29 per month (regular price).',
      'Annual plan: US$290 per year (regular price; 2 months included).',
      'Founding member price: US$19 per month or US$197 per year. It is only for the first 50 people who pay for a plan, or until January 31, 2027 at 11:59 p.m. (New York time), whichever comes first.',
      'After that date, or once the 50 spots are taken, new subscribers pay the regular price (US$29 per month or US$290 per year).',
      'If you paid the founding member price, you keep it while your plan stays active without interruption, even if the regular price goes up later.',
      'If you cancel your plan, or it ends because of a failed payment, a refund or a chargeback, you lose the founding member price. If you subscribe again, you pay the regular price at that time.',
      'Payment is processed by Hotmart, which issues the receipt. We never see or store your card details.',
      'Plans renew automatically at the end of each period (monthly or yearly) until you cancel.',
      'If we change the price, we will tell you at least 30 days in advance, and it will apply at your next renewal.',
      'Use the same email in Hotmart as in your account so access turns on automatically.',
    ] },
    { h: '8. Cancellation and refunds', ul: [
      `You can cancel anytime from your Hotmart account or by writing to ${EMAIL}. No commitment and no fee.`,
      'When you cancel, you are not charged again and you keep access until the end of the period you already paid for.',
      '7-day guarantee: if you ask for a refund within 7 days of your first payment, we refund 100%, under Hotmart’s guarantee. Ask in Hotmart or write to us.',
      'After those 7 days we do not refund the period already paid, unless the law of your country says otherwise.',
      'If there is a refund or a chargeback, plan access ends at that moment.',
    ] },
    { h: '9. Digital guides and bonuses', ul: [
      'Guides (PDF) are sold separately. When you buy one you get a personal license: you may not resell it, share the file or upload it online.',
      'People who buy the Service Dog guide, the Turismo Sin Fronteras guide or the Pack on Hotmart may receive 30 days of AllGo Travel App as a bonus after purchase. Bonuses are given only after purchase, are personal and may change or end.',
    ] },
    { h: '10. Medical card, QR code and document vault', ul: [
      'Your medical card shows only what you enter. Anyone who scans your QR code or has the link can see it without logging in, so they can help you in an emergency.',
      'You can turn off the public card or create a new QR code at any time (the old one stops working).',
      'We do not guarantee that medical, airline or airport staff will read or use the card.',
      'The vault stores copies of your documents in a private space. It does not replace your originals, and we do not review or validate what you upload.',
      'Expiry and medication reminders depend on your phone and calendar; we do not guarantee they will go off.',
    ] },
    { h: '11. Acceptable use', p: [
      'You may not use AllGo Travel App for anything illegal, access other people’s accounts or data, test or attack its security, bulk-copy the content or database, use the content to train another AI, or impersonate anyone.',
    ] },
    { h: '12. Intellectual property', p: [
      'The AllGo Travel App brand, logo, guides, texts, designs and database belong to All Go Travel LLC. Your data and documents remain yours: you only give us permission to store and use them to provide the service.',
    ] },
    { h: '13. Limitation of liability', p: [
      'AllGo Travel App is provided "as is" and "as available". To the extent the law allows, All Go Travel LLC is not liable for indirect damages, missed flights or bookings, travel costs, fines, denied boarding or entry, or decisions made using the app, the guides or Alli.',
      'Our total liability will not exceed what you paid us in the 12 months before the claim, or US$100, whichever is greater. Nothing here removes rights that the law of your country does not allow you to waive.',
    ] },
    { h: '14. Closing your account', p: [
      `You can delete your account anytime from Profile → "Delete my account", or by writing to ${EMAIL}. Deleting your account does not cancel your plan in Hotmart: cancel it there so you are not charged again. We may suspend an account that breaks these terms, with notice when possible.`,
    ] },
    { h: '15. Governing law and disputes', p: [
      `These terms are governed by the laws of the State of Florida and the federal laws of the United States. Before any claim, write to ${EMAIL} so we can try to solve it within 30 days. If it is not solved, the claim will go to the courts of Broward County, Florida, unless the law of your country gives you the right to claim elsewhere.`,
    ] },
    { h: '16. Changes to these terms', p: [
      'We may update these terms. If a change is important, we will tell you by email or in the app before it applies. If you keep using the app afterwards, you accept the new version.',
    ] },
    { h: '17. Contact', p: [`All Go Travel LLC · Weston, Florida, USA · ${EMAIL}`] },
  ],
}

// ─── PRIVACIDAD ──────────────────────────────────────────────────────────────

const privacyEs: LegalDoc = {
  title: 'Política de Privacidad de AllGo Travel App',
  intro: [
    'Aquí te contamos qué datos guardamos, para qué, dónde, con quién los compartimos y cómo los controlas. Lo más importante: tus datos de salud son tuyos, no los vendemos y no los usamos para publicidad.',
  ],
  sections: [
    { h: '1. Quién cuida tus datos', p: [
      `All Go Travel LLC (Weston, Florida, EE. UU.), dueña de AllGo Travel App. Contacto de privacidad: ${EMAIL}.`,
    ] },
    { h: '2. Qué datos guardamos', ul: [
      'Cuenta: nombre, correo y contraseña (la contraseña se guarda cifrada; no la vemos). También la fecha en que aceptaste estos textos.',
      'Datos de salud y accesibilidad (solo si tú los cargas): necesidades de accesibilidad, condiciones de salud, necesidades invisibles, alergias, medicamentos y horarios, tipo de sangre, peso, dispositivos médicos, si eres donante, médico y seguro.',
      'Contactos de emergencia: hasta 3 nombres y teléfonos.',
      'Familia o grupo: nombre, edad y necesidades de cada persona (puede incluir menores, cargados por su madre, padre o tutor).',
      'Perro de servicio: nombre, raza, tareas, veterinario, vacunas y formularios.',
      'Bóveda: el tipo de documento, su fecha de vencimiento y el archivo que subes (por ejemplo, tu pasaporte).',
      'Conversaciones con Alli: tus preguntas y sus respuestas.',
      'Compras: de Hotmart recibimos tu correo, nombre de pila, producto, precio y estado de la compra. Nunca los datos de tu tarjeta.',
      'Uso y seguridad: cuándo usas Alli, la voz o el planificador (para los límites de uso) y estadística de visitas sin datos de salud.',
    ] },
    { h: '3. Tus datos de salud: tu permiso', p: [
      'Tus datos de salud son opcionales. Al crear tu cuenta te pedimos permiso expreso (una casilla aparte, sin marcar) para guardar los datos de salud que tú decidas cargar y usarlos solo para tu tarjeta médica, tus recordatorios y tu perfil.',
      'Puedes retirar ese permiso cuando quieras: borra esos datos de tu perfil o borra tu cuenta.',
    ] },
    { h: '4. Para qué usamos tus datos', ul: [
      'Darte el servicio: tu cuenta, tu perfil, la tarjeta médica, la bóveda, los recordatorios, el planificador y Alli.',
      'Activar el plan o el bono que compraste (usando el correo de tu compra en Hotmart).',
      'Enviarte correos sobre tu cuenta o tu compra y, si lo aceptaste, novedades de viaje (puedes darte de baja en cada correo).',
      'Seguridad: evitar abusos, aplicar límites de uso y detectar fallas.',
      'Cumplir la ley.',
    ] },
    { h: '5. Lo que nunca hacemos', ul: [
      'No vendemos tus datos personales, ni de salud ni de ningún otro tipo.',
      'No usamos tus datos de salud para publicidad ni los compartimos con anunciantes.',
      'No ponemos píxeles de publicidad (como el de Meta) ni grabaciones de pantalla en las páginas con datos de salud o de tu cuenta: ni en el panel, el perfil, la tarjeta médica, la bóveda, Alli, el registro o el inicio de sesión. Solo pueden estar en las páginas públicas de venta.',
    ] },
    { h: '6. Tu tarjeta médica y el código QR', p: [
      'Si la tarjeta pública está encendida, cualquier persona que escanee tu QR o tenga el enlace puede ver, sin iniciar sesión, los datos de emergencia que cargaste: nombre, tipo de sangre, alergias, condiciones, necesidades, dispositivos médicos, medicamentos, idioma, contactos de emergencia, tu médico y los datos de tu perro de servicio. No muestra tu correo, tu seguro, tus documentos ni tus conversaciones con Alli.',
      'La tarjeta pública viene encendida para que sirva en una emergencia. Tú decides: puedes apagarla o crear un QR nuevo cuando quieras (el anterior deja de funcionar). El enlace usa un código largo imposible de adivinar, no aparece en Google y tiene límite de consultas.',
      'Solo compartimos tu tarjeta a través de tu propio QR o enlace: nosotros no se la enviamos a nadie.',
    ] },
    { h: '7. Alli y la inteligencia artificial', p: [
      'Cuando le escribes a Alli, enviamos a Anthropic (la empresa del modelo de IA) tu mensaje, la conversación en curso y un contexto mínimo de tu perfil: tu nombre de pila, tus necesidades de accesibilidad, si viajas con perro de servicio (y su nombre), el idioma y el tipo y la fecha de vencimiento de tus documentos. No enviamos tus medicamentos, alergias ni condiciones de salud, salvo que tú los escribas en el chat.',
      'Si usas «Escuchar», enviamos el texto de la respuesta a Google (Text-to-Speech) para convertirlo en voz; no enviamos tu perfil.',
      'Tus conversaciones quedan guardadas en tu cuenta. Alli es una IA y puede equivocarse: verifica lo importante con la fuente oficial.',
    ] },
    { h: '8. Proveedores que nos ayudan', p: [
      'Solo compartimos datos con estos proveedores, para que la app funcione:',
    ], ul: [
      'Supabase: base de datos, inicio de sesión y archivos de la bóveda.',
      'Vercel: alojamiento de la app y estadística de visitas.',
      'Anthropic: el modelo de IA de Alli (ver la sección 7).',
      'Google Cloud: la voz de Alli (solo el texto de la respuesta).',
      'Hotmart: cobro, recibos y reembolsos de los planes y las guías.',
      'MailerLite: correos sobre tu compra y, si lo aceptaste, novedades.',
      'Meta (Facebook/Instagram) y Microsoft Clarity: solo en páginas públicas de venta, para medir anuncios y visitas. Nunca con datos de salud.',
    ] },
    { h: '9. Dónde se guardan y cómo se protegen', p: [
      'Tus datos se guardan en servidores de Supabase y Vercel, que pueden estar en Estados Unidos u otros países. Cada persona solo puede ver y cambiar sus propios datos (reglas de acceso en la base de datos). La bóveda es privada y sus archivos se abren con enlaces temporales. Ningún sistema es 100% seguro: si ocurre una filtración o un uso no autorizado de tus datos de salud, te avisaremos sin demora y a más tardar en 60 días, como pide la regla de la FTC sobre apps de salud (Health Breach Notification Rule).',
    ] },
    { h: '10. Cuánto tiempo los guardamos', ul: [
      'Cuenta, perfil, bóveda y conversaciones con Alli: mientras tu cuenta exista. Si la borras, se eliminan de inmediato de la app; las copias de seguridad se borran en su ciclo normal.',
      'Registros de compras: el tiempo que exijan las leyes fiscales y contables.',
      'Correos de novedades: hasta que te des de baja.',
    ] },
    { h: '11. Tus derechos y cómo borrar tu cuenta', ul: [
      'Ver y corregir tus datos: desde tu Perfil, cuando quieras.',
      `Borrar tu cuenta y tus datos: desde Perfil → «Borrar mi cuenta». Se borran tu cuenta, tu perfil, tus documentos de la bóveda y tus conversaciones. También puedes pedirlo a ${EMAIL} desde el correo de tu cuenta.`,
      'Apagar la tarjeta pública, retirar tu permiso para datos de salud o darte de baja de los correos, cuando quieras.',
      `Pedirnos una copia de tus datos u otros derechos que te dé la ley de tu estado o país (por ejemplo, la ley My Health My Data del estado de Washington): escríbenos a ${EMAIL}. Respondemos en un máximo de 30 días.`,
    ] },
    { h: '12. Menores de edad', p: [
      'AllGo Travel App es para personas de 18 años o más. Una madre, padre o tutor puede cargar datos de sus hijos dentro de su perfil familiar, bajo su responsabilidad. Si crees que un menor nos dio datos sin permiso, escríbenos y los borramos.',
    ] },
    { h: '13. Cambios a esta política', p: [
      'Si cambiamos algo importante, te avisaremos por correo o en la app antes de que aplique. Si el cambio afecta tus datos de salud, te pediremos permiso de nuevo.',
    ] },
    { h: '14. Contacto', p: [`All Go Travel LLC · Weston, Florida, EE. UU. · ${EMAIL}`] },
  ],
}

const privacyEn: LegalDoc = {
  title: 'AllGo Travel App Privacy Policy',
  intro: [
    'Here we explain what data we keep, why, where, who we share it with and how you control it. Most important: your health data is yours, we do not sell it and we do not use it for advertising. The Spanish version is the main one; if there is any difference, the Spanish version applies.',
  ],
  sections: [
    { h: '1. Who takes care of your data', p: [
      `All Go Travel LLC (Weston, Florida, USA), owner of AllGo Travel App. Privacy contact: ${EMAIL}.`,
    ] },
    { h: '2. What data we keep', ul: [
      'Account: name, email and password (stored encrypted; we cannot see it). Also the date you accepted these texts.',
      'Health and accessibility data (only if you enter it): accessibility needs, health conditions, invisible needs, allergies, medications and schedules, blood type, weight, medical devices, organ donor status, doctor and insurance.',
      'Emergency contacts: up to 3 names and phone numbers.',
      'Family or group: name, age and needs of each person (may include minors, entered by their parent or guardian).',
      'Service dog: name, breed, tasks, veterinarian, vaccines and forms.',
      'Vault: document type, expiry date and the file you upload (for example, your passport).',
      'Conversations with Alli: your questions and its answers.',
      'Purchases: from Hotmart we receive your email, first name, product, price and purchase status. Never your card details.',
      'Usage and security: when you use Alli, the voice or the planner (for usage limits) and visit statistics with no health data.',
    ] },
    { h: '3. Your health data: your permission', p: [
      'Your health data is optional. When you create your account we ask for your express permission (a separate, unchecked box) to store the health data you choose to enter and use it only for your medical card, your reminders and your profile.',
      'You can withdraw that permission anytime: delete that data from your profile or delete your account.',
    ] },
    { h: '4. How we use your data', ul: [
      'To provide the service: your account, profile, medical card, vault, reminders, planner and Alli.',
      'To activate the plan or bonus you bought (using your Hotmart purchase email).',
      'To email you about your account or purchase and, if you agreed, travel news (you can unsubscribe in every email).',
      'Security: preventing abuse, applying usage limits and detecting failures.',
      'To comply with the law.',
    ] },
    { h: '5. What we never do', ul: [
      'We do not sell your personal data, health or otherwise.',
      'We do not use your health data for advertising or share it with advertisers.',
      'We do not place advertising pixels (such as Meta’s) or session recordings on pages with health or account data: not on the dashboard, profile, medical card, vault, Alli, sign-up or login. They may only appear on public sales pages.',
    ] },
    { h: '6. Your medical card and QR code', p: [
      'If the public card is on, anyone who scans your QR code or has the link can see, without logging in, the emergency data you entered: name, blood type, allergies, conditions, needs, medical devices, medications, language, emergency contacts, your doctor and your service dog’s details. It does not show your email, insurance, documents or conversations with Alli.',
      'The public card is on by default so it works in an emergency. You decide: you can turn it off or create a new QR code anytime (the old one stops working). The link uses a long code that cannot be guessed, is not shown on Google and has a request limit.',
      'Your card is shared only through your own QR code or link: we do not send it to anyone.',
    ] },
    { h: '7. Alli and artificial intelligence', p: [
      'When you write to Alli, we send Anthropic (the AI model company) your message, the current conversation and minimal context from your profile: your first name, accessibility needs, whether you travel with a service dog (and its name), your language and the type and expiry date of your documents. We do not send your medications, allergies or health conditions, unless you type them in the chat.',
      'If you use "Listen", we send the text of the answer to Google (Text-to-Speech) to turn it into voice; we do not send your profile.',
      'Your conversations are saved in your account. Alli is an AI and can make mistakes: verify important details with the official source.',
    ] },
    { h: '8. Providers that help us', p: [
      'We only share data with these providers, so the app can work:',
    ], ul: [
      'Supabase: database, login and vault files.',
      'Vercel: app hosting and visit statistics.',
      'Anthropic: Alli’s AI model (see section 7).',
      'Google Cloud: Alli’s voice (only the text of the answer).',
      'Hotmart: payments, receipts and refunds for plans and guides.',
      'MailerLite: emails about your purchase and, if you agreed, news.',
      'Meta (Facebook/Instagram) and Microsoft Clarity: only on public sales pages, to measure ads and visits. Never with health data.',
    ] },
    { h: '9. Where it is stored and how it is protected', p: [
      'Your data is stored on Supabase and Vercel servers, which may be in the United States or other countries. Each person can only see and change their own data (access rules in the database). The vault is private and its files open with temporary links. No system is 100% secure: if a breach or unauthorized disclosure of your health data occurs, we will notify you without unreasonable delay and no later than 60 days, as required by the FTC Health Breach Notification Rule.',
    ] },
    { h: '10. How long we keep it', ul: [
      'Account, profile, vault and Alli conversations: while your account exists. If you delete it, they are removed from the app right away; backups are erased in their normal cycle.',
      'Purchase records: as long as tax and accounting laws require.',
      'News emails: until you unsubscribe.',
    ] },
    { h: '11. Your rights and how to delete your account', ul: [
      'See and correct your data: from your Profile, anytime.',
      `Delete your account and data: from Profile → "Delete my account". Your account, profile, vault documents and conversations are deleted. You can also ask at ${EMAIL} from your account email.`,
      'Turn off the public card, withdraw your permission for health data or unsubscribe from emails, anytime.',
      `Ask for a copy of your data or other rights your local law gives you: write to ${EMAIL}. We answer within 30 days.`,
    ] },
    { h: '12. Minors', p: [
      'AllGo Travel App is for people 18 and older. A parent or guardian may enter their children’s data in their family profile, under their responsibility. If you think a minor gave us data without permission, write to us and we will delete it.',
    ] },
    { h: '13. Changes to this policy', p: [
      'If we change something important, we will tell you by email or in the app before it applies. If the change affects your health data, we will ask for your permission again.',
    ] },
    { h: '14. Contact', p: [`All Go Travel LLC · Weston, Florida, USA · ${EMAIL}`] },
  ],
}

export const LEGAL = {
  terminos: { es: termsEs, en: termsEn },
  privacidad: { es: privacyEs, en: privacyEn },
} as const
