import type { RestaurantConfig } from '../types';

/* ============================================================
   ARCHIVO DE CONFIGURACIÓN DEL CLIENTE
   ------------------------------------------------------------
   Este es el único archivo que necesitas tocar (junto con
   src/data/menu.ts y las imágenes de /public/img) para poner en
   marcha el menú de un restaurante nuevo.
   ============================================================ */

export const restaurant: RestaurantConfig = {
  /* ---------- Modo demostración ---------- */
  // true  → el pedido NO se envía: se muestra una vista previa del mensaje.
  // false → el botón abre WhatsApp con el pedido listo para enviar.
  demoMode: true,
  demoNotice: 'Restaurante ficticio creado por Candy Angelis Mejía Soriano para demostrar el producto.',

  /* ---------- Plan comercial ---------- */
  // 'basic' | 'professional' | 'premium'  (ver src/config/features.ts)
  plan: 'premium',
  featureOverrides: {},

  /* ---------- Marca ---------- */
  brand: {
    name: 'La Esquina del Sabor',
    shortName: 'La Esquina',
    wordmark: { line1: 'LA ESQUINA', line2: 'DEL SABOR' },
    tagline: 'Aquí se come bueno.',
    description:
      'Comida criolla de esquina, hecha a la plancha y servida caliente. Hamburguesas, yaroas, pizzas y picaderas para resolver el hambre a cualquier hora.',
    logo: '/img/brand/logo.svg',
    cover: {
      src: '/img/brand/local-900.webp',
      src2x: '/img/brand/local-1400.webp',
      alt: 'Interior del local de La Esquina del Sabor',
    },
    hero: {
      image: '/img/brand/hero-burger-700.webp',
      image2x: '/img/brand/hero-burger-1100.webp',
      imageAlt: 'Hamburguesa doble con queso derretido',
      headline: 'EL SABOR QUE RESUELVE.',
      headlineAccent: 'RESUELVE.',
      subheadline:
        'Hamburguesas dobles, yaroas cargadas y pizzas de horno. Pide desde tu mesa o para llevar, en menos de un minuto.',
      sticker: '¡Pide lo tuyo!',
      primaryCta: 'Ver menú',
      secondaryCta: 'Escríbenos',
      ticker: [
        'Abierto hoy hasta las 11:00 p. m.',
        'Delivery en 30 minutos',
        'Yaroas cargadas todos los días',
        'Pide por WhatsApp',
      ],
    },
  },

  /* ---------- Tema visual (se inyecta como variables CSS) ---------- */
  theme: {
    colors: {
      cream: '#F8F1E5',
      orange: '#E94E24',
      mustard: '#FFC83D',
      charcoal: '#20201E',
      olive: '#42633E',
    },
    fonts: {
      display: "'Anton', 'Barlow Condensed', system-ui, sans-serif",
      heading: "'Barlow Condensed', 'Oswald', system-ui, sans-serif",
      body: "'DM Sans Variable', 'DM Sans', system-ui, -apple-system, sans-serif",
    },
    /* Vacío a propósito: las fuentes se auto-alojan (ver src/index.css).
       Si cambias de tipografías, instálalas con npm e impórtalas ahí;
       volver a Google Fonts obligaría a abrir la CSP del index.html. */
    fontsHref: '',
  },

  /* ---------- Contacto ----------
     El número 809-555-0000 es un número ficticio reservado para
     demostraciones. Sustitúyelo por el del restaurante.
     Formato: código de país + número, sin "+", espacios ni guiones. */
  contact: {
    whatsapp: '18095550000',
    whatsappDisplay: '(809) 555-0000',
    address: 'Av. 27 de Febrero #152, Ens. Quisqueya',
    city: 'Santo Domingo, R. D.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Santo+Domingo+Republica+Dominicana',
  },

  hours: [
    { days: 'Lunes a jueves', time: '11:00 a. m. – 11:00 p. m.' },
    { days: 'Viernes y sábado', time: '11:00 a. m. – 2:00 a. m.' },
    { days: 'Domingo', time: '12:00 m. – 10:00 p. m.' },
  ],
  hoursNote: 'Cocina abierta hasta 30 minutos antes del cierre.',

  social: [
    { label: 'Instagram', handle: '@laesquinadelsabor', url: '', icon: 'instagram' },
    { label: 'Facebook', handle: 'La Esquina del Sabor', url: '', icon: 'facebook' },
    { label: 'TikTok', handle: '@laesquinadelsabor', url: '', icon: 'tiktok' },
  ],

  currency: { code: 'DOP', symbol: 'RD$', decimals: 0, locale: 'es-DO' },

  orderTypes: [
    { id: 'dine-in', label: 'Comer aquí', hint: 'Te lo llevamos a la mesa', requiresTable: true, enabled: true },
    { id: 'pickup', label: 'Recoger', hint: 'Listo en 15–20 min', enabled: true },
    { id: 'delivery', label: 'Delivery', hint: 'Llegamos en 30–45 min', requiresAddress: true, enabled: true },
  ],
  deliveryFee: 100,
  deliveryMinimum: 300,

  promo: {
    eyebrow: 'Promo de la semana',
    title: 'Martes de 2x1 en yaroas',
    text: 'Pide cualquier yaroa grande y la segunda va por la casa. Solo para comer aquí o recoger.',
    cta: 'Ver yaroas',
  },

  /* ---------- Código QR ----------
     Deja menuUrl vacío para que use automáticamente el dominio
     donde esté publicado el menú. */
  qr: {
    menuUrl: '',
    headline: 'Escanea, elige y disfruta.',
    caption: 'Menú digital · Pide desde tu mesa',
    footnote: 'Apunta la cámara de tu teléfono al código',
  },

  /* ---------- Autoría / quien vende el producto ----------
     Este bloque es tu firma comercial: aparece en el pie, en la
     banda de cierre y en la tarjeta QR que imprime el cliente. */
  agency: {
    name: 'Candy Angelis',
    fullName: 'Candy Angelis Mejía Soriano',
    role: 'Diseño y desarrollo web',
    credit: 'Diseñado y desarrollado por Candy Angelis Mejía Soriano',
    creditShort: 'Menú digital por Candy Angelis',
    // Coloca aquí tu WhatsApp, correo o sitio web. Vacío = no se muestra el botón.
    url: '',
    pitch: '¿Quieres un menú digital como este para tu negocio?',
    pitchLead:
      'Tus clientes escanean el código QR en la mesa, arman su pedido y te llega directo al WhatsApp. Sin apps que descargar y sin comisiones por pedido.',
    pitchCta: 'Hablemos',
    highlights: [
      {
        icon: 'qr',
        title: 'Un QR en cada mesa',
        text: 'Lo imprimes una vez y queda listo en mesas, vitrina y delivery.',
      },
      {
        icon: 'whatsapp',
        title: 'Pedidos a tu WhatsApp',
        text: 'El pedido llega ordenado y con el total ya calculado.',
      },
      {
        icon: 'update',
        title: 'Precios siempre al día',
        text: 'Cambias platos, precios y promos cuando quieras.',
      },
    ],
  },

  seo: {
    title: 'La Esquina del Sabor · Menú digital',
    description:
      'Menú digital de La Esquina del Sabor: hamburguesas, pizzas, yaroas, picaderas, bebidas y postres. Pide por WhatsApp desde tu mesa.',
    ogImage: '/img/brand/og-cover.jpg',
    siteUrl: '',
  },
};

export default restaurant;
