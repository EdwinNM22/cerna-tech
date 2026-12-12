import { useLenis } from 'lenis/react'
import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type LenisHeroParallaxProps = {
  children: ReactNode
  className?: string
  strength?: number
  /** Desvanece la capa al alejarse del tope (se va con el scroll, no se corta). */
  fadeOut?: boolean
}

/** Capa del hero que se desplaza con el scroll suave de Lenis. */
export function LenisHeroParallax({
  children,
  className,
  strength = 0.35,
  fadeOut = false,
}: LenisHeroParallaxProps) {
  const layerRef = useRef<HTMLDivElement>(null)

  const instance = useLenis(
    (lenis) => {
      const el = layerRef.current
      if (!el || lenis.options.syncTouch) return
      const scroll = Math.min(window.innerHeight, Math.max(0, lenis.scroll))
      const transform = `translate3d(0, ${scroll * strength}px, 0)`
      if (el.style.transform !== transform) el.style.transform = transform
      if (fadeOut) {
        const t = Math.min(1, scroll / (window.innerHeight * 0.9))
        const opacity = String(1 - t * t)
        if (el.style.opacity !== opacity) el.style.opacity = opacity
      }
    },
    [strength, fadeOut],
    0,
  )

  useEffect(() => {
    const el = layerRef.current
    if (!el || (instance && !instance.options.syncTouch)) return
    el.style.removeProperty('transform')
    el.style.removeProperty('opacity')
  }, [instance])

  return (
    <div
      ref={layerRef}
      className={cn(fadeOut && 'focus-within:opacity-100!', className)}
    >
      {children}
    </div>
  )
}
