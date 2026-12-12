import type { LenisOptions } from 'lenis'

/** Curva por defecto de Lenis para `scrollTo` programático (anclas, rutas). */
export const lenisEasing = (t: number) =>
  Math.min(1, 1.001 - 2 ** (-10 * t))

/**
 * Configuración cercana a lenis.dev: inercia suave por `lerp`, sin multiplicadores
 * agresivos y sin tocar el scroll (nada de stop/start).
 *
 * `autoRaf: false` → el reloj lo pone `gsap.ticker` (ver SmoothScrollProvider),
 * así Lenis, ScrollTrigger y los tweens comparten el mismo frame.
 */
export function createLenisOptions(touch = false): LenisOptions {
  return {
    autoRaf: false,
    smoothWheel: true,
    wheelMultiplier: 1,
    lerp: 0.09,
    easing: lenisEasing,
    infinite: false,
    anchors: true,
    autoResize: true,
    overscroll: true,
    prevent: (node) => Boolean(node.closest('[data-lenis-prevent]')),
    ...(touch && {
      smoothWheel: false,
      syncTouch: true,
      touchMultiplier: 1.14,
      // Keep some damping on release without making short swipes feel heavy.
      touchInertiaExponent: 1.55,
      syncTouchLerp: 0.11,
      virtualScroll: ({ event, deltaX, deltaY }) =>
        !('touches' in event) ||
        (event.touches.length <= 1 &&
          (event.type === 'touchstart' ||
            (event.cancelable && Math.abs(deltaY) >= Math.abs(deltaX)))),
    }),
  }
}
