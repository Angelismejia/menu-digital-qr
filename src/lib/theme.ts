import type { BrandTheme } from '../types';

/**
 * Inyecta la paleta y las tipografías del cliente como variables CSS.
 * Permite revender la plantilla cambiando solo restaurant.config.ts.
 */
export function applyTheme(theme: BrandTheme): void {
  const root = document.documentElement;
  const { colors, fonts } = theme;

  root.style.setProperty('--mw-cream', colors.cream);
  root.style.setProperty('--mw-orange', colors.orange);
  root.style.setProperty('--mw-mustard', colors.mustard);
  root.style.setProperty('--mw-charcoal', colors.charcoal);
  root.style.setProperty('--mw-olive', colors.olive);

  root.style.setProperty('--mw-font-display', fonts.display);
  root.style.setProperty('--mw-font-heading', fonts.heading);
  root.style.setProperty('--mw-font-body', fonts.body);

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) themeColor.content = colors.charcoal;
}
