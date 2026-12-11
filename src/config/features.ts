import type { FeatureFlags, PlanId } from '../types';
import { restaurant } from './restaurant.config';

/* ============================================================
   PLANES COMERCIALES
   Cada plan enciende un conjunto de funcionalidades. El cliente
   puede ajustarse con `featureOverrides` en restaurant.config.ts.
   ============================================================ */

export const PLAN_FEATURES: Record<PlanId, FeatureFlags> = {
  // Básico: menú digital + marca + QR
  basic: {
    search: false,
    categories: true,
    cart: false,
    whatsappOrder: false,
    featured: false,
    promoSection: false,
    qr: true,
    venueSection: true,
  },
  // Profesional: + buscador, carrito y pedidos por WhatsApp
  professional: {
    search: true,
    categories: true,
    cart: true,
    whatsappOrder: true,
    featured: false,
    promoSection: false,
    qr: true,
    venueSection: true,
  },
  // Premium: + destacados y secciones promocionales
  premium: {
    search: true,
    categories: true,
    cart: true,
    whatsappOrder: true,
    featured: true,
    promoSection: true,
    qr: true,
    venueSection: true,
  },
};

export const PLAN_LABEL: Record<PlanId, string> = {
  basic: 'Básico',
  professional: 'Profesional',
  premium: 'Premium',
};

export const features: FeatureFlags = {
  ...PLAN_FEATURES[restaurant.plan],
  ...(restaurant.featureOverrides ?? {}),
};
