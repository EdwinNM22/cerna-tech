import { useCallback, useLayoutEffect, useRef } from 'react'
import { PinnedScene } from '@/components/PinnedScene'
import type { CtaBlock } from '@/data/siteContent'
import { useImmersiveScroll } from '@/hooks/useImmersiveScroll'
import { usePinnedScrollSteps } from '@/hooks/usePinnedScrollSteps'

type ProcessStep = { step: string; title: string; text: string }

/** Scroll por fase (en alturas de viewport): el recorrido total escala con el nº de fases. */
const PROCESS_STEP_VH = 0.42

/**
 * Las fases viajan en horizontal ligadas al scroll mientras la sección está
 * anclada. La fase centrada se enciende; la última fase queda centrada al terminar.
 */
export function HomeProcessSection({
  cta,
  steps,
}: {
  cta: CtaBlock
  steps: ProcessStep[]
}) {
  const spacerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const bigNumberRef = useRef<HTMLSpanElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const immersive = useImmersiveScroll()
  const progressRef = useRef(0)
  const activeRef = useRef(-1)
  const metricsRef = useRef({ maxX: 0, viewport: 0, centers: [] as number[] })

  const apply = useCallback((p: number) => {
    progressRef.current = p
    const { maxX, viewport, centers } = metricsRef.current
    const x = -p * maxX
    const track = trackRef.current
    if (track) track.style.transform = `translate3d(${x}px, 0, 0)`
    const bar = barRef.current
    if (bar) bar.style.transform = `scaleX(${p})`

    // Fase cuyo centro queda más cerca del centro del viewport.
    const mid = viewport * 0.5 - x
    let best = 0
    let bestDist = Infinity
    centers.forEach((c, i) => {
      const d = Math.abs(c - mid)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    if (best !== activeRef.current) {
      activeRef.current = best
      cardRefs.current.forEach((el, i) => {
        if (el) el.dataset.active = String(i === best)
      })
      const num = bigNumberRef.current
      if (num) num.textContent = steps[best]?.step ?? ''
    }
  }, [steps])

  useLayoutEffect(() => {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport || !immersive) return
    activeRef.current = -1

    const measure = () => {
      metricsRef.current = {
        maxX: Math.max(0, track.scrollWidth - viewport.clientWidth),
        viewport: viewport.clientWidth,
        centers: cardRefs.current.map((el) =>
          el ? el.offsetLeft + el.offsetWidth / 2 : 0,
        ),
      }
      apply(progressRef.current)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    ro.observe(viewport)
    return () => ro.disconnect()
  }, [apply, immersive])

  usePinnedScrollSteps(spacerRef, panelRef, stageRef, {
    enabled: immersive && steps.length > 1,
    steps: 1,
    stepVh: steps.length * PROCESS_STEP_VH,
    onProgress: apply,
  })

  const cardBase =
    'rounded-2xl border border-white/10 bg-black/70 p-4 md:p-7 [@media(max-height:520px)]:p-4'

  if (!immersive || steps.length <= 1) {
    return (
      <section data-header-dark className="dark bg-black px-5 py-16 text-white sm:px-8 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-5xl">{cta.title}</h2>
          <p className="mt-4 max-w-2xl text-white/80">{cta.description}</p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4">
            {steps.map((item) => (
              <li key={item.step} className={cardBase}>
                <p className="font-mono text-xs tracking-[0.2em] text-sky-300">{item.step}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section data-header-dark className="dark relative bg-black text-white">
      <PinnedScene spacerRef={spacerRef} panelRef={panelRef} stageRef={stageRef} background="bg-black">
        <div className="absolute inset-0">
          <img
            src={cta.image}
            alt={cta.imageAlt}
            className="absolute inset-0 size-full scale-110 object-cover opacity-35"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-linear-to-b from-black via-black/70 to-black"
            aria-hidden
          />
          <span
            ref={bigNumberRef}
            aria-hidden
            className="pointer-events-none absolute right-[4vw] bottom-[6vh] font-semibold leading-none text-white/[0.05] select-none text-[34vw]"
          >
            {steps[0]?.step}
          </span>
        </div>

        <div
          className="absolute inset-0 z-10 flex flex-col [@media(max-height:520px)_and_(orientation:landscape)]:grid [@media(max-height:520px)_and_(orientation:landscape)]:grid-cols-[minmax(10rem,30%)_minmax(0,1fr)] [@media(max-height:520px)_and_(orientation:landscape)]:grid-rows-[minmax(0,1fr)_auto] [@media(max-height:520px)_and_(orientation:landscape)]:pt-[4.5rem]"
        >
          <div className="shrink-0 px-5 pt-[4.75rem] md:px-10 md:pt-24 [@media(max-height:520px)]:pt-[4.5rem] [@media(max-height:520px)_and_(orientation:landscape)]:self-center [@media(max-height:520px)_and_(orientation:landscape)]:px-4 [@media(max-height:520px)_and_(orientation:landscape)]:pt-0">
            <p className="font-mono text-[0.65rem] tracking-[0.28em] text-sky-400 uppercase md:text-xs">
              Proceso
            </p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-balance text-white md:mt-3 md:text-5xl lg:text-6xl [@media(max-height:520px)]:text-2xl">
              {cta.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 md:mt-4 md:text-base [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:text-sm">{cta.description}</p>
          </div>

          <div ref={viewportRef} className="@container flex min-h-0 min-w-0 flex-1 items-center overflow-clip">
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-4 px-[calc(50cqw-min(41cqw,12.5rem))] md:gap-6"
            >
              {steps.map((item, i) => (
                <article
                  key={item.step}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  data-active={i === 0}
                  className={`${cardBase} w-[min(82cqw,25rem)] shrink-0 transition-[opacity,transform,border-color] duration-200 data-[active=false]:scale-[0.98] data-[active=false]:opacity-60 data-[active=true]:border-sky-400/40`}
                >
                  <p className="font-mono text-xs tracking-[0.2em] text-sky-300">
                    {item.step}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-tight tracking-tight text-white md:mt-3 md:text-2xl [@media(max-height:520px)]:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80 md:mt-3 md:text-base [@media(max-height:520px)]:text-sm">
                    {item.text}
                  </p>
                </article>
              ))}

            </div>
          </div>

          <div className="col-span-2 mx-5 mb-[max(1.25rem,env(safe-area-inset-bottom))] h-px shrink-0 bg-white/15 md:mx-10 md:mb-8 [@media(max-height:520px)]:mb-4">
            <div
              ref={barRef}
              className="h-full origin-left scale-x-0 bg-sky-400"
            />
          </div>
        </div>
      </PinnedScene>
    </section>
  )
}
