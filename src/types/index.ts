/* ============================================================
   Candy Angelis Digital Menu — Tipos del dominio
   Toda la aplicación se tipa desde aquí. Si necesitas extender
   la plantilla para un cliente, empieza por este archivo.
   ============================================================ */

/** Identificadores de los tipos de pedido soportados. */
export type OrderTypeId = 'dine-in' | 'pickup' | 'delivery';

/** Planes comerciales que puede vender la agencia. */
export type PlanId = 'basic' | 'professional' | 'premium';

export interface OrderTypeOption {
  id: OrderTypeId;
  /** Texto visible para el cliente, en español. */
  label: string;
  /** Microcopy opcional bajo la etiqueta. */
  hint?: string;
  /** Pide número de mesa al confirmar. */
  requiresTable?: boolean;
  /** Pide dirección al confirmar. */
  requiresAddress?: boolean;
  enabled: boolean;
}

export interface Category {
  id: string;
  name: string;
  /** Frase corta que acompaña al título de la sección. */
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Precio en la unidad menor configurada (sin separadores). */
  price: number;
  categoryId: string;
  /** Imagen base (420px). La versión @2x se resuelve con `image2x`. */
  image: string;
  image2x?: string;
  available: boolean;
  /** Muestra la etiqueta "Más pedido". */
  popular?: boolean;
  /** Aparece en el carrusel de destacados (plan Premium). */
  featured?: boolean;
  /** Etiqueta libre: "Nuevo", "Favorito", "Picante"... */
  tag?: string;
}

export interface CartItem {
  /** Identidad única de la línea: mismo producto con notas distintas = líneas distintas. */
  lineId: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  notes?: string;
}

export interface CheckoutInfo {
  name: string;
  orderType: OrderTypeId;
  address: string;
  table: string;
  notes: string;
}

export interface OrderTotals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

export interface FeatureFlags {
  /** Buscador de productos. */
  search: boolean;
  /** Navegación por categorías. */
  categories: boolean;
  /** Carrito de compras. */
  cart: boolean;
  /** Checkout y envío del pedido por WhatsApp. */
  whatsappOrder: boolean;
  /** Carrusel de productos destacados. */
  featured: boolean;
  /** Banda promocional configurable. */
  promoSection: boolean;
  /** Página de código QR para el dueño del restaurante. */
  qr: boolean;
  /** Bloque "nuestro local" con foto, horario y mapa. */
  venueSection: boolean;
}

export interface BrandTheme {
  colors: {
    cream: string;
    orange: string;
    mustard: string;
    charcoal: string;
    olive: string;
  };
  fonts: {
    /** Titulares expresivos. */
    display: string;
    /** Subtítulos y etiquetas. */
    heading: string;
    /** Texto e interfaz. */
    body: string;
  };
  /** URL de Google Fonts (o vacío si auto-alojas las fuentes). */
  fontsHref?: string;
}

export interface BusinessHour {
  days: string;
  time: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  /** Si está vacío se muestra como texto, no como enlace. */
  url: string;
  icon: 'instagram' | 'facebook' | 'tiktok' | 'whatsapp';
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  decimals: number;
  locale: string;
}

export interface RestaurantConfig {
  /** En modo demo nunca se abre WhatsApp: se muestra la vista previa del mensaje. */
  demoMode: boolean;
  /** Texto discreto que identifica la demo. Vacío = no se muestra. */
  demoNotice: string;
  plan: PlanId;
  /** Forzar banderas concretas por encima del plan. */
  featureOverrides?: Partial<FeatureFlags>;

  brand: {
    name: string;
    shortName: string;
    wordmark: { line1: string; line2: string };
    tagline: string;
    description: string;
    logo: string;
    cover: { src: string; src2x: string; alt: string };
    hero: {
      image: string;
      image2x: string;
      imageAlt: string;
      headline: string;
      /** Parte del titular que se pinta en color de marca. */
      headlineAccent: string;
      subheadline: string;
      sticker: string;
      primaryCta: string;
      secondaryCta: string;
      /** Cintillo superior en movimiento. */
      ticker: string[];
    };
  };

  theme: BrandTheme;

  contact: {
    /** Número en formato internacional sin "+" ni espacios. */
    whatsapp: string;
    whatsappDisplay: string;
    address: string;
    city: string;
    mapsUrl: string;
  };

  hours: BusinessHour[];
  hoursNote: string;
  social: SocialLink[];
  currency: CurrencyConfig;
  orderTypes: OrderTypeOption[];
  /** Costo fijo de delivery. 0 = gratis. */
  deliveryFee: number;
  /** Mínimo sugerido para delivery (solo informativo). 0 = sin mínimo. */
  deliveryMinimum: number;

  promo: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };

  qr: {
    /** URL del menú publicado. Vacío = se usa el dominio actual. */
    menuUrl: string;
    headline: string;
    caption: string;
    footnote: string;
  };

  agency: {
    name: string;
    /** Nombre completo del autor, para créditos y metadatos. */
    fullName?: string;
    /** A qué te dedicas; se muestra bajo la firma. */
    role?: string;
    credit: string;
    /** Versión corta del crédito, para la tarjeta QR impresa. */
    creditShort?: string;
    url: string;
    pitch: string;
    /** Párrafo que explica el producto a un dueño de negocio. */
    pitchLead?: string;
    pitchCta: string;
    /** Tres argumentos de venta de la banda de cierre. */
    highlights?: { icon: 'qr' | 'whatsapp' | 'update'; title: string; text: string }[];
  };

  seo: {
    title: string;
    description: string;
    ogImage: string;
    siteUrl: string;
  };
}
