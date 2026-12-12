import { useMediaQuery } from '@/hooks/useMediaQuery'

/** The same scroll-driven story is available with touch, wheel and keyboard. */
export function useImmersiveScroll() {
  return !useMediaQuery('(prefers-reduced-motion: reduce)')
}
