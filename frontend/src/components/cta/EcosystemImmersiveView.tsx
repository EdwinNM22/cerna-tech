import { useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { PinnedScene } from '@/components/PinnedScene'
import { EcosystemBrandMark } from '@/components/cta/EcosystemBrandMark'
import { solutionEcosystemIntro, solutionEcosystemItems } from '@/data/siteContent'
import { usePinnedScrollSteps } from '@/hooks/usePinnedScrollSteps'
import { getSceneBlend } from '@/lib/sceneCrossfade'

const ECOSYSTEM_STEP_VH = 0.58
const items = solutionEcosystemItems
const scenes = [
  { id: 'intro', image: solutionEcosystemIntro.image, brand: undefined },
  ...items,
]

function SceneContentPanel({
  item,
  index,
}: {
  item: (typeof solutionEcosystemItems)[number]
  index: number
}) {
  return (
    <div className="grid gap-2.5 md:gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-10 [@media(max-height:520px)_and_(orientation:landscape)]:grid-cols-2 [@media(max-height:520px)]:items-end">
      <div>
        <p className="ecosystem-brand-accent font-mono text-[0.65rem] tracking-[0.24em] text-sky-300/90 uppercase md:text-xs">
          Módulo {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="mt-1.5 text-2xl font-semibold leading-tight tracking-tight text-balance text-white lg:text-4xl xl:text-[2.75rem] [@media(max-height:420px)]:text-xl">
          {item.title}
        </h3>
        <p className="ecosystem-brand-accent mt-1.5 text-sm font-medium text-sky-200/90 md:text-base lg:text-lg">
          {item.tagline}
        </p>
      </div>

      <div className="ecosystem-brand-card rounded-2xl border border-white/10 bg-black/80 p-3.5 md:bg-black/70 md:p-5 lg:p-6 [@media(max-height:520px)]:p-3.5">
        <p className="text-sm leading-snug text-white/90 md:leading-relaxed lg:text-base">
          {item.description}
        </p>
        {item.detail ? (
          <p className="ecosystem-brand-copy mt-2 text-sm leading-relaxed text-white/75">
            {item.detail}
          </p>
        ) : null}
        <ul className="ecosystem-brand-copy mt-2.5 space-y-1 border-t border-white/10 pt-2.5 text-sm text-white/80 md:mt-3 md:space-y-1.5 md:pt-3">
          {item.highlights.map((line) => (
            <li key={line} className="flex gap-2">
              <span
                className="ecosystem-brand-bullet mt-2 size-1.5 shrink-0 rounded-full bg-sky-400"
                aria-hidden
              />
              {line}
            </li>
          ))}
        </ul>
        <Link
          to={item.buttonTo}
          className="ecosystem-brand-action mt-3 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-semibold text-slate-950 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 md:mt-5 md:px-6 [@media(max-height:520px)]:mt-2"
        >
          {item.buttonLabel}
        </Link>
      </div>
    </div>
  )
}

export function EcosystemImmersiveView() {
  const spacerRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const backgrounds = useRef<(HTMLDivElement | null)[]>([])
  const panels = useRef<(HTMLElement | null)[]>([])
  const previous = useRef<ReturnType<typeof getSceneBlend> | null>(null)

  // Paso 0 = intro; pasos 1…n = escenas.
  const applyProgress = useCallback((progress: number) => {
    const blend = getSceneBlend(progress, scenes.length)
    const { from, to, mix } = blend
    const last = previous.current
    if (last?.from === from && last.to === to && last.mix === mix) return
    previous.current = blend

    // Keep an opaque base below the incoming image: fading both layers would
    // expose the black canvas halfway through every change.
    backgrounds.current.forEach((image, i) => {
      if (image) image.style.opacity = String(i === from ? 1 : i === to ? mix : 0)
    })
    panels.current.forEach((panel, i) => {
      if (!panel) return
      const step = i + 1
      const opacity = step === from ? 1 - mix : step === to ? mix : 0
      panel.style.opacity = String(opacity)
      if (opacity > 0) {
        const offset = step === from ? -mix : 1 - mix
        panel.style.setProperty('--ecosystem-panel-offset', `${offset * 18}px`)
      }
    })
    introRef.current?.style.setProperty('--intro-opacity', String(from === 0 ? 1 - mix : 0))
  }, [])

  const { step } = usePinnedScrollSteps(spacerRef, panelRef, stageRef, {
    steps: scenes.length,
    stepVh: ECOSYSTEM_STEP_VH,
    onProgress: applyProgress,
  })

  return (
    <div className="relative w-full">
      <PinnedScene spacerRef={spacerRef} panelRef={panelRef} stageRef={stageRef} background="bg-black">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {scenes.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => { backgrounds.current[index] = el }}
              data-ecosystem-brand={item.brand}
              className={`ecosystem-brand-photo absolute inset-0 ${index === 0 ? '' : 'opacity-0'}`}
            >
              <img
                src={item.image}
                alt=""
                className="size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/55 to-black/70" />
        </div>

        <div
          ref={introRef}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-[4.75rem] text-center md:px-8 md:pt-24 [@media(max-height:520px)]:pt-[4.5rem]"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-sky-400 uppercase">
            {solutionEcosystemIntro.eyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.5rem,5.5vw,2rem)] leading-tight font-semibold tracking-tight text-balance text-white opacity-(--intro-opacity) md:mt-3 md:text-4xl md:opacity-100 lg:text-5xl xl:text-[3.25rem] [@media(max-height:520px)]:text-2xl [@media(max-height:520px)]:opacity-(--intro-opacity)">
            {solutionEcosystemIntro.title}
          </h2>
          <div className="max-w-2xl opacity-(--intro-opacity)" aria-hidden={step !== 0}>
            <p className="mt-3 text-sm leading-relaxed text-white/85 md:mt-4 md:text-lg [@media(max-height:520px)]:text-sm">{solutionEcosystemIntro.subtitle}</p>
            <p className="mt-4 text-xs font-medium text-white/70 md:mt-6 md:font-mono md:tracking-[0.2em] md:uppercase">
              Desliza para explorar los módulos
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 grid grid-rows-[minmax(0,1fr)] px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-8 md:pb-10 lg:px-14 lg:pb-14 xl:px-20 [@media(max-height:520px)]:pb-[max(1rem,env(safe-area-inset-bottom))]">
          {items.map((item, index) => (
            <article
              key={item.id}
              ref={(el) => { panels.current[index] = el }}
              data-ecosystem-brand={item.brand}
              className="col-start-1 row-start-1 grid min-h-0 grid-rows-[minmax(0,1fr)_auto] opacity-0"
              inert={step !== index + 1}
            >
              {item.brand && (
                <div className="ecosystem-brand-logo-slot ecosystem-scene-brand">
                  <EcosystemBrandMark brand={item.brand} />
                </div>
              )}
              <div className="ecosystem-scene-content pointer-events-auto row-start-2">
                <SceneContentPanel item={item} index={index} />
              </div>
            </article>
          ))}
        </div>

        <ol
          className={`pointer-events-none absolute inset-x-0 top-[6.25rem] z-10 flex justify-center gap-3 font-mono text-xs tabular-nums transition-opacity duration-200 md:inset-x-auto md:top-52 md:right-8 lg:right-14 xl:right-20 [@media(max-height:520px)]:top-[6rem] ${step === 0 ? 'opacity-0 md:opacity-100 [@media(max-height:520px)]:opacity-0' : ''}`}
          aria-hidden="true"
        >
          {items.map((item, index) => (
            <li
              key={item.id}
              data-ecosystem-brand={step === index + 1 ? item.brand : undefined}
              className={step === index + 1 ? 'ecosystem-brand-step border-b border-sky-300 pb-1 text-sky-300' : 'pb-1 text-white/55'}
            >
              {String(index + 1).padStart(2, '0')}
            </li>
          ))}
        </ol>
      </PinnedScene>
    </div>
  )
}
