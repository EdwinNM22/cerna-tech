import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ensureScrollTrigger, gsap, ScrollTrigger } from '@/lib/gsapScroll'
import { getPinnedScrollMotion, getPinShoulders } from '@/lib/pinnedScrollMotion'

type UsePinnedScrollStepsOptions = {
  enabled?: boolean
  /** Número de pasos discretos (portafolio: paneles; ecosistema: intro + escenas). */
  steps: number
  /** Scroll que consume cada paso, en alturas de viewport. */
  stepVh?: number
  /**
   * Progreso visual continuo 0→1, sin pasar por React (escribe estilos directo).
   */
  onProgress?: (progress: number) => void
}

/**
 * Isla anclada dirigida por el scroll (patrón oficial Lenis + ScrollTrigger).
 *
 * - No se detiene Lenis, no se intercepta la rueda y no se hace scrollTo:
 *   el usuario siempre scrollea con la misma inercia que en el resto de la página.
 * - El paso activo es función del progreso del scroll → totalmente reversible.
 * - Solo se transforma la capa visual. En táctil el navegador mantiene
 *   el panel fijo con sticky, sin esperar al próximo evento de scroll.
 */
export function usePinnedScrollSteps(
  spacerRef: RefObject<HTMLElement | null>,
  panelRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
  {
    enabled = true,
    steps,
    stepVh = 0.7,
    onProgress,
  }: UsePinnedScrollStepsOptions,
) {
  const [step, setStep] = useState(0)
  const touch = useMediaQuery('(pointer: coarse)')
  const progressRef = useRef<UsePinnedScrollStepsOptions['onProgress']>(undefined)

  useLayoutEffect(() => {
    progressRef.current = onProgress
  })

  useLayoutEffect(() => {
    const spacer = spacerRef.current
    const panel = panelRef.current
    const stage = stageRef.current
    if (!enabled || steps < 1 || !spacer || !panel || !stage) return

    ensureScrollTrigger()
    const scrollTimeline = touch && CSS.supports(
      '(animation-timeline: --pinned-scene) and (animation-range: contain calc(0% - 1px) contain 100%) and (view-timeline-inset: 0 calc(100% - 100svh))',
    )
    if (touch) {
      spacer.style.setProperty('--pin-travel', `${steps * stepVh * 100}svh`)
      spacer.dataset.pinTouch = ''
    }

    let activeStep = -1
    let lastOffset = 0
    let lastProgress = -1
    // Measure against the panel's stable svh, not the changing browser chrome.
    let panelHeight = panel.offsetHeight

    const ctx = gsap.context(() => {
      const pin = touch ? null : ScrollTrigger.create({
        trigger: spacer,
        start: 'top top',
        end: () => {
          panelHeight = panel.offsetHeight
          return `+=${Math.round(steps * stepVh * panelHeight)}`
        },
        pin: panel,
        // Keep the DOM tree owned by React intact when switching views.
        pinSpacer: spacer,
        pinSpacing: true,
        // A responsive scene can mount above existing pins. Refresh in page
        // order so its spacer is included in the later scenes' measurements.
        refreshPriority: 0,
      })

      let start = 0
      let distance = 0
      let shoulders = getPinShoulders(panelHeight, distance, touch)
      const render = (scroll: number, refreshed = false) => {
        const { offset, progress } = getPinnedScrollMotion(
          scroll - start, distance, shoulders, touch,
        )
        if (!scrollTimeline && offset !== lastOffset) {
          lastOffset = offset
          stage.style.transform = offset ? `translate3d(0, ${offset}px, 0)` : ''
        }
        if (!refreshed && progress === lastProgress) return
        lastProgress = progress
        const nextStep = Math.min(steps - 1, Math.floor(progress * steps))
        if (nextStep !== activeStep) {
          activeStep = nextStep
          setStep(nextStep)
        }
        progressRef.current?.(progress)
      }

      ScrollTrigger.create({
        // Use the measured pin coordinates, including spacer offsets from
        // previous scenes. This trigger only observes; it does not add space.
        refreshPriority: -1,
        start: () => {
          if (pin) {
            start = pin.start
            distance = pin.end - pin.start
          } else {
            const bounds = spacer.getBoundingClientRect()
            start = bounds.top + window.scrollY
            panelHeight = panel.offsetHeight
            distance = bounds.height - panel.getBoundingClientRect().height
          }
          shoulders = getPinShoulders(panelHeight, distance, touch)
          if (scrollTimeline) {
            spacer.style.setProperty('--pin-entry', `${shoulders.entry}px`)
            spacer.style.setProperty('--pin-exit', `${shoulders.exit}px`)
            spacer.dataset.pinTimeline = ''
          }
          return start - shoulders.entry
        },
        end: () => start + distance + shoulders.exit,
        onUpdate: (self) => render(self.scroll()),
        onRefresh: (self) => render(self.scroll(), true),
      })
    }, spacer)

    return () => {
      ctx.revert()
      stage.style.removeProperty('transform')
      if (touch) {
        delete spacer.dataset.pinTouch
        delete spacer.dataset.pinTimeline
        spacer.style.removeProperty('--pin-travel')
        spacer.style.removeProperty('--pin-entry')
        spacer.style.removeProperty('--pin-exit')
      }
    }
  }, [enabled, steps, stepVh, touch, spacerRef, panelRef, stageRef])

  return { step }
}
