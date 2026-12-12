import { useEffectEvent, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { ScrollTrigger } from '@/lib/gsapScroll'

/** Refresh after the route swaps its pins, then reset the actual scroll position. */
export function ScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useLenis()

  const resetScroll = useEffectEvent(() => {
    ScrollTrigger.refresh()
    lenis?.scrollTo(0, { immediate: true, force: true })
    // Lenis can skip a target it already has cached as 0 during route changes.
    if (window.scrollY !== 0) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  })

  useLayoutEffect(() => {
    resetScroll()
  }, [pathname])

  return null
}
