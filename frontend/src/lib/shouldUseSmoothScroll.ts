export const NATIVE_SCROLL_QUERY =
  '(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)'

/**
 * Lenis solo en desktop con puntero fino. En touch el scroll nativo rinde mejor.
 * Desactiva con VITE_ENABLE_SMOOTH_SCROLL=false o prefers-reduced-motion.
 */
export function shouldUseSmoothScroll(): boolean {
  if (import.meta.env.VITE_ENABLE_SMOOTH_SCROLL === 'false') {
    return false
  }
  if (typeof window === 'undefined') return false
  return !window.matchMedia(NATIVE_SCROLL_QUERY).matches
}
