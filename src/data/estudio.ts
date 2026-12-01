/**
 * Single source of truth for the firm's data.
 * Edit here and every page (header, footer, JSON-LD, area pages, contact) updates.
 */

export interface Area {
  slug: string;
  nombre: string;
  /** Short line used on cards. */
  resumen: string;
  /** 2–3 paragraphs for the area page. */
  descripcion: string[];
  casos: string[];
  metaTitle: string;
  metaDescription: string;
  destacada?: boolean;
}

const telefonoE164 = '+5492613370978';

export const estudio = {
  nombre: 'Sinergia Jurídica Abogados',
  nombreCorto: 'Sinergia Jurídica',
  lema: 'Abogacía centrada en el cliente',
  valores: ['Ágil', 'Colaborativo', 'Eficaz'] as const,

  telefono: {
    visible: '261 337-0978',
    e164: telefonoE164,
    tel: `tel:${telefonoE164}`,
    waNumero: telefonoE164.replace('+', ''),
  },

  // TODO: confirmar email. Placeholder: proponer usar el dominio propio en vez de Gmail.
  email: 'contacto@sinergiajuridicamdz.com.ar',

  instagram: {
    usuario: '@sinergia.juridica.abogados',
    url: 'https://www.instagram.com/sinergia.juridica.abogados/',
  },

  // TODO: confirmar dirección (la web actual muestra dos direcciones distintas).
  direccion: {
    calle: 'Santa Cruz 226',
    detalle: 'esq. Av. España, planta baja, oficina 3',
    ciudad: 'Ciudad de Mendoza',
    provincia: 'Mendoza',
    codigoPostal: 'M5500', // TODO: confirmar código postal
    pais: 'AR',
    mapsQuery: 'Santa Cruz 226, Ciudad de Mendoza, Mendoza, Argentina',
  },

  // TODO: confirmar horario de atención con el estudio.
  horario: [
    { dias: 'Lunes a viernes', horas: '9:00 a 13:00 y 17:00 a 20:00' },
    { dias: 'Sábados, domingos y feriados', horas: 'Con turno previo' },
  ],

  equipo: [
    {
      nombre: 'Mauro Nasello',
      iniciales: 'MN',
      cargo: 'Abogado, Director y fundador',
      // TODO: agregar foto profesional real y una breve bio validada por el estudio.
      bio: 'Dirige el estudio con una mirada actual de la profesión: cercanía con cada cliente, comunicación clara y especial interés en el impacto de la tecnología en el derecho.',
    },
  ],

  whatsapp: {
    mensajeGeneral: 'Hola, quisiera hacer una consulta con Sinergia Jurídica.',
  },
} as const;

