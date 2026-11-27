// Base URL configured in vite.config.js (e.g. '/tm-production/' in production, '/' in dev)
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/**
 * Returns an asset path resolved against the Vite BASE_URL.
 * Supports leading slashes, e.g. asset('/work-photos/1.jpg') -> '/tm-production/work-photos/1.jpg'
 */
export function asset(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${cleanPath}`;
}

/**
 * Normalizes a browser pathname by stripping the base path prefix
 * so the application router always works with root-relative paths ('/', '/about', etc.).
 */
export function normalizePath(pathname) {
  let p = pathname || '/';
  if (BASE && p.startsWith(BASE)) {
    p = p.slice(BASE.length);
  }
  if (!p || p === '') return '/';
  if (p.length > 1 && p.endsWith('/')) {
    p = p.slice(0, -1);
  }
  return p;
}
