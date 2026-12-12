import { useEffect, useState } from 'react'

/** Scroll (px) a partir del cual el header puede esconderse al bajar. */
const HIDE_AFTER = 520
/** Movimiento mínimo (px) para considerar un cambio de dirección real. */
const DIRECTION_DEADBAND = 6
/** Línea (px desde arriba) donde se evalúa qué hay detrás del header. */
const PROBE_Y = 36

/**
 * Estado del header ligado al scroll:
 * - `hidden`: se esconde al bajar (más inmersión) y reaparece al subir.
 * - `overDark`: hay una sección marcada con `data-header-dark` detrás del
 *   header, así que usa el estilo de cristal oscuro en lugar del claro.
 */
export function useHeaderState(routeKey: string) {
  const [hidden, setHidden] = useState(false)
  // En Home el primer frame ya está sobre el hero oscuro: evita el parpadeo.
  const [overDark, setOverDark] = useState(routeKey === '/')

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0
    let lastHidden: boolean | undefined
    let lastDark: boolean | undefined

    const measure = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY

      let nextHidden = lastHidden ?? false
      if (y <= HIDE_AFTER) {
        nextHidden = false
        lastY = y
      } else if (delta > DIRECTION_DEADBAND) {
        nextHidden = true
        lastY = y
      } else if (delta < -DIRECTION_DEADBAND) {
        nextHidden = false
        lastY = y
      }

      if (nextHidden !== lastHidden) {
        lastHidden = nextHidden
        setHidden(nextHidden)
      }

      // Only sample the part actually behind the header; a pinned scene's
      // wrapper can stretch for several screens.
      const underneath = document.elementsFromPoint(window.innerWidth / 2, PROBE_Y)
      const surface = underneath.find((el) => el.closest('main > section, footer'))
      const dark = Boolean(surface?.closest('[data-header-dark]'))
      if (dark !== lastDark) {
        lastDark = dark
        setOverDark(dark)
      }
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    // Tras navegar, el DOM de la nueva ruta tarda un frame en existir.
    lastY = window.scrollY
    frame = requestAnimationFrame(measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [routeKey])

  return { hidden, overDark }
}