// TODO: validar con el estudio los textos de cada área (descripción y "casos en los que podemos ayudarte").
export const areas: Area[] = [
  {
    slug: 'derecho-penal',
    nombre: 'Derecho Penal',
    resumen: 'Defensa penal en todas las etapas del proceso, con estrategia clara desde el primer día.',
    descripcion: [
      'Enfrentar una causa penal genera incertidumbre. Nuestro trabajo es darte claridad: explicarte en qué situación estás, qué puede pasar y cuáles son los pasos a seguir.',
      'Intervenimos en la defensa de personas imputadas y también acompañamos a quienes fueron víctimas de un delito y quieren constituirse como querellantes.',
      'Cada caso se analiza en detalle para definir una estrategia de defensa sólida, con comunicación permanente durante todo el proceso.',
    ],
    casos: [
      'Citaciones, imputaciones y declaraciones indagatorias',
      'Detenciones y pedidos de excarcelación',
      'Defensa en juicio oral',
      'Querellas y representación de víctimas',
      'Denuncias penales',
    ],
    metaTitle: 'Abogado penalista en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Defensa penal y representación de víctimas en Mendoza. Te explicamos tu situación con claridad y armamos una estrategia desde el primer día.',
  },
  {
    slug: 'derecho-informatico',
    nombre: 'Derecho Informático y Delitos Cibernéticos',
    resumen: 'Estafas virtuales, suplantación de identidad, grooming, privacidad y seguridad digital.',
    descripcion: [
      'Cada vez más conflictos ocurren en entornos digitales. Entender cómo funcionan las plataformas, las cuentas y la evidencia electrónica es clave para actuar rápido y bien.',
      'Combinamos formación jurídica con conocimiento en tecnología y ciberseguridad para acompañar a personas y empresas que sufrieron un delito informático o necesitan proteger su información.',
      'Te orientamos sobre cómo preservar la evidencia digital, dónde y cómo denunciar, y qué medidas tomar para frenar el daño lo antes posible.',
    ],
    casos: [
      'Estafas virtuales, phishing y fraudes con transferencias o billeteras virtuales',
      'Suplantación de identidad y robo o hackeo de cuentas',
      'Grooming y acoso a niñas, niños y adolescentes en línea',
      'Difusión no consentida de contenido íntimo',
      'Hostigamiento, amenazas y extorsión por redes sociales',
      'Privacidad, protección de datos personales y seguridad digital',
    ],
    metaTitle: 'Abogado en delitos informáticos en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Estafas virtuales, hackeo de cuentas, grooming y difusión de contenido íntimo. Abogados con conocimiento en tecnología y ciberseguridad en Mendoza.',
    destacada: true,
  },
  {
    slug: 'derecho-de-familia',
    nombre: 'Derecho de Familia',
    resumen: 'Divorcios, cuota alimentaria, cuidado personal y régimen de comunicación.',
    descripcion: [
      'Los temas de familia requieren tanto conocimiento técnico como sensibilidad. Te acompañamos con respeto y discreción en momentos que suelen ser difíciles.',
      'Siempre que es posible, priorizamos los acuerdos para reducir el desgaste emocional y los tiempos. Cuando no hay acuerdo, defendemos tus derechos en sede judicial.',
    ],
    casos: [
      'Divorcios de común acuerdo y unilaterales',
      'Cuota alimentaria: fijación, aumento o reducción',
      'Cuidado personal y régimen de comunicación con los hijos',
      'Uniones convivenciales',
      'Violencia familiar y medidas de protección',
    ],
    metaTitle: 'Abogado de familia en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Divorcios, cuota alimentaria, cuidado personal y régimen de comunicación en Mendoza. Acompañamiento cercano, con respeto y discreción.',
  },
  {
    slug: 'derecho-civil',
    nombre: 'Derecho Civil',
    resumen: 'Contratos, daños y perjuicios, sucesiones y conflictos patrimoniales.',
    descripcion: [
      'El derecho civil atraviesa buena parte de la vida cotidiana: contratos, propiedades, herencias y reclamos por daños.',
      'Te asesoramos para prevenir conflictos antes de firmar y, si el problema ya existe, buscamos la vía más eficiente para resolverlo.',
    ],
    casos: [
      'Redacción y revisión de contratos',
      'Reclamos por daños y perjuicios, incluidos accidentes de tránsito',
      'Sucesiones y declaratorias de herederos',
      'Desalojos y conflictos por alquileres',
      'Cobro de deudas',
    ],
    metaTitle: 'Abogado civil en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Contratos, daños y perjuicios, sucesiones, alquileres y cobro de deudas en Mendoza. Asesoramiento preventivo y representación judicial.',
  },
  {
    slug: 'derecho-laboral',
    nombre: 'Derecho Laboral',
    resumen: 'Despidos, reclamos laborales, accidentes de trabajo y asesoramiento a empleadores.',
    descripcion: [
      'Los conflictos laborales tienen plazos que conviene no dejar pasar. Analizamos tu situación y te decimos con claridad qué podés reclamar o cómo responder.',
      'Asesoramos tanto a trabajadores como a empleadores, con foco en resolver el conflicto de la forma más rápida y conveniente.',
    ],
    casos: [
      'Despidos e indemnizaciones',
      'Trabajo no registrado o mal registrado',
      'Accidentes y enfermedades laborales',
      'Intercambio de telegramas y cartas documento',
      'Asesoramiento preventivo a empleadores',
    ],
    metaTitle: 'Abogado laboral en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Despidos, indemnizaciones, trabajo no registrado y accidentes laborales en Mendoza. Asesoramos a trabajadores y empleadores.',
  },
  {
    slug: 'derecho-empresarial',
    nombre: 'Derecho Empresarial',
    resumen: 'Asesoramiento a emprendedores, pymes y empresas en su operación diaria.',
    descripcion: [
      'Acompañamos a emprendedores y empresas para que puedan crecer con bases legales ordenadas y menos riesgos.',
      'Trabajamos de forma preventiva: contratos claros, sociedades bien constituidas y políticas adecuadas, incluida la protección de datos y la seguridad de la información.',
    ],
    casos: [
      'Constitución de sociedades y acuerdos entre socios',
      'Contratos comerciales con clientes y proveedores',
      'Términos y condiciones y políticas de privacidad para sitios y apps',
      'Protección de datos y prevención de fraudes digitales',
      'Conflictos comerciales',
    ],
    metaTitle: 'Abogado para empresas y pymes en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Sociedades, contratos comerciales, términos y condiciones y protección de datos para emprendedores, pymes y empresas de Mendoza.',
  },
  {
    slug: 'derecho-administrativo',
    nombre: 'Derecho Administrativo',
    resumen: 'Trámites y reclamos ante organismos públicos, municipios y la administración.',
    descripcion: [
      'Cuando el conflicto es con el Estado, conocer los procedimientos y los plazos es decisivo.',
      'Te representamos en reclamos y recursos ante organismos públicos provinciales y municipales, y te orientamos sobre la mejor vía para defender tus derechos.',
    ],
    casos: [
      'Reclamos y recursos administrativos',
      'Multas y sanciones',
      'Habilitaciones y permisos',
      'Empleo público',
    ],
    metaTitle: 'Abogado en derecho administrativo en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Reclamos y recursos ante organismos públicos, multas, habilitaciones y empleo público en Mendoza.',
  },
  {
    slug: 'resolucion-de-conflictos',
    nombre: 'Resolución de Conflictos',
    resumen: 'Negociación y mediación para llegar a acuerdos sin juicios largos.',
    descripcion: [
      'No todos los conflictos tienen que terminar en un juicio. Muchas veces, una buena negociación ahorra tiempo, dinero y desgaste.',
      'Te representamos en negociaciones y mediaciones, buscando acuerdos sólidos que protejan tus intereses y que puedan cumplirse en la práctica.',
    ],
    casos: [
      'Negociación directa con la otra parte',
      'Mediaciones',
      'Acuerdos familiares, comerciales y vecinales',
      'Redacción de convenios',
    ],
    metaTitle: 'Negociación y mediación en Mendoza | Sinergia Jurídica',
    metaDescription:
      'Negociación y mediación para resolver conflictos familiares, comerciales y vecinales en Mendoza, sin juicios largos.',
  },
];

export const areaInformatica = areas.find((a) => a.destacada)!;

/** Build a wa.me link with a pre-filled message. */
export function waLink(mensaje: string = estudio.whatsapp.mensajeGeneral): string {
  return `https://wa.me/${estudio.telefono.waNumero}?text=${encodeURIComponent(mensaje)}`;
}

export function waMensajeArea(area: Area): string {
  return `Hola, quisiera hacer una consulta sobre ${area.nombre} con Sinergia Jurídica.`;
}

export const direccionCompleta = `${estudio.direccion.calle}, ${estudio.direccion.detalle}, ${estudio.direccion.ciudad}`;
