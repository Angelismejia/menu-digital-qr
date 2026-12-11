/**
 * Resuelve la ruta de un recurso de /public respetando la base de
 * publicación.
 *
 * Las rutas del config se escriben desde la raíz ('/img/...'), que es lo
 * cómodo de leer y editar. Pero cuando el menú se publica en un
 * subdirectorio — por ejemplo GitHub Pages, en /menu-digital-qr/ — esa
 * ruta apuntaría fuera del sitio y la imagen no cargaría. Aquí se le
 * antepone la base real que Vite inyecta al compilar.
 */
export function assetUrl(path: string): string {
  // Las URLs completas y los data: URI se dejan tal cual.
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;

  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
