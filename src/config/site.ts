/**
 * Configuración central del sitio. Cada proyecto de cliente edita SOLO este archivo
 * para datos de negocio; el diseño vive en los componentes y en src/styles/theme.css.
 */
export const site = {
  name: 'Cuatro Lengas',
  tagline: 'Cabañas de bosque en Villa La Angostura',
  description:
    'Tres cabañas de madera entre coihues en Puerto Manzano, Villa La Angostura, a 600 m del lago. Desayuno casero, mascotas bienvenidas. Consultá fechas y reservá directo.',
  url: process.env.SITE_URL ?? 'https://cuatrolengas.example.com', // dominio final (sin barra al final)
  lang: 'es',
  locale: 'es_AR',
  /** Si es true, muestra la franja "Proyecto conceptual" y agrega noindex. */
  demo: true,
  /** Color de la barra del navegador en móviles (meta theme-color). */
  themeColor: '#0f3340',
  fonts: {
    // Familias de Google Fonts (se cargan con display=swap)
    href: 'https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=Young+Serif&display=swap',
  },
  contact: {
    whatsapp: '5491100000000', // formato internacional sin + ni espacios
    whatsappMessage: '¡Hola Cuatro Lengas! Quería consultar disponibilidad.',
    phone: '+54 294 400-0000',
    email: 'reservas@example.com',
    address: 'Los Maquis 480, Puerto Manzano, Villa La Angostura, Neuquén',
    street: 'Los Maquis 480, Puerto Manzano',
    city: 'Villa La Angostura',
    region: 'Neuquén',
    postalCode: 'Q8407',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Puerto+Manzano+Villa+La+Angostura+Neuquen',
    hours: 'Atención de 8 a 22 h, todos los días',
    geo: { lat: -40.79, lng: -71.6 },
  },
  stay: {
    checkin: '15:00',
    checkout: '10:30',
    lateCheckout: '13:00',
    directDiscount: 10, // % de descuento por reservar directo
    deposit: 30, // % de seña
  },
  social: {
    instagram: '@cuatrolengas.vla',
    facebook: '',
    linkedin: '',
  },
  form: {
    /** 'web3forms' (gratis, requiere access key), 'formspree' (endpoint) o 'whatsapp' (abre WhatsApp con el mensaje) */
    provider: 'whatsapp' as 'web3forms' | 'formspree' | 'whatsapp',
    key: '',
  },
  /** Datos estructurados schema.org. Cambiar @type según rubro (Dentist, RealEstateAgent, Restaurant, LegalService, ...) */
  schemaType: 'LodgingBusiness',
  priceRange: '$$',
};

export type Site = typeof site;

export const waLink = (msg: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
