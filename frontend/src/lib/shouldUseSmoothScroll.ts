export const NATIVE_SCROLL_QUERY = '(prefers-reduced-motion: reduce)'
export const TOUCH_SCROLL_QUERY = '(pointer: coarse)'
export const DESKTOP_SCROLL_EXCLUSIONS = `${TOUCH_SCROLL_QUERY}, (max-width: 767px)`

/**
 * Desactiva con VITE_ENABLE_SMOOTH_SCROLL=false o prefers-reduced-motion.
 */
export function shouldUseSmoothScroll(): boolean {
  if (import.meta.env.VITE_ENABLE_SMOOTH_SCROLL === 'false') {
    return false
  }
  if (typeof window === 'undefined') return false
  return !window.matchMedia(NATIVE_SCROLL_QUERY).matches
}
